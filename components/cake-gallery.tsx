"use client";

import Image from "next/image";
import { useCallback, useEffect, useRef, useState } from "react";
import { ArrowDown, ArrowLeft, ArrowRight, X } from "lucide-react";

type Cake = {
  src: string;
  alt: string;
  name: string;
  width: number;
  height: number;
};

const INITIAL_COUNT = 5;
const STEP = 3;

export default function CakeGallery({ cakes }: { cakes: Cake[] }) {
  const [visible, setVisible] = useState(INITIAL_COUNT);
  const [revealedFrom, setRevealedFrom] = useState<number | null>(null);
  const [openIndex, setOpenIndex] = useState<number | null>(null);
  const [announcement, setAnnouncement] = useState("");
  const gridRef = useRef<HTMLDivElement>(null);
  const dialogRef = useRef<HTMLDialogElement>(null);
  const pendingFocus = useRef<number | null>(null);

  const shown = cakes.slice(0, visible);
  const remaining = cakes.length - visible;
  const active = openIndex === null ? null : cakes[openIndex];
  const nextBatch = Math.min(STEP, remaining);

  const showMore = () => {
    pendingFocus.current = visible;
    setRevealedFrom(visible);
    setVisible((current) => Math.min(current + STEP, cakes.length));
  };

  const close = useCallback(() => setOpenIndex(null), []);

  const move = useCallback(
    (direction: 1 | -1) => {
      setOpenIndex((current) => {
        if (current === null) return current;
        return (current + direction + cakes.length) % cakes.length;
      });
    },
    [cakes.length],
  );

  useEffect(() => {
    if (visible === INITIAL_COUNT) return;
    const index = pendingFocus.current;
    pendingFocus.current = null;
    if (index === null) return;
    const target = gridRef.current?.querySelector<HTMLButtonElement>(`[data-index="${index}"]`);
    target?.focus();
    setAnnouncement(`Showing ${visible} of ${cakes.length} cakes.`);
  }, [visible, cakes.length]);

  useEffect(() => {
    const dialog = dialogRef.current;
    if (!dialog) return;
    if (openIndex === null) {
      if (dialog.open) dialog.close();
      return;
    }
    if (!dialog.open) dialog.showModal();
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const previousOverflow = document.body.style.overflow;
    document.body.style.overflow = "hidden";
    return () => {
      document.body.style.overflow = previousOverflow;
    };
  }, [openIndex]);

  useEffect(() => {
    if (openIndex === null) return;
    const onKeyDown = (event: KeyboardEvent) => {
      if (event.key === "ArrowRight") {
        event.preventDefault();
        move(1);
      }
      if (event.key === "ArrowLeft") {
        event.preventDefault();
        move(-1);
      }
    };
    window.addEventListener("keydown", onKeyDown);
    return () => window.removeEventListener("keydown", onKeyDown);
  }, [openIndex, move]);

  return (
    <>
      <div className="gallery-grid" id="cake-gallery" ref={gridRef}>
        {shown.map((cake, index) => {
          const isNew = revealedFrom !== null && index >= revealedFrom;
          return (
            <figure className="gallery-card" key={cake.src}>
              <button
                type="button"
                className={`gallery-photo${isNew ? " is-new" : ""}`}
                data-index={index}
                onClick={() => setOpenIndex(index)}
                aria-haspopup="dialog"
                style={isNew ? { animationDelay: `${(index - revealedFrom) * 30}ms` } : undefined}
              >
                <Image
                  src={cake.src}
                  alt={cake.alt}
                  fill
                  loading="lazy"
                  quality={70}
                  sizes="(max-width: 1100px) 46vw, 32vw"
                />
              </button>
              <figcaption>
                <span>{String(index + 1).padStart(2, "0")}</span>
                {cake.name}
              </figcaption>
            </figure>
          );
        })}
      </div>

      <div className="gallery-more-row">
        {remaining > 0 ? (
          <button
            type="button"
            className="gallery-more"
            onClick={showMore}
            aria-controls="cake-gallery"
          >
            Show {nextBatch} more {nextBatch === 1 ? "cake" : "cakes"}
            <ArrowDown size={15} aria-hidden="true" />
          </button>
        ) : null}
        <p className="gallery-count" aria-hidden="true">
          {Math.min(visible, cakes.length)} / {cakes.length} cakes
        </p>
      </div>

      <p className="visually-hidden" aria-live="polite" aria-atomic="true">
        {announcement}
      </p>

      <dialog
        ref={dialogRef}
        className="lightbox"
        aria-labelledby="lightbox-title"
        onClose={close}
        onClick={(event) => {
          if (event.target === dialogRef.current) close();
        }}
      >
        {active && openIndex !== null ? (
          <div className="lightbox-inner">
            <button
              type="button"
              className="lightbox-close"
              onClick={close}
              aria-label="Close larger view"
            >
              <X size={18} aria-hidden="true" />
            </button>
            <div className="lightbox-media">
              <Image
                src={active.src}
                alt={active.alt}
                width={active.width}
                height={active.height}
                loading="lazy"
                quality={75}
                sizes="(max-width: 900px) 92vw, 640px"
                className="lightbox-image"
              />
            </div>
            <div className="lightbox-bar">
              <p className="lightbox-name" id="lightbox-title">
                <span>{String(openIndex + 1).padStart(2, "0")}</span>
                {active.name}
              </p>
              <div className="lightbox-nav">
                <button type="button" onClick={() => move(-1)} aria-label="Previous cake">
                  <ArrowLeft size={16} aria-hidden="true" />
                </button>
                <span className="lightbox-count" aria-hidden="true">
                  {openIndex + 1} / {cakes.length}
                </span>
                <button type="button" onClick={() => move(1)} aria-label="Next cake">
                  <ArrowRight size={16} aria-hidden="true" />
                </button>
              </div>
            </div>
            <p className="visually-hidden" aria-live="polite">
              {active.name}, {openIndex + 1} of {cakes.length}
            </p>
          </div>
        ) : null}
      </dialog>
    </>
  );
}
