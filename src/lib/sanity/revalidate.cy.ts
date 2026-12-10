import {
  extractBearerOrHeaderSecret,
  isAllowlistedRevalidatePath,
  isValidBlogSlug,
  resolveRevalidatePaths,
} from './revalidate';

describe('Sanity revalidation validation helpers', () => {
  it('validates blog slugs and allowlisted paths', () => {
    expect(isValidBlogSlug('playwright-api-helpers')).to.equal(true);
    expect(isValidBlogSlug('2026-qa-notes')).to.equal(true);
    expect(isValidBlogSlug('../etc/passwd')).to.equal(false);
    expect(isValidBlogSlug('Upper_Case')).to.equal(false);

    expect(isAllowlistedRevalidatePath('/')).to.equal(true);
    expect(isAllowlistedRevalidatePath('/blog')).to.equal(true);
    expect(isAllowlistedRevalidatePath('/blog/valid-post-1')).to.equal(true);
    expect(isAllowlistedRevalidatePath('/api/revalidate')).to.equal(false);
    expect(isAllowlistedRevalidatePath('/blog/../secret')).to.equal(false);
  });

  it('resolves revalidation paths for Sanity document webhooks', () => {
    expect(
      resolveRevalidatePaths({
        _type: 'post',
        slug: { current: 'ai-assisted-qa' },
      })
    ).to.deep.equal({
      ok: true,
      paths: ['/blog', '/blog/ai-assisted-qa'],
    });

    expect(resolveRevalidatePaths({ _type: 'post' })).to.deep.equal({
      ok: true,
      paths: ['/blog'],
    });

    expect(resolveRevalidatePaths({ _type: 'post', slug: null })).to.deep.equal(
      {
        ok: true,
        paths: ['/blog'],
      }
    );

    expect(resolveRevalidatePaths({ _type: 'siteSettings' })).to.deep.equal({
      ok: true,
      paths: ['/', '/blog'],
    });

    expect(resolveRevalidatePaths({ _type: 'project' })).to.deep.equal({
      ok: true,
      paths: ['/', '/blog'],
    });
  });

  it('rejects invalid slugs, disallowed paths, and unknown document types', () => {
    const badSlug = resolveRevalidatePaths({
      _type: 'post',
      slug: 'invalid/slug',
    });
    expect(badSlug.ok).to.equal(false);

    const badExplicit = resolveRevalidatePaths({
      paths: ['/', '/admin'],
    });
    expect(badExplicit.ok).to.equal(false);

    const emptyPaths = resolveRevalidatePaths({ paths: [] });
    expect(emptyPaths.ok).to.equal(false);

    const unknownType = resolveRevalidatePaths({ _type: 'unknownType' });
    expect(unknownType.ok).to.equal(false);
  });

  it('extracts shared secrets from custom header or Bearer token', () => {
    expect(
      extractBearerOrHeaderSecret({
        'x-sanity-revalidate-secret': ' top-secret ',
      })
    ).to.equal('top-secret');

    expect(
      extractBearerOrHeaderSecret({
        authorization: 'Bearer bearer-secret',
      })
    ).to.equal('bearer-secret');

    expect(extractBearerOrHeaderSecret({})).to.equal(null);
    expect(
      extractBearerOrHeaderSecret({ authorization: 'Basic abc123' })
    ).to.equal(null);
  });
});
