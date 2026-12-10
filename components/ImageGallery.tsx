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
      <section>
        {title && <h3 className="font-serif text-[1.8rem] mb-6 text-inchiostro">{title}</h3>}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-4 gap-2 md:gap-3">
          {visibili.map((image, index) => (
            <button
              key={index}
              className="aspect-square overflow-hidden hover:opacity-90 transition-opacity cursor-pointer group"
              onClick={() => openLightbox(index)}
              type="button"
              aria-label={`Ingrandisci: ${getAlt(image, index)}`}
            >
              <img
                src={getSrc(image)}
                alt={getAlt(image, index)}
                loading="lazy"
                className="w-full h-full object-cover group-hover:scale-[1.03] transition-transform duration-700"
              />
            </button>
          ))}
        </div>
        {max && !tutte && images.length > max && (
          <button type="button" onClick={() => setTutte(true)} className="btn btn-secondario mt-8 text-inchiostro">
            Mostra tutte le {images.length} foto
          </button>
        )}
      </section>

      {/* Lightbox Modal */}
      {selectedImage !== null && (
        <div
          className="fixed inset-0 bg-black/95 z-50 flex items-center justify-center overscroll-contain pt-safe pb-safe"
          onClick={closeLightbox}
          onKeyDown={handleKeyDown}
          onTouchStart={handleTouchStart}
          onTouchEnd={handleTouchEnd}
          tabIndex={0}
        >
          {/* Close Button */}
          <button
            onClick={closeLightbox}
            className="absolute top-4 right-4 text-white text-4xl font-light hover:text-gray-300 transition-colors z-10"
            aria-label="Chiudi"
          >
            ×
          </button>

          {/* Previous Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-4 text-white text-5xl font-light hover:text-gray-300 transition-colors z-10"
            aria-label="Immagine precedente"
          >
            ‹
          </button>

          {/* Image */}
          <div
            className="max-w-7xl max-h-[90vh] mx-auto px-16"
            onClick={(e) => e.stopPropagation()}
          >
            <img
              src={getSrc(images[selectedImage])}
              alt={getAlt(images[selectedImage], selectedImage)}
              className="max-w-full max-h-[90vh] object-contain mx-auto brightness-105 contrast-110 saturate-110"
            />
            {/* Counter */}
            <div className="text-white text-center mt-4 text-sm">
              {selectedImage + 1} / {images.length}
            </div>
          </div>

          {/* Next Button */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-4 text-white text-5xl font-light hover:text-gray-300 transition-colors z-10"
            aria-label="Immagine successiva"
          >
            ›
          </button>
        </div>
      )}
    </>
  );
}
