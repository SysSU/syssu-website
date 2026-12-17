export function pickNonEmptyString(
  value: string | undefined,
  fallback: string
): string {
  if (typeof value !== 'string') {
    return fallback;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : fallback;
}

export function pickOptionalString(
  value: string | null | undefined
): string | null {
  if (typeof value !== 'string') {
    return null;
  }

  const trimmed = value.trim();
  return trimmed.length > 0 ? trimmed : null;
}

export function pickStringList(
  values: readonly string[] | undefined,
  fallback: readonly string[]
): readonly string[] {
  if (values === undefined || values.length === 0) {
    return fallback;
  }

  const cleaned = values
    .map((entry) => entry.trim())
    .filter((entry) => entry.length > 0);

  return cleaned.length > 0 ? cleaned : fallback;
}

export function isSafeHref(href: string | undefined): href is string {
  if (typeof href !== 'string') {
    return false;
  }

  const trimmed = href.trim();
  if (
    (trimmed.startsWith('/') && !trimmed.startsWith('//')) ||
    trimmed.startsWith('#')
  ) {
    return true;
  }

  try {
    const parsed = new URL(trimmed);
    return (
      parsed.protocol === 'https:' ||
      parsed.protocol === 'http:' ||
      parsed.protocol === 'mailto:'
    );
  } catch {
    return false;
  }
}
