"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import { motion } from "framer-motion";
import { ArrowUpRight, Sparkles, ArrowRight, Plus } from "lucide-react";
import { CollectionItem } from "@/types/collection";
import { INITIAL_COLLECTIONS } from "@/lib/collectionsData";
import { getSafeImageUrl } from "@/lib/imageUtils";
import CreateCollectionModal from "@/components/CreateCollectionModal";

export default function Portfolio() {
  const [collections, setCollections] = useState<CollectionItem[]>(INITIAL_COLLECTIONS);
  const [loading, setLoading] = useState(false);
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
        console.warn("Using default wedding collections dataset:", err);
      } finally {
        setLoading(false);
      }
    }
    fetchCollections();
  }, []);

  const handleCreated = (newCol: CollectionItem) => {
    setCollections((prev) => [newCol, ...prev]);
  };

  // Display top 6 featured collections on home page section
  const featuredCollections = collections.slice(0, 6);

  return (
    <section id="portfolio" className="py-20 md:py-28 bg-[#faf8f5] text-gray-900 overflow-hidden">
      <div className="container mx-auto px-4 sm:px-6 md:px-12 max-w-7xl">
        <div className="flex flex-col md:flex-row justify-between items-start md:items-end mb-12 md:mb-16 gap-6">
          <div>
            <span className="text-[#d4af37] tracking-[0.25em] text-xs uppercase font-semibold flex items-center gap-2 mb-2">
              <Sparkles className="w-4 h-4" /> Client Collections
            </span>
            <h2 className="font-playfair text-3xl sm:text-4xl md:text-5xl text-gray-900 font-semibold tracking-tight">
              Weddings
            </h2>
            <p className="text-gray-600 text-xs sm:text-sm mt-3 max-w-xl font-light leading-relaxed">
              Explore our curated archive of intimate emotions, grandeur, and timeless wedding stories.
            </p>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <Link
              href="/weddings"
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-widest text-gray-900 border border-gray-900 hover:bg-gray-900 hover:text-white transition-all duration-300 font-medium rounded-xs shadow-xs"
            >
              <span>Explore All Weddings</span>
              <ArrowRight className="w-3.5 h-3.5" />
            </Link>

            {/* Add New Gallery Button right near Explore All Weddings */}
            <button
              onClick={() => setIsCreateModalOpen(true)}
              className="inline-flex items-center gap-2 px-5 py-2.5 text-xs uppercase tracking-widest text-white bg-[#d4af37] border border-[#d4af37] hover:bg-[#b89528] transition-all duration-300 font-semibold rounded-xs shadow-xs cursor-pointer"
            >
              <Plus className="w-3.5 h-3.5" />
              <span>Add New Gallery</span>
            </button>
          </div>
        </div>

        {loading ? (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8">
            {[1, 2, 3, 4, 5, 6].map((n) => (
              <div
                key={n}
                className="animate-pulse bg-gray-200/60 rounded-xs aspect-[16/10] flex flex-col justify-end p-6"
              />
            ))}
          </div>
        ) : (
          <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-8 md:gap-10">
            {featuredCollections.map((item, index) => (
              <motion.div
                key={item.id || item.slug || index}
                initial={{ opacity: 0, y: 25 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true, margin: "-40px" }}
                transition={{ duration: 0.5, delay: index * 0.08 }}
              >
                <Link
                  href={`/weddings/${item.slug || item.id}`}
                  className="group relative block overflow-hidden rounded-xs bg-white border border-gray-200/80 hover:border-[#d4af37] transition-all duration-500 shadow-sm hover:shadow-xl"
                >
                  <div className="aspect-[16/10] relative overflow-hidden bg-[#EAE6DF]">
                    <Image
                      src={getSafeImageUrl(item.coverImage)}
                      alt={item.coupleName}
                      fill
                      sizes="(max-width: 640px) 100vw, (max-width: 1024px) 50vw, 33vw"
                      className="object-cover transition-transform duration-700 ease-out group-hover:scale-105"
                    />
                    <div className="absolute inset-0 bg-gradient-to-t from-black/80 via-black/25 to-transparent opacity-80 group-hover:opacity-90 transition-opacity duration-300" />

                    <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md p-2 rounded-full border border-gray-200 text-[#d4af37] transform translate-y-2 opacity-0 group-hover:translate-y-0 group-hover:opacity-100 transition-all duration-300 shadow-md">
                      <ArrowUpRight className="w-4 h-4" />
                    </div>

                    <div className="absolute bottom-0 inset-x-0 p-5 sm:p-6 flex flex-col justify-end text-white">
                      <span className="text-[#d4af37] text-[11px] font-semibold uppercase tracking-widest mb-1 drop-shadow-xs">
                        {item.year || "2024"} &bull; {item.category}
                      </span>
                      <h3 className="font-playfair text-xl sm:text-2xl font-semibold group-hover:text-[#d4af37] transition-colors drop-shadow-md">
                        {item.coupleName}
                      </h3>
                      <div className="mt-3 pt-3 border-t border-white/20 flex items-center justify-between text-xs text-[#d4af37] font-medium uppercase tracking-wider">
                        <span>View Wedding Story</span>
                        <span>&rarr;</span>
                      </div>
                    </div>
                  </div>
                </Link>
              </motion.div>
            ))}
          </div>
        )}

        <div className="mt-12 text-center">
          <Link
            href="/weddings"
            className="inline-flex items-center gap-2 px-8 py-3.5 border border-gray-900 text-gray-900 font-playfair text-base tracking-widest hover:bg-gray-900 hover:text-white transition-all duration-300 shadow-sm"
          >
            <span>VIEW ALL WEDDINGS</span>
            <ArrowRight className="w-4 h-4" />
          </Link>
        </div>

        {/* Create New Gallery Modal */}
        <CreateCollectionModal
          isOpen={isCreateModalOpen}
          onClose={() => setIsCreateModalOpen(false)}
          onCreated={handleCreated}
        />
      </div>
    </section>
  );
}
