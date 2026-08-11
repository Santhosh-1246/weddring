/**
 * collectionsServer.ts — Server-side collection store.
 *
 * Strategy:
 * - Primary persistence: MongoDB Atlas (works on Vercel and locally).
 * - In-memory cache: Populated from INITIAL_COLLECTIONS at startup.
 *   Used as fallback when MongoDB is unavailable.
 *
 * NOTE: File-system writes (collectionsStore.json) are intentionally
 * removed because Vercel's filesystem is read-only at runtime.
 * Edits made through the UI are persisted to MongoDB via API routes.
 */

import { CollectionItem } from "@/types/collection";
import { INITIAL_COLLECTIONS } from "./collectionsData";

// In-memory cache — starts from INITIAL_COLLECTIONS.
// On Vercel serverless, this resets per cold start, but MongoDB keeps changes permanent.
let memoryStore: CollectionItem[] = [...INITIAL_COLLECTIONS];

export function getDiskCollections(): CollectionItem[] {
  return memoryStore;
}

export function addDiskCollection(newCol: CollectionItem): CollectionItem {
  memoryStore.unshift(newCol);
  return newCol;
}

export function updateDiskCollection(
  slug: string,
  updatedData: Partial<CollectionItem>
): CollectionItem | null {
  const normSlug = slug.toLowerCase();
  const index = memoryStore.findIndex(
    (c) => c.slug === normSlug || c.id === normSlug
  );

  if (index !== -1) {
    memoryStore[index] = {
      ...memoryStore[index],
      ...updatedData,
    };
    return memoryStore[index];
  }
  return null;
}

export function deleteDiskCollection(slug: string): boolean {
  const normSlug = slug.toLowerCase();
  const initialLength = memoryStore.length;
  memoryStore = memoryStore.filter(
    (c) => c.slug !== normSlug && c.id !== normSlug
  );
  return memoryStore.length < initialLength;
}
