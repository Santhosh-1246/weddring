export interface CollectionItem {
  _id?: string;
  id: string; // slug e.g. "anush-aswini"
  slug: string;
  coupleName: string;
  year: string;
  category: string;
  coverImage: string;
  featuredImages: string[];
  galleryImages: string[];
  description?: string;
  order?: number;
  createdAt?: string | Date;
}
