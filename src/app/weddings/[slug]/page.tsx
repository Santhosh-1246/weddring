import { Metadata } from "next";
import Link from "next/link";
import Image from "next/image";
import { notFound } from "next/navigation";
import { ArrowLeft } from "lucide-react";
import EventStoryClient from "./EventStoryClient";
import { INITIAL_COLLECTIONS } from "@/lib/collectionsData";
import { CollectionItem } from "@/types/collection";

interface PageProps {
  params: Promise<{ slug: string }>;
}

async function getCollectionData(slug: string): Promise<CollectionItem | null> {
  const normalizedSlug = slug.toLowerCase();
  
  // Static lookup fallback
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
    console.warn("API route fetch error on server component, using fallback:", err);
  }

  return fallbackItem || null;
}

export async function generateMetadata({ params }: PageProps): Promise<Metadata> {
  const { slug } = await params;
  const collection = await getCollectionData(slug);

  if (!collection) {
    return {
      title: "Collection Not Found | WEDDRING PHOTOGRAPHY",
    };
  }

  return {
    title: `${collection.coupleName} | Wedding Photography`,
    description: `A curated collection of wedding photographs from ${collection.coupleName}. ${collection.description || ""}`,
    openGraph: {
      title: `${collection.coupleName} | WEDDRING PHOTOGRAPHY`,
      description: `Curated wedding photographs from ${collection.coupleName}.`,
      images: [collection.coverImage],
    },
  };
}

export default async function EventPage({ params }: PageProps) {
  const { slug } = await params;
  const collection = await getCollectionData(slug);

  if (!collection) {
    return (
      <div className="min-h-screen bg-[#F7F4EE] text-[#222222] flex flex-col items-center justify-center p-6 text-center">
        <h1 className="font-playfair text-3xl mb-4">Collection Not Found</h1>
        <p className="text-neutral-600 mb-8">The requested wedding story could not be located.</p>
        <Link
          href="/weddings"
          className="inline-flex items-center gap-2 px-6 py-3 border border-[#222222] text-xs uppercase tracking-widest hover:bg-[#222222] hover:text-[#F7F4EE] transition-all"
        >
          <ArrowLeft size={16} /> Back to Weddings
        </Link>
      </div>
    );
  }

  return <EventStoryClient collection={collection} />;
}
