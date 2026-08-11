"use client";

import { useEffect, useState } from "react";
import Link from "next/link";
import Image from "next/image";
import { motion } from "framer-motion";
import { Plus } from "lucide-react";
import { CollectionItem } from "@/types/collection";
import { INITIAL_COLLECTIONS } from "@/lib/collectionsData";
import { getSafeImageUrl } from "@/lib/imageUtils";
import CreateCollectionModal from "@/components/CreateCollectionModal";

export default function ClientCollectionGrid() {
  const [collections, setCollections] = useState<CollectionItem[]>(INITIAL_COLLECTIONS);
  const [isLoading, setIsLoading] = useState(false);
  const [isCreateModalOpen, setIsCreateModalOpen] = useState(false);

  useEffect(() => {
    async function fetchCollections() {
      try {
        const res = await fetch("/api/collections");
        const data = await res.json();
        if (data.success && Array.isArray(data.collections) && data.collections.length > 0) {
          setCollections(data.collections);
        }
      } catch (err) {
        console.warn("Using local collection dataset:", err);
      } finally {
        setIsLoading(false);
      }
    }
    fetchCollections();
  }, []);

  const handleCreated = (newCol: CollectionItem) => {
    setCollections((prev) => [newCol, ...prev]);
  };

  return (
    <div className="w-full">
      {/* Top Actions Row: Add New Gallery */}
      <div className="flex justify-end mb-8 md:mb-12">
        <button
          onClick={() => setIsCreateModalOpen(true)}
          className="inline-flex items-center gap-2 px-5 py-2.5 bg-[#d4af37] text-white hover:bg-[#b89528] transition-all duration-300 text-xs font-semibold uppercase tracking-wider rounded-xs shadow-sm cursor-pointer"
        >
          <Plus size={16} />
          <span>Add New Gallery</span>
        </button>
      </div>

      {/* Main Grid */}
      <div className="grid grid-cols-2 gap-4 sm:gap-6 md:gap-16">
        {collections.map((item, index) => (
          <motion.div
            key={item.id || item.slug || index}
            initial={{ opacity: 0, y: 25 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true, margin: "-50px" }}
            transition={{ duration: 0.5, delay: index * 0.08 }}
          >
            <Link
              href={`/weddings/${item.slug || item.id}`}
              className="group block overflow-hidden focus:outline-none"
            >
              {/* Card Cover Image */}
              <div className="relative w-full aspect-[3/4] sm:aspect-[4/3] md:aspect-[16/9] bg-[#EAE6DF] overflow-hidden rounded-xs">
                <Image
                  src={getSafeImageUrl(item.coverImage)}
                  alt={`${item.coupleName} cover photograph`}
                  fill
                  priority={index < 4}
                  sizes="(max-width: 768px) 100vw, 50vw"
                  className="object-cover object-center transition-transform duration-700 ease-out group-hover:scale-[1.03]"
                />
                <div className="absolute inset-0 bg-black/0 group-hover:bg-black/10 transition-colors duration-500" />
              </div>

              {/* Card Content Metadata */}
              <div className="pt-2 sm:pt-4 md:pt-5 pb-2 text-center md:text-left flex flex-col items-center md:items-start">
                <span className="text-[9px] sm:text-[11px] uppercase tracking-[0.15em] sm:tracking-[0.25em] text-[#888888] font-medium block mb-0.5 sm:mb-1">
                  {item.year || "2024"}
                </span>

                <h2 className="font-playfair text-sm sm:text-xl md:text-3xl text-[#111111] tracking-wide group-hover:opacity-75 transition-opacity leading-tight">
                  {item.coupleName}
                </h2>

                <p className="text-[9px] sm:text-xs uppercase tracking-[0.1em] sm:tracking-[0.15em] text-[#777777] font-light mt-0.5 sm:mt-1">
                  {item.category}
                </p>
              </div>
            </Link>
          </motion.div>
        ))}
      </div>

      {/* Create New Gallery Modal */}
      <CreateCollectionModal
        isOpen={isCreateModalOpen}
        onClose={() => setIsCreateModalOpen(false)}
        onCreated={handleCreated}
      />
    </div>
  );
}
