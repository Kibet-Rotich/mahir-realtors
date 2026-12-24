'use client';

import { useState } from 'react';
import Image from 'next/image';
import { FiX, FiChevronLeft, FiChevronRight, FiCamera } from 'react-icons/fi';
import type { PropertyImage } from '@/lib/types';

interface Props {
  images: PropertyImage[];
}

export default function ImageGallery({ images }: Props) {
  const [activeIndex, setActiveIndex] = useState(0);
  const [lightboxOpen, setLightboxOpen] = useState(false);

  const sortedImages = [...images].sort((a, b) => a.displayOrder - b.displayOrder);
  const activeImage = sortedImages[activeIndex] || { url: '/images/placeholder-property.svg', altText: 'Property' };

  function prev() {
    setActiveIndex((i) => (i > 0 ? i - 1 : sortedImages.length - 1));
  }

  function next() {
    setActiveIndex((i) => (i < sortedImages.length - 1 ? i + 1 : 0));
  }

  return (
    <>
      <div className="space-y-3">
        {/* Main image */}
        <div
          className="relative aspect-[16/10] rounded-2xl overflow-hidden bg-warm-100 cursor-pointer group"
          onClick={() => setLightboxOpen(true)}
        >
          <Image
            src={activeImage.url}
            alt={activeImage.altText || 'Property image'}
            fill
            className="object-cover"
            priority
            sizes="(max-width: 768px) 100vw, 60vw"
          />
          <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors" />
          {/* Image count badge */}
          <div className="absolute bottom-3 right-3 bg-primary-800/80 text-white px-3 py-1 rounded-full text-sm flex items-center gap-1.5">
            <FiCamera size={14} />
            {activeIndex + 1} / {sortedImages.length}
          </div>
          {/* Nav arrows */}
          {sortedImages.length > 1 && (
            <>
              <button
                onClick={(e) => { e.stopPropagation(); prev(); }}
                className="absolute left-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors"
              >
                <FiChevronLeft size={20} />
              </button>
              <button
                onClick={(e) => { e.stopPropagation(); next(); }}
                className="absolute right-3 top-1/2 -translate-y-1/2 w-10 h-10 bg-white/80 hover:bg-white rounded-full flex items-center justify-center shadow transition-colors"
              >
                <FiChevronRight size={20} />
              </button>
            </>
          )}
        </div>

        {/* Thumbnails */}
        {sortedImages.length > 1 && (
          <div className="flex gap-2 overflow-x-auto pb-1">
            {sortedImages.map((img, i) => (
              <button
                key={img.id}
                onClick={() => setActiveIndex(i)}
                className={`relative w-20 h-16 shrink-0 rounded-xl overflow-hidden border-2 transition-colors ${
                  i === activeIndex ? 'border-secondary-500' : 'border-transparent hover:border-warm-300'
                }`}
              >
                <Image
                  src={img.thumbnailUrl || img.url}
                  alt={img.altText || `Thumbnail ${i + 1}`}
                  fill
                  className="object-cover"
                  sizes="80px"
                />
              </button>
            ))}
          </div>
        )}
      </div>

      {/* Lightbox */}
      {lightboxOpen && (
        <div className="fixed inset-0 z-[60] bg-black/90 flex items-center justify-center">
          <button
            onClick={() => setLightboxOpen(false)}
            className="absolute top-4 right-4 w-10 h-10 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <FiX size={24} />
          </button>
          <button
            onClick={prev}
            className="absolute left-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <FiChevronLeft size={28} />
          </button>
          <button
            onClick={next}
            className="absolute right-4 top-1/2 -translate-y-1/2 w-12 h-12 bg-white/20 hover:bg-white/30 text-white rounded-full flex items-center justify-center transition-colors"
          >
            <FiChevronRight size={28} />
          </button>
          <div className="relative w-full max-w-5xl aspect-[16/10] mx-4">
            <Image
              src={activeImage.url}
              alt={activeImage.altText || 'Property image'}
              fill
              className="object-contain"
              sizes="100vw"
            />
          </div>
          <div className="absolute bottom-4 text-white text-sm">
            {activeIndex + 1} / {sortedImages.length}
          </div>
        </div>
      )}
    </>
  );
}
