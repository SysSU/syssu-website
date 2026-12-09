import { createClient, type SanityClient } from '@sanity/client';
import { getSanityConfig } from './config';

let cachedClient: SanityClient | null | undefined;

export function getSanityClient(): SanityClient | null {
  if (cachedClient !== undefined) {
    return cachedClient;
  }

  const config = getSanityConfig();
  if (config === null) {
    cachedClient = null;
    return null;
  }

  cachedClient = createClient({
    projectId: config.projectId,
    dataset: config.dataset,
    apiVersion: config.apiVersion,
    useCdn: false,
  });

  return cachedClient;
}
