import type { NextApiRequest, NextApiResponse } from 'next';
import {
  createRevalidateHandler,
  type RevalidateResponse,
} from '@/pages/api/revalidate';

interface MockResponseState {
  statusCode: number | null;
  headers: Record<string, string>;
  body: RevalidateResponse | null;
  revalidatedPaths: string[];
}

function createMockResponse(options: { shouldFailRevalidate?: boolean } = {}): {
  res: NextApiResponse<RevalidateResponse>;
  state: MockResponseState;
} {
  const state: MockResponseState = {
    statusCode: null,
    headers: {},
    body: null,
    revalidatedPaths: [],
  };

  const res = {
    setHeader(name: string, value: string) {
      state.headers[name.toLowerCase()] = value;
      return res;
    },
    status(code: number) {
      state.statusCode = code;
      return res;
    },
    json(payload: RevalidateResponse) {
      state.body = payload;
      return res;
    },
    revalidate(path: string) {
      if (options.shouldFailRevalidate === true) {
        return Promise.reject(new Error('Revalidation failed'));
      }
      state.revalidatedPaths.push(path);
      return Promise.resolve();
    },
  } as unknown as NextApiResponse<RevalidateResponse>;

  return { res, state };
}

function createMockRequest(input: {
  method?: string;
  headers?: Record<string, string>;
  body?: unknown;
}): NextApiRequest {
  return {
    method: input.method ?? 'POST',
    headers: input.headers ?? {},
    body: input.body,
  } as unknown as NextApiRequest;
}

describe('POST /api/revalidate handler', () => {
  const handler = createRevalidateHandler({
    getSecret: () => 'test-revalidate-secret',
  });

  it('rejects non-POST methods with 405 and Allow header', async () => {
    const req = createMockRequest({ method: 'GET' });
    const { res, state } = createMockResponse();

    await handler(req, res);

    expect(state.statusCode).to.equal(405);
    expect(state.headers.allow).to.equal('POST');
    expect(state.body).to.deep.equal({
      revalidated: false,
      error: 'Method not allowed.',
    });
  });

  it('returns 503 when SANITY_REVALIDATE_SECRET is not configured', async () => {
    const unconfiguredHandler = createRevalidateHandler({
      getSecret: () => '   ',
    });
    const req = createMockRequest({
      headers: { 'x-sanity-revalidate-secret': 'anything' },
    });
    const { res, state } = createMockResponse();

    await unconfiguredHandler(req, res);

    expect(state.statusCode).to.equal(503);
    expect(state.body).to.deep.equal({
      revalidated: false,
      error: 'Revalidation is not configured.',
    });
  });

  it('returns 401 for missing, wrong, or mismatched-length secrets', async () => {
    const missing = createMockResponse();
    await handler(createMockRequest({}), missing.res);
    expect(missing.state.statusCode).to.equal(401);

    const wrongSameLength = createMockResponse();
    await handler(
      createMockRequest({
        headers: { 'x-sanity-revalidate-secret': 'test-revalidate-secreX' },
      }),
      wrongSameLength.res
    );
    expect(wrongSameLength.state.statusCode).to.equal(401);

    const wrongDifferentLength = createMockResponse();
    await handler(
      createMockRequest({
        headers: { authorization: 'Bearer short' },
      }),
      wrongDifferentLength.res
    );
    expect(wrongDifferentLength.state.statusCode).to.equal(401);
  });

  it('returns 400 for malformed JSON and non-plain-object payloads', async () => {
    const headers = { 'x-sanity-revalidate-secret': 'test-revalidate-secret' };
    const invalidBodies: unknown[] = ['{bad-json', '[]', [], 123, true, '"hi"'];

    for (const body of invalidBodies) {
      const { res, state } = createMockResponse();
      await handler(createMockRequest({ headers, body }), res);
      expect(state.statusCode).to.equal(400);
      expect(state.body).to.deep.equal({
        revalidated: false,
        error: 'Invalid JSON payload.',
      });
    }
  });

  it('revalidates expected paths on valid requests including null post slugs', async () => {
    const bearerHeaders = {
      authorization: 'Bearer test-revalidate-secret',
    };

    const withSlug = createMockResponse();
    await handler(
      createMockRequest({
        headers: bearerHeaders,
        body: { _type: 'post', slug: 'ai-assisted-qa' },
      }),
      withSlug.res
    );
    expect(withSlug.state.statusCode).to.equal(200);
    expect(withSlug.state.revalidatedPaths).to.deep.equal([
      '/blog',
      '/blog/ai-assisted-qa',
    ]);
    expect(withSlug.state.body).to.deep.equal({
      revalidated: true,
      paths: ['/blog', '/blog/ai-assisted-qa'],
    });

    const withNullSlug = createMockResponse();
    await handler(
      createMockRequest({
        headers: bearerHeaders,
        body: JSON.stringify({ _type: 'post', slug: null }),
      }),
      withNullSlug.res
    );
    expect(withNullSlug.state.statusCode).to.equal(200);
    expect(withNullSlug.state.revalidatedPaths).to.deep.equal(['/blog']);
  });

  it('returns 500 when res.revalidate rejects', async () => {
    const req = createMockRequest({
      headers: { 'x-sanity-revalidate-secret': 'test-revalidate-secret' },
      body: { _type: 'siteSettings' },
    });
    const { res, state } = createMockResponse({ shouldFailRevalidate: true });

    await handler(req, res);

    expect(state.statusCode).to.equal(500);
    expect(state.body).to.deep.equal({
      revalidated: false,
      error: 'Revalidation failed.',
    });
  });
});
