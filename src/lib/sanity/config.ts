export const DEFAULT_SANITY_DATASET = 'production';
export const DEFAULT_SANITY_API_VERSION = '2025-01-01';
export const ISR_REVALIDATE_SECONDS = 60;

export interface SanityConfig {
  readonly projectId: string;
  readonly dataset: string;
  readonly apiVersion: string;
}

const VALID_PROJECT_ID_PATTERN = /^[a-z0-9-]+$/;

function readEnvOrDefault(value: string | undefined, fallback: string): string {
  const trimmed = value?.trim() ?? '';
  return trimmed.length > 0 ? trimmed : fallback;
}

export function getSanityConfig(): SanityConfig | null {
  const projectId = process.env.NEXT_PUBLIC_SANITY_PROJECT_ID?.trim() ?? '';
  if (projectId.length === 0 || !VALID_PROJECT_ID_PATTERN.test(projectId)) {
    return null;
  }

  return {
    projectId,
    dataset: readEnvOrDefault(
      process.env.NEXT_PUBLIC_SANITY_DATASET,
      DEFAULT_SANITY_DATASET
    ),
    apiVersion: readEnvOrDefault(
      process.env.NEXT_PUBLIC_SANITY_API_VERSION,
      DEFAULT_SANITY_API_VERSION
    ),
  };
}

export function isSanityConfigured(): boolean {
  return getSanityConfig() !== null;
}
