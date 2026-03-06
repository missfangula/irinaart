"use client";

import Image from "next/image";
import { useState, useCallback, useEffect } from "react";
import type { Painting } from "@/config/gallery";

function PaintingCard({
  painting,
  onClick,
}: {
  painting: Painting;
  onClick: () => void;
}) {
  const [imgError, setImgError] = useState(false);

  return (
    <div
      className="relative overflow-hidden cursor-pointer group break-inside-avoid mb-5"
      onClick={onClick}
    >
      {imgError ? (
        <div className="relative aspect-[4/5] bg-neutral-100">
          <PlaceholderImage title={painting.title} />
        </div>
      ) : (
        <Image
          src={painting.src}
          alt={painting.title}
          width={800}
          height={800}
          className="w-full h-auto transition-transform duration-500 group-hover:scale-[1.01]"
          sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
          onError={() => setImgError(true)}
        />
      )}

      <div className="absolute inset-0 bg-black/50 flex items-end transition-opacity duration-300 opacity-0 group-hover:opacity-100">
        <div className="p-4 text-white w-full">
          <h3 className="text-xs font-medium leading-snug">
            {painting.title}
          </h3>
          <p className="text-[11px] text-white/70 mt-0.5 font-light">
            {painting.medium}
          </p>
        </div>
      </div>
    </div>
  );
}

function Lightbox({
  painting,
  paintings,
  onClose,
  onNavigate,
}: {
  painting: Painting;
  paintings: Painting[];
  onClose: () => void;
  onNavigate: (index: number) => void;
}) {
  const currentIndex = paintings.indexOf(painting);

  const goPrev = useCallback(() => {
    if (currentIndex > 0) onNavigate(currentIndex - 1);
  }, [currentIndex, onNavigate]);

  const goNext = useCallback(() => {
    if (currentIndex < paintings.length - 1) onNavigate(currentIndex + 1);
  }, [currentIndex, paintings.length, onNavigate]);

  useEffect(() => {
    function handleKey(e: KeyboardEvent) {
      if (e.key === "Escape") onClose();
      if (e.key === "ArrowLeft") goPrev();
      if (e.key === "ArrowRight") goNext();
    }
    document.addEventListener("keydown", handleKey);
    return () => document.removeEventListener("keydown", handleKey);
  }, [onClose, goPrev, goNext]);

  return (
    <div
      className="fixed inset-0 z-[100] bg-black/90 flex items-center justify-center"
      onClick={onClose}
    >
      {/* Close button */}
      <button
        onClick={onClose}
        className="absolute top-5 right-5 text-white/60 hover:text-white text-2xl z-10 w-10 h-10 flex items-center justify-center transition-colors"
        aria-label="Close"
      >
        &times;
      </button>

      {/* Prev arrow */}
      {currentIndex > 0 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            goPrev();
          }}
          className="absolute left-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-3xl z-10 w-12 h-12 flex items-center justify-center transition-colors"
          aria-label="Previous"
        >
          &#8249;
        </button>
      )}

      {/* Next arrow */}
      {currentIndex < paintings.length - 1 && (
        <button
          onClick={(e) => {
            e.stopPropagation();
            goNext();
          }}
          className="absolute right-4 top-1/2 -translate-y-1/2 text-white/40 hover:text-white text-3xl z-10 w-12 h-12 flex items-center justify-center transition-colors"
          aria-label="Next"
        >
          &#8250;
        </button>
      )}

      {/* Image */}
      <div className="flex flex-col items-center pointer-events-none">
        {/* eslint-disable-next-line @next/next/no-img-element */}
        <img
          src={painting.src}
          alt={painting.title}
          className="max-w-[90vw] max-h-[75vh] w-auto h-auto pointer-events-auto"
          onClick={(e) => e.stopPropagation()}
        />
        <div className="mt-4 text-center">
          <h3 className="text-sm font-light text-white">{painting.title}</h3>
          <p className="text-xs text-white/50 mt-1 font-light">
            {painting.medium}
          </p>
        </div>
      </div>
    </div>
  );
}

function PlaceholderImage({ title }: { title: string }) {
  const colors = [
    "from-stone-200 to-stone-300",
    "from-amber-100 to-amber-200",
    "from-slate-200 to-slate-300",
    "from-zinc-200 to-zinc-300",
    "from-neutral-200 to-neutral-300",
    "from-stone-100 to-stone-200",
  ];
  const hash = title
    .split("")
    .reduce((acc, c) => acc + c.charCodeAt(0), 0);
  const color = colors[hash % colors.length];

  return (
    <div
      className={`absolute inset-0 bg-gradient-to-br ${color} flex items-center justify-center p-6`}
    >
      <span className="text-xs text-stone-400 text-center font-light leading-relaxed">
        {title}
      </span>
    </div>
  );
}

export default function Gallery({
  paintings,
  title,
}: {
  paintings: Painting[];
  title: string;
}) {
  const [lightboxIndex, setLightboxIndex] = useState<number | null>(null);

  return (
    <>
      <div className="h-screen overflow-y-auto gallery-scroll">
        <div className="px-8 pt-8 pb-4 md:px-12 md:pt-10">
          <h2 className="text-sm font-light text-muted tracking-wide">
            {title}
          </h2>
        </div>
        <div className="px-6 pb-16 md:px-10">
          <div className="columns-1 sm:columns-2 lg:columns-3 gap-5">
            {paintings.map((painting, i) => (
              <PaintingCard
                key={`${painting.title}-${i}`}
                painting={painting}
                onClick={() => setLightboxIndex(i)}
              />
            ))}
          </div>
        </div>
      </div>

      {lightboxIndex !== null && paintings[lightboxIndex] && (
        <Lightbox
          painting={paintings[lightboxIndex]}
          paintings={paintings}
          onClose={() => setLightboxIndex(null)}
          onNavigate={setLightboxIndex}
        />
      )}
    </>
  );
}
