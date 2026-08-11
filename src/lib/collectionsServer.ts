import fs from "fs";
import path from "path";
import { CollectionItem } from "@/types/collection";
import { INITIAL_COLLECTIONS } from "./collectionsData";

const DISK_FILE_PATH = path.join(process.cwd(), "src", "lib", "collectionsStore.json");

function loadCollectionsFromDisk(): CollectionItem[] {
  try {
    if (fs.existsSync(DISK_FILE_PATH)) {
      const raw = fs.readFileSync(DISK_FILE_PATH, "utf-8");
      const parsed = JSON.parse(raw);
      if (Array.isArray(parsed) && parsed.length > 0) {
        return parsed;
      }
    }
  } catch (err) {
    console.warn("Could not read disk store file, using INITIAL_COLLECTIONS fallback:", err);
  }
  return INITIAL_COLLECTIONS;
}

function saveCollectionsToDisk(data: CollectionItem[]) {
  try {
    const dir = path.dirname(DISK_FILE_PATH);
    if (!fs.existsSync(dir)) {
      fs.mkdirSync(dir, { recursive: true });
    }
    fs.writeFileSync(DISK_FILE_PATH, JSON.stringify(data, null, 2), "utf-8");
  } catch (err) {
    console.error("Could not write collections to disk store:", err);
  }
}

// Global in-memory dataset synchronized with disk file
let collectionsStore: CollectionItem[] = loadCollectionsFromDisk();

export function getDiskCollections(): CollectionItem[] {
  collectionsStore = loadCollectionsFromDisk();
  return collectionsStore;
}

export function addDiskCollection(newCol: CollectionItem): CollectionItem {
  collectionsStore.unshift(newCol);
  saveCollectionsToDisk(collectionsStore);
  return newCol;
}

export function updateDiskCollection(slug: string, updatedData: Partial<CollectionItem>): CollectionItem | null {
  const normSlug = slug.toLowerCase();
  const index = collectionsStore.findIndex(
    (c) => c.slug === normSlug || c.id === normSlug
  );

  if (index !== -1) {
    collectionsStore[index] = {
      ...collectionsStore[index],
      ...updatedData,
    };
    saveCollectionsToDisk(collectionsStore);
    return collectionsStore[index];
  }
  return null;
}

export function deleteDiskCollection(slug: string): boolean {
  const normSlug = slug.toLowerCase();
  const initialLength = collectionsStore.length;
  collectionsStore = collectionsStore.filter(
    (c) => c.slug !== normSlug && c.id !== normSlug
  );
  if (collectionsStore.length < initialLength) {
    saveCollectionsToDisk(collectionsStore);
    return true;
  }
  return false;
}
