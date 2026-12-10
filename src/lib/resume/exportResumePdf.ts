import type { PortfolioData } from '@data/portfolio';
import { buildResumeViewModel } from '@/utils/resumeData';

const FALLBACK_DOWNLOAD_REVOKE_DELAY_MS = 60_000;

export interface PreviewWindowLike {
  closed: boolean;
  opener: unknown;
  document?: {
    title: string;
    body?: {
      textContent: string | null;
    } | null;
  };
  location: {
    replace: (url: string) => void;
  };
  close: () => void;
}

export interface ExportResumeDependencies {
  readonly generateBlob?: (portfolio: PortfolioData) => Promise<Blob>;
  readonly openWindow?: (
    url: string,
    target: string
  ) => PreviewWindowLike | null;
  readonly createObjectUrl?: (blob: Blob) => string;
  readonly revokeObjectUrl?: (url: string) => void;
  readonly fallbackDownloadUrl?: (url: string, filename: string) => void;
  readonly scheduleRevoke?: (callback: () => void, delayMs: number) => void;
}

interface TrackedPreviewBlob {
  readonly url: string;
  readonly previewTab: PreviewWindowLike;
  readonly revokeObjectUrl: (url: string) => void;
}

const trackedPreviewBlobs: TrackedPreviewBlob[] = [];

async function defaultGenerateBlob(portfolio: PortfolioData): Promise<Blob> {
  const { generateResumePdfBlob } = await import('./generateResumePdfBlob');
  return generateResumePdfBlob(portfolio);
}

function defaultOpenWindow(
  url: string,
  target: string
): PreviewWindowLike | null {
  return window.open(url, target);
}

export function triggerBlobDownload(url: string, filename: string): void {
  const link = document.createElement('a');
  link.href = url;
  link.download = filename;
  link.rel = 'noopener noreferrer';
  document.body.appendChild(link);
  link.click();
  link.remove();
}

function defaultScheduleRevoke(callback: () => void, delayMs: number): void {
  if (typeof window !== 'undefined') {
    window.setTimeout(callback, delayMs);
    return;
  }

  setTimeout(callback, delayMs);
}

function setLoadingPlaceholder(previewTab: PreviewWindowLike | null): void {
  if (previewTab === null || previewTab.closed) {
    return;
  }

  try {
    if (previewTab.document !== undefined) {
      previewTab.document.title = 'Generating Resume PDF...';
      if (
        previewTab.document.body !== undefined &&
        previewTab.document.body !== null
      ) {
        previewTab.document.body.textContent = 'Generating resume PDF...';
      }
    }
  } catch {
    // Ignore cross-origin or restricted blank window document access errors.
  }
}

function pruneClosedPreviewBlobs(): void {
  for (let index = trackedPreviewBlobs.length - 1; index >= 0; index -= 1) {
    const entry = trackedPreviewBlobs.at(index);
    if (entry !== undefined && entry.previewTab.closed) {
      entry.revokeObjectUrl(entry.url);
      trackedPreviewBlobs.splice(index, 1);
    }
  }
}

interface ResolvedExportDependencies {
  readonly generateBlob: (portfolio: PortfolioData) => Promise<Blob>;
  readonly openWindow: (
    url: string,
    target: string
  ) => PreviewWindowLike | null;
  readonly createObjectUrl: (blob: Blob) => string;
  readonly revokeObjectUrl: (url: string) => void;
  readonly fallbackDownloadUrl: (url: string, filename: string) => void;
  readonly scheduleRevoke: (callback: () => void, delayMs: number) => void;
}

function resolveDependencies(
  deps: ExportResumeDependencies
): ResolvedExportDependencies {
  return {
    generateBlob: deps.generateBlob ?? defaultGenerateBlob,
    openWindow: deps.openWindow ?? defaultOpenWindow,
    createObjectUrl:
      deps.createObjectUrl ?? ((blob: Blob) => URL.createObjectURL(blob)),
    revokeObjectUrl:
      deps.revokeObjectUrl ?? ((url: string) => URL.revokeObjectURL(url)),
    fallbackDownloadUrl: deps.fallbackDownloadUrl ?? triggerBlobDownload,
    scheduleRevoke: deps.scheduleRevoke ?? defaultScheduleRevoke,
  };
}

function isOpenWindow(
  previewTab: PreviewWindowLike | null
): previewTab is PreviewWindowLike {
  return previewTab !== null && !previewTab.closed;
}

export async function openResumePdfInNewTab(
  portfolio: PortfolioData,
  deps: ExportResumeDependencies = {}
): Promise<void> {
  const {
    generateBlob,
    openWindow,
    createObjectUrl,
    revokeObjectUrl,
    fallbackDownloadUrl,
    scheduleRevoke,
  } = resolveDependencies(deps);

  pruneClosedPreviewBlobs();

  const filename = buildResumeViewModel(portfolio).metadata.filename;
  const previewTab = openWindow('', '_blank');
  setLoadingPlaceholder(previewTab);

  try {
    const blob = await generateBlob(portfolio);

    if (previewTab !== null && previewTab.closed) {
      return;
    }

    const blobUrl = createObjectUrl(blob);

    if (previewTab !== null) {
      trackedPreviewBlobs.push({
        url: blobUrl,
        previewTab,
        revokeObjectUrl,
      });
      previewTab.opener = null;
      previewTab.location.replace(blobUrl);
      return;
    }

    fallbackDownloadUrl(blobUrl, filename);
    scheduleRevoke(() => {
      revokeObjectUrl(blobUrl);
    }, FALLBACK_DOWNLOAD_REVOKE_DELAY_MS);
  } catch (error) {
    if (isOpenWindow(previewTab)) {
      previewTab.close();
    }

    throw error;
  }
}
