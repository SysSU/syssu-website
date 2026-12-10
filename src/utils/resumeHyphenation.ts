export interface ResumeHyphenationPart {
  readonly string: string;
  readonly hyphen: null;
}

const MAX_UNBROKEN_TOKEN_LENGTH = 20;
const LONG_TOKEN_CHUNK_SIZE = 16;

const URL_DELIMITERS = new Set(['/', '-', '_', '@', '.']);
const HYPHEN_DELIMITERS = new Set(['-']);

function splitAfterDelimiters(
  word: string,
  delimiters: ReadonlySet<string>
): string[] {
  const parts: string[] = [];
  let current = '';

  for (const char of word) {
    current += char;
    if (delimiters.has(char)) {
      parts.push(current);
      current = '';
    }
  }

  if (current.length > 0) {
    parts.push(current);
  }

  return parts;
}

function chunkLongSegment(segment: string): ResumeHyphenationPart[] {
  if (segment.length <= MAX_UNBROKEN_TOKEN_LENGTH) {
    return [{ string: segment, hyphen: null }];
  }

  const chunks: ResumeHyphenationPart[] = [];
  for (let index = 0; index < segment.length; index += LONG_TOKEN_CHUNK_SIZE) {
    chunks.push({
      string: segment.slice(index, index + LONG_TOKEN_CHUNK_SIZE),
      hyphen: null,
    });
  }

  return chunks;
}

export function splitResumeWord(
  word: string
): (string | ResumeHyphenationPart)[] {
  if (word.length === 0) {
    return [word];
  }

  const isUrlOrIdentifier =
    word.includes('/') ||
    word.includes('@') ||
    word.includes('_') ||
    (word.includes('.') && word.length > MAX_UNBROKEN_TOKEN_LENGTH);
  const hasHyphen = word.includes('-');

  if (
    !isUrlOrIdentifier &&
    !hasHyphen &&
    word.length <= MAX_UNBROKEN_TOKEN_LENGTH
  ) {
    return [word];
  }

  const delimiters = isUrlOrIdentifier ? URL_DELIMITERS : HYPHEN_DELIMITERS;
  const segments = splitAfterDelimiters(word, delimiters);
  return segments.flatMap(chunkLongSegment);
}
