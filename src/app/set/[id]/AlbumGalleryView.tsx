"use client";

import { useState, useEffect, useCallback } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion, AnimatePresence } from "framer-motion";
import {
  ChevronLeft,
  ChevronRight,
  X,
  ArrowLeft,
  Share2,
  Sparkles,
  Maximize2,
  Check,
} from "lucide-react";
import { Album, Photo } from "@/types/album";

interface AlbumGalleryViewProps {
  album: Album;
  photos: Photo[];
}

export default function AlbumGalleryView({ album, photos }: AlbumGalleryViewProps) {
  const [selectedIndex, setSelectedIndex] = useState<number | null>(null);
  const [copied, setCopied] = useState(false);
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);

  const totalPhotos = photos.length;

  const handleNext = useCallback(() => {
    if (selectedIndex !== null && totalPhotos > 0) {
      setSelectedIndex((prev) => (prev! + 1) % totalPhotos);
    }
  }, [selectedIndex, totalPhotos]);

  const handlePrev = useCallback(() => {
    if (selectedIndex !== null && totalPhotos > 0) {
      setSelectedIndex((prev) => (prev! - 1 + totalPhotos) % totalPhotos);
    }
  }, [selectedIndex, totalPhotos]);

  const handleClose = useCallback(() => {
    setSelectedIndex(null);
  }, []);

  // Keyboard navigation shortcuts
  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (selectedIndex === null) return;

      if (e.key === "ArrowRight" || e.key === "ArrowDown") {
        handleNext();
      } else if (e.key === "ArrowLeft" || e.key === "ArrowUp") {
        handlePrev();
      } else if (e.key === "Escape") {
        handleClose();
      }
    };

    window.addEventListener("keydown", handleKeyDown);
    return () => window.removeEventListener("keydown", handleKeyDown);
  }, [selectedIndex, handleNext, handlePrev, handleClose]);

  // Touch handlers for mobile swipe support
  const onTouchStart = (e: React.TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: React.TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const minSwipeDistance = 50;
    if (distance > minSwipeDistance) {
      handleNext();
    } else if (distance < -minSwipeDistance) {
      handlePrev();
    }
  };

  const handleShare = () => {
    if (navigator.clipboard) {
      navigator.clipboard.writeText(window.location.href);
      setCopied(true);
      setTimeout(() => setCopied(false), 2000);
    }
  };

  return (
    <div className="min-h-screen bg-white text-gray-900 selection:bg-[#d4af37] selection:text-white">
      {/* Top Header Bar */}
      <header className="sticky top-0 z-40 bg-white/90 backdrop-blur-xl border-b border-gray-100 px-6 py-4">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <Link
            href="/#portfolio"
            className="inline-flex items-center gap-2 text-xs uppercase tracking-widest text-[#d4af37] hover:text-gray-900 font-semibold transition-colors"
          >
            <ArrowLeft className="w-4 h-4" /> Back to Collections
          </Link>

          <button
            onClick={handleShare}
            className="inline-flex items-center gap-2 text-xs uppercase tracking-wider text-gray-700 hover:text-[#d4af37] bg-[#faf8f5] border border-gray-200 px-3.5 py-1.5 rounded transition-all shadow-xs font-medium"
          >
            {copied ? (
              <>
                <Check className="w-3.5 h-3.5 text-emerald-600" /> Link Copied
              </>
            ) : (
              <>
                <Share2 className="w-3.5 h-3.5" /> Share Set
              </>
            )}
          </button>
        </div>
      </header>

      {/* Album Title & Cover Hero Banner */}
      <section className="relative py-16 md:py-24 px-6 border-b border-gray-100 bg-[#faf8f5] overflow-hidden">
        <div className="max-w-5xl mx-auto text-center relative z-10">
          <span className="inline-flex items-center gap-2 text-[#d4af37] text-xs uppercase font-semibold tracking-[0.25em] mb-4 bg-white border border-gray-200 px-4 py-1.5 rounded-full shadow-xs">
            <Sparkles className="w-3.5 h-3.5" /> {album.eventName || "Wedding Set"}
          </span>

          <h1 className="font-playfair text-4xl sm:text-5xl md:text-6xl text-gray-900 font-bold leading-tight mb-4">
            {album.clientName}
          </h1>

          {album.description && (
            <p className="text-gray-600 text-base md:text-lg max-w-2xl mx-auto font-light leading-relaxed mb-6">
              {album.description}
            </p>
          )}

          <div className="text-xs uppercase tracking-widest text-gray-500 font-medium flex items-center justify-center gap-4">
            <span>{photos.length} High Resolution Photographs</span>
            <span>&bull;</span>
            <span>Client Set</span>
          </div>
        </div>
      </section>

      {/* Main Responsive Masonry Gallery Grid */}
      <main className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16">
        {photos.length === 0 ? (
          <div className="text-center py-24 bg-[#faf8f5] border border-gray-200 rounded-2xl p-8 max-w-lg mx-auto shadow-sm">
            <p className="text-gray-600 text-sm mb-4">
              No photos have been uploaded to this client set yet.
            </p>
            <Link
              href="/admin/albums"
              className="inline-block px-5 py-2.5 bg-[#d4af37] text-white text-xs font-semibold uppercase tracking-wider rounded shadow-sm"
            >
              Upload Photos via Admin Panel
            </Link>
          </div>
        ) : (
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-4 sm:gap-6">
            {photos.map((photo, index) => (
              <motion.div
                key={photo._id}
                initial={{ opacity: 0, y: 20 }}
                animate={{ opacity: 1, y: 0 }}
                transition={{ duration: 0.4, delay: index * 0.05 }}
                className="group relative cursor-pointer overflow-hidden rounded-lg bg-gray-100 border border-gray-200 hover:border-[#d4af37] transition-all duration-300 shadow-sm hover:shadow-xl"
                onClick={() => setSelectedIndex(index)}
              >
                <div className="relative aspect-[4/5] w-full overflow-hidden">
                  <Image
                    src={photo.imageUrl}
                    alt={`${album.clientName} - Photo ${index + 1}`}
                    fill
                    loading="lazy"
                    sizes="(max-width: 768px) 100vw, (max-width: 1024px) 50vw, (max-width: 1280px) 33vw, 25vw"
                    className="object-cover transition-transform duration-700 group-hover:scale-105"
                  />

                  {/* Gradient Overlay */}
                  <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-transparent to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-4">
                    <div className="flex items-center justify-between text-white">
                      <span className="text-xs text-[#d4af37] font-semibold uppercase tracking-wider font-mono">
                        #{index + 1}
                      </span>
                      <span className="p-2 bg-black/60 rounded-full text-white backdrop-blur-sm">
                        <Maximize2 className="w-4 h-4" />
                      </span>
                    </div>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        )}
      </main>

      {/* Fullscreen Interactive Lightbox Modal */}
      <AnimatePresence>
        {selectedIndex !== null && photos[selectedIndex] && (
          <motion.div
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            className="fixed inset-0 z-50 bg-black/95 backdrop-blur-2xl flex flex-col items-center justify-between p-4 md:p-8"
            onClick={handleClose}
            onTouchStart={onTouchStart}
            onTouchMove={onTouchMove}
            onTouchEnd={onTouchEnd}
          >
            {/* Lightbox Top Control Bar */}
            <div
              className="w-full max-w-7xl flex items-center justify-between z-10 text-white"
              onClick={(e) => e.stopPropagation()}
            >
              <div className="flex flex-col">
                <span className="font-playfair text-lg text-white font-semibold">
                  {album.clientName}
                </span>
                <span className="text-xs text-[#d4af37] font-mono tracking-wider">
                  Photo {selectedIndex + 1} of {totalPhotos}
                </span>
              </div>

              <button
                onClick={handleClose}
                className="p-3 text-white/80 hover:text-[#d4af37] bg-white/10 rounded-full transition-colors"
                aria-label="Close Lightbox"
              >
                <X className="w-6 h-6" />
              </button>
            </div>

            {/* Main Lightbox Image View */}
            <div
              className="relative w-full max-w-6xl flex-1 flex items-center justify-center my-4 overflow-hidden"
              onClick={(e) => e.stopPropagation()}
            >
              {/* Previous Button */}
              {totalPhotos > 1 && (
                <button
                  onClick={handlePrev}
                  className="absolute left-2 md:left-4 z-20 p-3 bg-black/70 hover:bg-[#d4af37] text-white hover:text-black border border-white/20 rounded-full transition-all duration-300 shadow-xl"
                  aria-label="Previous Photo"
                >
                  <ChevronLeft className="w-6 h-6" />
                </button>
              )}

              {/* Image Display */}
              <motion.div
                key={selectedIndex}
                initial={{ opacity: 0, scale: 0.95 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.95 }}
                transition={{ duration: 0.2 }}
                className="relative w-full h-full max-h-[80vh] flex items-center justify-center"
              >
                <Image
                  src={photos[selectedIndex].imageUrl}
                  alt={`${album.clientName} photo ${selectedIndex + 1}`}
                  fill
                  priority
                  className="object-contain"
                  sizes="100vw"
                />
              </motion.div>

              {/* Next Button */}
              {totalPhotos > 1 && (
                <button
                  onClick={handleNext}
                  className="absolute right-2 md:right-4 z-20 p-3 bg-black/70 hover:bg-[#d4af37] text-white hover:text-black border border-white/20 rounded-full transition-all duration-300 shadow-xl"
                  aria-label="Next Photo"
                >
                  <ChevronRight className="w-6 h-6" />
                </button>
              )}
            </div>

            {/* Lightbox Footer & Keyboard Hint */}
            <div
              className="w-full max-w-7xl text-center text-xs text-white/50 uppercase tracking-widest hidden md:block"
              onClick={(e) => e.stopPropagation()}
            >
              Use Left / Right arrow keys to navigate &bull; Press ESC to close &bull; Swipe on mobile
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </div>
  );
}
