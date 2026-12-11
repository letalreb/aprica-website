'use client';

import { useEffect, useRef, useState } from 'react';

const SWIPE_THRESHOLD = 50;

type GalleryImage =
  | string
  | {
      src: string;
      alt: string;
    };

interface ImageGalleryProps {
  images: GalleryImage[];
  title?: string;
  /** Quante foto mostrare prima del pulsante "Mostra tutte" (tutte se assente) */
  max?: number;
}

export default function ImageGallery({ images, title, max }: ImageGalleryProps) {
  const [selectedImage, setSelectedImage] = useState<number | null>(null);
  const [tutte, setTutte] = useState(false);
  const visibili = max && !tutte ? images.slice(0, max) : images;
  const touchStart = useRef({ x: 0, y: 0 });

  // Lock background scroll while the lightbox is open, like a native modal
  useEffect(() => {
    if (selectedImage === null) return;

    const { overflow } = document.body.style;
    document.body.style.overflow = 'hidden';

    return () => {
      document.body.style.overflow = overflow;
    };
  }, [selectedImage]);

  const getSrc = (image: GalleryImage) => (typeof image === 'string' ? image : image.src);
  const getAlt = (image: GalleryImage, index: number) =>
    typeof image === 'string'
      ? `Foto ${index + 1} degli appartamenti Chalet Holly-Wood ad Aprica (SO)`
      : image.alt;

  const openLightbox = (index: number) => {
    setSelectedImage(index);
  };

  const closeLightbox = () => {
    setSelectedImage(null);
  };

  const goToPrevious = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage > 0 ? selectedImage - 1 : images.length - 1);
    }
  };

  const goToNext = () => {
    if (selectedImage !== null) {
      setSelectedImage(selectedImage < images.length - 1 ? selectedImage + 1 : 0);
    }
  };

  const handleKeyDown = (e: React.KeyboardEvent) => {
    if (e.key === 'Escape') closeLightbox();
    if (e.key === 'ArrowLeft') goToPrevious();
    if (e.key === 'ArrowRight') goToNext();
  };

  const handleTouchStart = (e: React.TouchEvent) => {
    touchStart.current = { x: e.touches[0].clientX, y: e.touches[0].clientY };
  };

  const handleTouchEnd = (e: React.TouchEvent) => {
    const deltaX = e.changedTouches[0].clientX - touchStart.current.x;
    const deltaY = e.changedTouches[0].clientY - touchStart.current.y;

    if (Math.abs(deltaX) < Math.abs(deltaY) || Math.abs(deltaX) < SWIPE_THRESHOLD) return;

    if (deltaX < 0) {
      goToNext();
    } else {
      goToPrevious();
    }
  };

  return (
    <>
      <div>
        {title && <h3 className="mb-6">{title}</h3>}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
          {visibili.map((image, index) => (
            <button
              key={index}
              className="cornice aspect-square cursor-pointer outline-offset-[-2px] transition-opacity hover:opacity-90"
              onClick={() => openLightbox(index)}
              type="button"
              aria-label={`Ingrandisci: ${getAlt(image, index)}`}
            >
              <img
                src={getSrc(image)}
                alt={getAlt(image, index)}
                loading={index < 4 ? 'eager' : 'lazy'}
                fetchPriority={index === 0 ? 'high' : undefined}
                className="foto"
              />
            </button>
          ))}
        </div>
        {max && !tutte && images.length > max && (
          <button type="button" onClick={() => setTutte(true)} className="btn btn-secondario mt-8 text-ink">
            Mostra tutte le {images.length} foto
          </button>
        )}
      </div>

      {/* Lightbox */}
      {selectedImage !== null && (
        <div
          className="su-scuro fixed inset-0 z-50 flex items-center justify-center overscroll-contain bg-ink pt-safe pb-safe"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          tabIndex={0}
          role="dialog"
          aria-modal="true"
          aria-label="Foto ingrandita"
        >
          <button
            type="button"
            onClick={closeLightbox}
            className="absolute right-3 top-3 z-10 flex h-12 w-12 items-center justify-center text-ondark transition-colors hover:bg-ink-2"
            aria-label="Chiudi"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M6 6l12 12M18 6L6 18" /></svg>
          </button>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-2 z-10 hidden h-12 w-12 items-center justify-center text-ondark transition-colors hover:bg-ink-2 sm:flex"
            aria-label="Foto precedente"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M15 5l-7 7 7 7" /></svg>
          </button>
          <figure className="max-h-full max-w-6xl px-4" onClick={(e) => e.stopPropagation()}>
            <img
              src={getSrc(images[selectedImage])}
              alt={getAlt(images[selectedImage], selectedImage)}
              className="mx-auto max-h-[84vh] max-w-full object-contain"
            />
            <figcaption className="mt-4 text-center text-[length:var(--text-sm)] text-ondark-muted">
              {getAlt(images[selectedImage], selectedImage)}, {selectedImage + 1} di {images.length}
            </figcaption>
          </figure>
          <button
            type="button"
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-2 z-10 hidden h-12 w-12 items-center justify-center text-ondark transition-colors hover:bg-ink-2 sm:flex"
            aria-label="Foto successiva"
          >
            <svg aria-hidden="true" viewBox="0 0 24 24" className="h-7 w-7" fill="none" stroke="currentColor" strokeWidth="1.5"><path d="M9 5l7 7-7 7" /></svg>
          </button>
        </div>
      )}
    </>
  );
}
