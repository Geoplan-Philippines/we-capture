"use client";

import { Download, LoaderCircle } from "lucide-react";
import { useEffect, useRef, useState } from "react";
import { WAIT_FOR_PHOTO_MS, photoDownloadUrl, waitForPhoto } from "@/lib/download";
import { downloadFileName } from "@/lib/photo-id";

const BUTTON =
  "btn-accent font-display inline-flex h-16 w-full items-center justify-center gap-2.5 rounded-xl text-xl font-[800] active:scale-[0.99]";

/**
 * Download without a lead form. If the visitor arrives before the booth has
 * finished sending the PNG, tapping queues the download until it lands.
 */
export function DownloadButton({ photoId, initiallyReady }: { photoId: string; initiallyReady: boolean }) {
  const [ready, setReady] = useState(initiallyReady);
  const [queued, setQueued] = useState(false);
  const [late, setLate] = useState(false);
  const link = useRef<HTMLAnchorElement>(null);

  useEffect(() => {
    if (ready || late) return;
    const abort = new AbortController();
    void waitForPhoto(photoId, Date.now() + WAIT_FOR_PHOTO_MS, abort.signal).then((arrived) => {
      if (abort.signal.aborted) return;
      if (arrived) {
        setReady(true);
      } else {
        setLate(true);
        setQueued(false);
      }
    });
    return () => abort.abort();
  }, [photoId, ready, late]);

  // The visitor tapped before the photo arrived: start it now.
  useEffect(() => {
    if (ready && queued) link.current?.click();
  }, [ready, queued]);

  return (
    <div className="mt-6 flex flex-col gap-4 text-center">
      {ready ? (
        <a ref={link} href={photoDownloadUrl(photoId)} download={downloadFileName(photoId)} className={BUTTON}>
          <Download className="size-6" aria-hidden />
          Download photo
        </a>
      ) : (
        <button
          type="button"
          disabled={queued}
          onClick={() => {
            setQueued(true);
            setLate(false);
          }}
          className={BUTTON}
        >
          {queued ? (
            <LoaderCircle className="size-6 animate-spin" aria-hidden />
          ) : (
            <Download className="size-6" aria-hidden />
          )}
          {queued ? "Finishing your photo" : "Download photo"}
        </button>
      )}
      <p className="text-base leading-relaxed text-mist" aria-live="polite">
        {late
          ? "Your photo is still on its way from the booth. Keep this page open and try again in a moment."
          : queued && !ready
            ? "The booth is still sending the full-size photo. Your download starts as soon as it arrives."
            : "On iPhone, you can also press and hold the photo above to save it to Photos."}
      </p>
    </div>
  );
}
