import type { NextApiRequest, NextApiResponse } from 'next';
import {
  extractBearerOrHeaderSecret,
  resolveRevalidatePaths,
  type RevalidatePayload,
} from '@/lib/sanity/revalidate';

const HTTP_OK = 200;
const HTTP_BAD_REQUEST = 400;
const HTTP_UNAUTHORIZED = 401;
const HTTP_METHOD_NOT_ALLOWED = 405;
const HTTP_INTERNAL_SERVER_ERROR = 500;
const HTTP_SERVICE_UNAVAILABLE = 503;

interface RevalidateSuccessResponse {
  readonly revalidated: true;
  readonly paths: readonly string[];
}

interface RevalidateErrorResponse {
  readonly revalidated: false;
  readonly error: string;
}

export type RevalidateResponse =
  | RevalidateSuccessResponse
  | RevalidateErrorResponse;

export interface RevalidateHandlerOptions {
  readonly getSecret?: () => string | undefined;
}

function secretsMatch(provided: string, expected: string): boolean {
  const encoder = new TextEncoder();
  const providedBytes = encoder.encode(provided);
  const expectedBytes = encoder.encode(expected);
  if (providedBytes.length !== expectedBytes.length) {
    return false;
  }

  let diff = 0;
  for (let index = 0; index < providedBytes.length; index += 1) {
    const providedByte = providedBytes.at(index) ?? 0;
    const expectedByte = expectedBytes.at(index) ?? 0;
    diff |= providedByte ^ expectedByte;
  }

  return diff === 0;
}

function isPlainObject(value: unknown): value is RevalidatePayload {
  return typeof value === 'object' && value !== null && !Array.isArray(value);
}

function parsePayload(body: unknown): RevalidatePayload | null {
  if (body === null || body === undefined) {
    return null;
  }

  if (typeof body === 'string') {
    const trimmed = body.trim();
    if (trimmed.length === 0) {
      return null;
    }

    const parsed: unknown = JSON.parse(trimmed);
    if (!isPlainObject(parsed)) {
      throw new Error('Payload must be a JSON object.');
    }

    return parsed;
  }

  if (!isPlainObject(body)) {
    throw new Error('Payload must be a JSON object.');
  }

  return body;
}

function authorizeRequest(
  req: NextApiRequest,
  getSecret: () => string | undefined
): { readonly status: number; readonly error: string } | null {
  const expectedSecret = getSecret()?.trim() ?? '';
  if (expectedSecret.length === 0) {
    return {
      status: HTTP_SERVICE_UNAVAILABLE,
      error: 'Revalidation is not configured.',
    };
  }

  const providedSecret = extractBearerOrHeaderSecret(req.headers);
  if (
    providedSecret === null ||
    !secretsMatch(providedSecret, expectedSecret)
  ) {
    return {
      status: HTTP_UNAUTHORIZED,
      error: 'Unauthorized.',
    };
  }

  return null;
}

function parseAndResolvePaths(body: unknown): {
  readonly ok: boolean;
  readonly paths: readonly string[];
  readonly error?: string;
} {
  try {
    const payload = parsePayload(body);
    return resolveRevalidatePaths(payload);
  } catch {
    return {
      ok: false,
      paths: [],
      error: 'Invalid JSON payload.',
    };
  }
}

export function createRevalidateHandler(
  options: RevalidateHandlerOptions = {}
) {
  const getSecret =
    options.getSecret ?? (() => process.env.SANITY_REVALIDATE_SECRET);

  return async function handler(
    req: NextApiRequest,
    res: NextApiResponse<RevalidateResponse>
  ): Promise<void> {
    if (req.method !== 'POST') {
      res.setHeader('Allow', 'POST');
      res.status(HTTP_METHOD_NOT_ALLOWED).json({
        revalidated: false,
        error: 'Method not allowed.',
      });
      return;
    }

    const authError = authorizeRequest(req, getSecret);
    if (authError !== null) {
      res.status(authError.status).json({
        revalidated: false,
        error: authError.error,
      });
      return;
    }

    const resolution = parseAndResolvePaths(req.body);
    if (!resolution.ok) {
      res.status(HTTP_BAD_REQUEST).json({
        revalidated: false,
        error: resolution.error ?? 'Invalid revalidation request.',
      });
      return;
    }

    try {
      await Promise.all(resolution.paths.map((path) => res.revalidate(path)));
      res.status(HTTP_OK).json({
        revalidated: true,
        paths: resolution.paths,
      });
    } catch {
      res.status(HTTP_INTERNAL_SERVER_ERROR).json({
        revalidated: false,
        error: 'Revalidation failed.',
      });
    }
  };
}

export default createRevalidateHandler();
