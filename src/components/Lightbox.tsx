"use client";

import { useEffect, useState, useRef, TouchEvent } from "react";
import Image from "next/image";
import { X, ChevronLeft, ChevronRight } from "lucide-react";
import { motion, AnimatePresence } from "framer-motion";
import { getSafeImageUrl } from "@/lib/imageUtils";

interface LightboxProps {
  images: string[];
  currentIndex: number;
  isOpen: boolean;
  onClose: () => void;
  onNavigate: (newIndex: number) => void;
}

export default function Lightbox({
  images,
  currentIndex,
  isOpen,
  onClose,
  onNavigate,
}: LightboxProps) {
  const [touchStart, setTouchStart] = useState<number | null>(null);
  const [touchEnd, setTouchEnd] = useState<number | null>(null);
  const modalRef = useRef<HTMLDivElement>(null);

  // Minimum swipe distance in px
  const minSwipeDistance = 50;

  useEffect(() => {
    const handleKeyDown = (e: KeyboardEvent) => {
      if (!isOpen) return;
      if (e.key === "Escape") {
        onClose();
      } else if (e.key === "ArrowLeft") {
        handlePrev();
      } else if (e.key === "ArrowRight") {
        handleNext();
      }
    };

    if (isOpen) {
      document.body.style.overflow = "hidden";
      window.addEventListener("keydown", handleKeyDown);
    }

    return () => {
      document.body.style.overflow = "auto";
      window.removeEventListener("keydown", handleKeyDown);
    };
  }, [isOpen, currentIndex, images.length]);

  if (!isOpen || images.length === 0) return null;

  const currentImage = images[currentIndex] || images[0];

  const handlePrev = () => {
    const prevIndex = (currentIndex - 1 + images.length) % images.length;
    onNavigate(prevIndex);
  };

  const handleNext = () => {
    const nextIndex = (currentIndex + 1) % images.length;
    onNavigate(nextIndex);
  };

  const onTouchStart = (e: TouchEvent) => {
    setTouchEnd(null);
    setTouchStart(e.targetTouches[0].clientX);
  };

  const onTouchMove = (e: TouchEvent) => {
    setTouchEnd(e.targetTouches[0].clientX);
  };

  const onTouchEnd = () => {
    if (!touchStart || !touchEnd) return;
    const distance = touchStart - touchEnd;
    const isLeftSwipe = distance > minSwipeDistance;
    const isRightSwipe = distance < -minSwipeDistance;

    if (isLeftSwipe) {
      handleNext();
    } else if (isRightSwipe) {
      handlePrev();
    }
  };

  return (
    <AnimatePresence>
      <motion.div
        initial={{ opacity: 0 }}
        animate={{ opacity: 1 }}
        exit={{ opacity: 0 }}
        transition={{ duration: 0.25 }}
        className="fixed inset-0 z-[100] bg-[#0B0B0B]/95 backdrop-blur-md flex flex-col justify-between items-center select-none"
        onClick={(e) => {
          if (e.target === modalRef.current) {
            onClose();
          }
        }}
        ref={modalRef}
      >
        {/* Top Header Bar */}
        <div className="w-full px-6 py-4 flex items-center justify-between z-10">
          <div className="text-xs uppercase tracking-[0.25em] text-neutral-400 font-medium">
            {currentIndex + 1} / {images.length}
          </div>
          <button
            onClick={onClose}
            aria-label="Close Lightbox"
            className="p-2 text-neutral-300 hover:text-white hover:bg-neutral-800/60 rounded-full transition-all duration-200 cursor-pointer focus:outline-none"
          >
            <X size={24} />
          </button>
        </div>

        {/* Main Image Container */}
        <div
          className="relative flex-1 w-full max-w-6xl px-4 md:px-12 py-2 flex items-center justify-center cursor-default"
          onTouchStart={onTouchStart}
          onTouchMove={onTouchMove}
          onTouchEnd={onTouchEnd}
        >
          {/* Previous Button (Desktop & Tablet) */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handlePrev();
              }}
              aria-label="Previous Image"
              className="absolute left-2 md:left-6 z-20 p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 backdrop-blur-xs rounded-full transition-all duration-200 focus:outline-none cursor-pointer"
            >
              <ChevronLeft size={28} />
            </button>
          )}

          {/* Active Image */}
          <div className="relative w-full h-full max-h-[82vh] flex items-center justify-center">
            <motion.div
              key={currentIndex}
              initial={{ opacity: 0, scale: 0.98 }}
              animate={{ opacity: 1, scale: 1 }}
              exit={{ opacity: 0, scale: 0.98 }}
              transition={{ duration: 0.2 }}
              className="relative w-full h-full flex items-center justify-center"
            >
              <Image
                src={getSafeImageUrl(currentImage)}
                alt={`Gallery image ${currentIndex + 1}`}
                fill
                priority
                sizes="(max-width: 1280px) 100vw, 1280px"
                className="object-contain max-h-[82vh] rounded-xs shadow-2xl"
              />
            </motion.div>
          </div>

          {/* Next Button (Desktop & Tablet) */}
          {images.length > 1 && (
            <button
              onClick={(e) => {
                e.stopPropagation();
                handleNext();
              }}
              aria-label="Next Image"
              className="absolute right-2 md:right-6 z-20 p-3 text-white/70 hover:text-white bg-black/40 hover:bg-black/70 backdrop-blur-xs rounded-full transition-all duration-200 focus:outline-none cursor-pointer"
            >
              <ChevronRight size={28} />
            </button>
          )}
        </div>

        {/* Bottom Helper Bar */}
        <div className="w-full px-6 py-4 flex justify-center items-center text-[11px] uppercase tracking-[0.2em] text-neutral-500 font-light">
          <span>Use Arrow keys or Swipe to navigate &bull; Press ESC to close</span>
        </div>
      </motion.div>
    </AnimatePresence>
  );
}
