import { Metadata } from "next";
import Link from "next/link";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import GalleryViewClient from "./GalleryViewClient";
import { INITIAL_COLLECTIONS } from "@/lib/collectionsData";
import { CollectionItem } from "@/types/collection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getCollectionData(slug: string): Promise<CollectionItem | null> {
  const normalizedSlug = slug.toLowerCase();
  
  const fallbackItem = INITIAL_COLLECTIONS.find(
    (c) => c.slug === normalizedSlug || c.id === normalizedSlug
  );

  try {
    const res = await fetch(
      `${process.env.NEXT_PUBLIC_SITE_URL || "http://localhost:3000"}/api/collections/${normalizedSlug}`,
      { cache: "no-store" }
    );
    if (res.ok) {
      const data = await res.json();
      if (data.success && data.collection) {
        return data.collection;
      }
    }
  } catch (err) {
    console.warn("API fetch fallback used on gallery server page:", err);
  }

  return fallbackItem || null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionData(slug);

  if (!collection) {
    return {
      title: "Gallery Not Found | WEDDRING PHOTOGRAPHY",
    };
  }

  return {
    title: `${collection.coupleName} Complete Gallery | WEDDRING PHOTOGRAPHY`,
    description: `Complete photo gallery for ${collection.coupleName}. View all wedding ceremony, candid, and reception photographs.`,
    openGraph: {
      title: `${collection.coupleName} Gallery`,
      description: `Complete wedding photo gallery of ${collection.coupleName}.`,
      images: [collection.coverImage],
    },
  };
}

export default async function GalleryPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = await getCollectionData(slug);

  if (!collection) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] text-[#222222] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-playfair text-3xl mb-4">Gallery Not Found</h1>
        <p className="text-neutral-600 mb-8">The requested photo gallery could not be loaded.</p>
        <Link
          href="/weddings"
          className="inline-flex items-center gap-2 px-6 py-3 border border-[#222222] text-xs uppercase tracking-widest hover:bg-[#222222] hover:text-[#F7F4EE] transition-all"
        >
          <ArrowLeft size={16} /> Back to Weddings
        </Link>
      </div>
    );
  }

  return <GalleryViewClient collection={collection} />;
}
