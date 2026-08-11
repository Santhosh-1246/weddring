export interface Album {
  _id: string;
  clientName: string;
  eventName: string;
  coverImage: string;
  description: string;
  createdAt: string | Date;
}

export interface Photo {
  _id: string;
  albumId: string;
  imageUrl: string;
  sortOrder: number;
  createdAt: string | Date;
}

export interface AlbumWithPhotos extends Album {
  photos: Photo[];
}
