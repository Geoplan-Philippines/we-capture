/** How long the phone waits for the booth's PNG before asking the visitor to retry. */
export const WAIT_FOR_PHOTO_MS = 4 * 60 * 1000;
const POLL_MS = 2000;

export const photoDownloadUrl = (photoId: string) => `/api/photos/${photoId}?download=1`;

/** Polls until the booth's PNG is stored, the deadline passes, or the signal aborts. */
export async function waitForPhoto(photoId: string, deadline: number, signal?: AbortSignal): Promise<boolean> {
  while (Date.now() < deadline && !signal?.aborted) {
    try {
      const response = await fetch(`/api/photos/${photoId}/status`, { cache: "no-store", signal });
      const body = (await response.json().catch(() => ({}))) as { ready?: boolean };
      if (response.ok && body.ready) return true;
    } catch {
      // Phone lost signal for a moment; keep trying until the deadline.
    }
    await new Promise((resolve) => setTimeout(resolve, POLL_MS));
  }
  return false;
}
