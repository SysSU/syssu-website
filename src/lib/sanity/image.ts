import imageUrlBuilder from '@sanity/image-url';
import { getSanityConfig } from './config';
import type { SanityImageWithMeta } from './types';

const DEFAULT_IMAGE_WIDTH = 1200;

function readTrimmedString(value: string | undefined): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function resolveSanityImageUrl(
  image: SanityImageWithMeta | null | undefined,
  width = DEFAULT_IMAGE_WIDTH
): string | null {
  const asset = image?.asset;
  if (image === null || image === undefined || asset === undefined) {
    return null;
  }

  const hasAssetId =
    readTrimmedString(asset._ref) !== null ||
    readTrimmedString(asset._id) !== null;

  if (hasAssetId) {
    const config = getSanityConfig();
    if (config !== null) {
      const builder = imageUrlBuilder({
        projectId: config.projectId,
        dataset: config.dataset,
      });

      return builder.image(image).width(width).auto('format').url();
    }
  }

  return readTrimmedString(asset.url);
}
