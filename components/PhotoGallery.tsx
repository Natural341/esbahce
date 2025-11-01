"use client";

import Image from "next/image";
import { useState, useEffect, useRef } from "react";

interface Photo {
  id: string;
  url: string;
  alt: string;
}

interface PhotoGalleryProps {
  photos: Photo[];
}

export default function PhotoGallery({ photos }: PhotoGalleryProps) {
  const [selectedPhoto, setSelectedPhoto] = useState<number | null>(null);
  const [isLoaded, setIsLoaded] = useState(false);
  const [loadedImages, setLoadedImages] = useState<Set<number>>(new Set());
  const [hoveredIndex, setHoveredIndex] = useState<number | null>(null);
  const observerRef = useRef<IntersectionObserver | null>(null);

  useEffect(() => {
    setIsLoaded(true);
  }, []);

  // Intersection Observer for lazy loading animation
  useEffect(() => {
    observerRef.current = new IntersectionObserver(
      (entries) => {
        entries.forEach((entry) => {
          if (entry.isIntersecting) {
            const index = parseInt(entry.target.getAttribute("data-index") || "0");
            setLoadedImages((prev) => new Set(prev).add(index));
          }
        });
      },
      { threshold: 0.1 }
    );

    return () => observerRef.current?.disconnect();
  }, []);

  // Keyboard navigation
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedPhoto === null) return;

      if (e.key === "Escape") {
        setSelectedPhoto(null);
      } else if (e.key === "ArrowRight") {
        setSelectedPhoto((prev) => (prev! + 1) % photos.length);
      } else if (e.key === "ArrowLeft") {
        setSelectedPhoto((prev) => (prev! - 1 + photos.length) % photos.length);
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedPhoto, photos.length]);

  // Prevent body scroll when modal is open
  useEffect(() => {
    if (selectedPhoto !== null) {
      document.body.style.overflow = "hidden";
    } else {
      document.body.style.overflow = "unset";
    }
    return () => {
      document.body.style.overflow = "unset";
    };
  }, [selectedPhoto]);

  const openLightbox = (index: number) => {
    setSelectedPhoto(index);
  };

  const closeLightbox = () => {
    setSelectedPhoto(null);
  };

  const goToNext = () => {
    setSelectedPhoto((prev) => (prev! + 1) % photos.length);
  };

  const goToPrevious = () => {
    setSelectedPhoto((prev) => (prev! - 1 + photos.length) % photos.length);
  };

  // Dynamic Grid Layout - Varied and interesting
  const getGridItemClass = (index: number) => {
    // More dynamic pattern for visual interest (12 photos)
    const patterns = [
      "col-span-1 row-span-2", // Tall (0)
      "col-span-1 row-span-1", // Normal (1)
      "col-span-2 row-span-2", // Large featured (2)
      "col-span-1 row-span-1", // Normal (3)
      "col-span-1 row-span-2", // Tall (4)
      "col-span-1 row-span-1", // Normal (5)
      "col-span-2 row-span-1", // Wide (6)
      "col-span-1 row-span-1", // Normal (7)
      "col-span-1 row-span-2", // Tall (8)
      "col-span-1 row-span-1", // Normal (9)
      "col-span-1 row-span-1", // Normal (10)
      "col-span-2 row-span-1", // Wide (11)
    ];
    return patterns[index % patterns.length];
  };

  return (
    <>
      {/* Gallery Grid - Perfect Fill */}
      <div className="grid grid-cols-2 md:grid-cols-4 lg:grid-cols-4 auto-rows-[160px] md:auto-rows-[200px] gap-3 md:gap-4">
        {photos.map((photo, index) => {
          const isImageLoaded = loadedImages.has(index);

          return (
            <div
              key={photo.id}
              data-index={index}
              ref={(el) => {
                if (el && observerRef.current && !loadedImages.has(index)) {
                  observerRef.current.observe(el);
                }
              }}
              className={`group relative rounded-xl overflow-hidden cursor-pointer shadow-sm hover:shadow-2xl ${getGridItemClass(index)} ${
                isImageLoaded ? "animate-fade-in-scale" : "opacity-0"
              }`}
              style={{
                transitionDelay: `${(index % 13) * 60}ms`,
              }}
              onClick={() => openLightbox(index)}
              onMouseEnter={() => setHoveredIndex(index)}
              onMouseLeave={() => setHoveredIndex(null)}
            >
              {/* Image Container - Ultra Clean */}
              <div className="relative w-full h-full bg-gray-100">
                <Image
                  src={photo.url}
                  alt={photo.alt}
                  fill
                  className="object-cover transition-all duration-500 group-hover:scale-105"
                  sizes="(max-width: 768px) 50vw, 25vw"
                  quality={85}
                />

                {/* Minimal Dark Overlay on Hover */}
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/20 transition-all duration-300" />

                {/* Simple Zoom Icon */}
                <div className="absolute inset-0 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-all duration-300">
                  <div className="w-12 h-12 bg-white rounded-full flex items-center justify-center shadow-lg transform scale-90 group-hover:scale-100 transition-transform duration-300">
                    <svg
                      className="w-5 h-5 text-gray-700"
                      fill="none"
                      stroke="currentColor"
                      viewBox="0 0 24 24"
                    >
                      <path
                        strokeLinecap="round"
                        strokeLinejoin="round"
                        strokeWidth={2}
                        d="M21 21l-6-6m2-5a7 7 0 11-14 0 7 7 0 0114 0zM10 7v3m0 0v3m0-3h3m-3 0H7"
                      />
                    </svg>
                  </div>
                </div>
              </div>
            </div>
          );
        })}
      </div>

      {/* Lightbox Modal - Clean & Professional */}
      {selectedPhoto !== null && (
        <div
          className="fixed inset-0 z-[100] bg-black/96 backdrop-blur-sm flex items-center justify-center p-4 animate-fade-in"
          onClick={closeLightbox}
        >
          {/* Top Bar - Clean */}
          <div className="absolute top-0 left-0 right-0 z-[102] p-4 md:p-6">
            <div className="flex items-center justify-between max-w-7xl mx-auto">
              {/* Counter */}
              <div className="bg-black/50 backdrop-blur-md px-4 py-2 rounded-lg">
                <span className="text-white font-medium text-sm">
                  {selectedPhoto + 1} / {photos.length}
                </span>
              </div>

              {/* Close Button */}
              <button
                onClick={closeLightbox}
                className="w-10 h-10 md:w-12 md:h-12 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-lg flex items-center justify-center transition-all hover:scale-105"
                aria-label="Kapat"
              >
                <svg
                  className="w-5 h-5 md:w-6 md:h-6 text-white"
                  fill="none"
                  stroke="currentColor"
                  viewBox="0 0 24 24"
                >
                  <path
                    strokeLinecap="round"
                    strokeLinejoin="round"
                    strokeWidth={2}
                    d="M6 18L18 6M6 6l12 12"
                  />
                </svg>
              </button>
            </div>
          </div>

          {/* Navigation Buttons - Subtle */}
          <button
            onClick={(e) => {
              e.stopPropagation();
              goToPrevious();
            }}
            className="absolute left-2 md:left-6 z-[102] w-10 h-10 md:w-12 md:h-12 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-lg flex items-center justify-center transition-all hover:scale-105"
            aria-label="Önceki"
          >
            <svg
              className="w-5 h-5 md:w-6 md:h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M15 19l-7-7 7-7"
              />
            </svg>
          </button>

          <button
            onClick={(e) => {
              e.stopPropagation();
              goToNext();
            }}
            className="absolute right-2 md:right-6 z-[102] w-10 h-10 md:w-12 md:h-12 bg-black/50 hover:bg-black/70 backdrop-blur-md rounded-lg flex items-center justify-center transition-all hover:scale-105"
            aria-label="Sonraki"
          >
            <svg
              className="w-5 h-5 md:w-6 md:h-6 text-white"
              fill="none"
              stroke="currentColor"
              viewBox="0 0 24 24"
            >
              <path
                strokeLinecap="round"
                strokeLinejoin="round"
                strokeWidth={2}
                d="M9 5l7 7-7 7"
              />
            </svg>
          </button>

          {/* Image Container - Clean */}
          <div
            className="relative max-w-7xl max-h-[90vh] w-full h-full flex items-center justify-center px-12 md:px-20"
            onClick={(e) => e.stopPropagation()}
          >
            <div className="relative w-full h-full animate-scale-in">
              <Image
                src={photos[selectedPhoto].url}
                alt={photos[selectedPhoto].alt}
                fill
                className="object-contain"
                quality={100}
                priority
              />
            </div>
          </div>

        </div>
      )}

      <style jsx global>{`
        @keyframes fade-in {
          from { opacity: 0; }
          to { opacity: 1; }
        }
        @keyframes fade-in-scale {
          from {
            opacity: 0;
            transform: scale(0.95) translateY(10px);
          }
          to {
            opacity: 1;
            transform: scale(1) translateY(0);
          }
        }
        @keyframes scale-in {
          from {
            opacity: 0;
            transform: scale(0.95);
          }
          to {
            opacity: 1;
            transform: scale(1);
          }
        }
        .animate-fade-in {
          animation: fade-in 0.2s ease-out;
        }
        .animate-fade-in-scale {
          animation: fade-in-scale 0.5s ease-out forwards;
        }
        .animate-scale-in {
          animation: scale-in 0.3s ease-out;
        }
        .scrollbar-hide::-webkit-scrollbar {
          display: none;
        }
        .scrollbar-hide {
          -ms-overflow-style: none;
          scrollbar-width: none;
        }
      `}</style>
    </>
  );
}
