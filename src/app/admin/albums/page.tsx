"use client";

import { useEffect, useState } from "react";
import Image from "next/image";
import Link from "next/link";
import {
  Plus,
  Trash2,
  Edit3,
  ExternalLink,
  ArrowUp,
  ArrowDown,
  Upload,
  RefreshCw,
  FolderPlus,
  Home,
  CheckCircle,
  AlertCircle,
  Image as ImageIcon,
  Sparkles,
  X,
} from "lucide-react";
import { Album, Photo } from "@/types/album";

// Canvas image compression helper for high-res camera photos
const compressImage = (file: File, maxWidth = 1920, quality = 0.85): Promise<string> => {
  return new Promise((resolve, reject) => {
    // If small file (< 300KB), read directly
    if (file.size < 300 * 1024) {
      const reader = new FileReader();
      reader.onload = () => resolve(reader.result ? reader.result.toString() : "");
      reader.onerror = (err) => reject(err);
      reader.readAsDataURL(file);
      return;
    }

    const reader = new FileReader();
    reader.readAsDataURL(file);
    reader.onload = (event) => {
      const img = new window.Image();
      img.src = event.target?.result as string;
      img.onload = () => {
        const canvas = document.createElement("canvas");
        let width = img.width;
        let height = img.height;

        if (width > maxWidth) {
          height = Math.round((height * maxWidth) / width);
          width = maxWidth;
        }

        canvas.width = width;
        canvas.height = height;
        const ctx = canvas.getContext("2d");
        ctx?.drawImage(img, 0, 0, width, height);

        const dataUrl = canvas.toDataURL("image/jpeg", quality);
        resolve(dataUrl);
      };
      img.onerror = (err) => reject(err);
    };
    reader.onerror = (err) => reject(err);
  });
};

export default function AdminAlbumsPage() {
  const [albums, setAlbums] = useState<Album[]>([]);
  const [loading, setLoading] = useState(true);
  const [activeTab, setActiveTab] = useState<"list" | "create" | "edit">("list");
  const [selectedAlbum, setSelectedAlbum] = useState<Album | null>(null);
  const [photos, setPhotos] = useState<Photo[]>([]);
  const [loadingPhotos, setLoadingPhotos] = useState(false);

  // Form states
  const [clientName, setClientName] = useState("");
  const [eventName, setEventName] = useState("");
  const [description, setDescription] = useState("");
  const [coverImageBase64, setCoverImageBase64] = useState<string>("");
  const [galleryPhotosBase64, setGalleryPhotosBase64] = useState<string[]>([]);
  const [submitting, setSubmitting] = useState(false);
  const [uploadProgress, setUploadProgress] = useState("");
  const [statusMessage, setStatusMessage] = useState<{ type: "success" | "error"; text: string } | null>(null);

  // Fetch all albums from MongoDB
  const fetchAlbums = async () => {
    try {
      setLoading(true);
      const res = await fetch("/api/albums");
      const data = await res.json();
      if (data.success) {
        setAlbums(data.albums || []);
      } else {
        showStatus("error", data.error || "Failed to fetch albums");
      }
    } catch {
      showStatus("error", "Error connecting to server");
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAlbums();
  }, []);

  const showStatus = (type: "success" | "error", text: string) => {
    setStatusMessage({ type, text });
    setTimeout(() => setStatusMessage(null), 6000);
  };

  // Seed sample database
  const handleSeedDatabase = async () => {
    try {
      setSubmitting(true);
      setUploadProgress("Seeding default albums...");
      const res = await fetch("/api/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ action: "seed", clear: false }),
      });
      const data = await res.json();
      if (data.success) {
        showStatus("success", "Sample albums seeded to MongoDB Atlas!");
        await fetchAlbums();
      } else {
        showStatus("error", data.error || "Failed to seed database");
      }
    } catch {
      showStatus("error", "Error requesting seed data");
    } finally {
      setSubmitting(false);
      setUploadProgress("");
    }
  };

  // Handle Cover Image file selection with compression
  const handleCoverSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    try {
      setUploadProgress("Compressing cover photo...");
      const compressed = await compressImage(file);
      setCoverImageBase64(compressed);
    } catch (err) {
      console.error("Cover compression error:", err);
      showStatus("error", "Failed to process cover photo");
    } finally {
      setUploadProgress("");
    }
  };

  // Handle Gallery Photos file selection with compression
  const handleGalleryPhotosSelect = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList = Array.from(files);
    try {
      setUploadProgress(`Processing ${fileList.length} gallery image(s)...`);
      const compressedPromises = fileList.map((file) => compressImage(file));
      const compressedImages = await Promise.all(compressedPromises);
      setGalleryPhotosBase64((prev) => [...prev, ...compressedImages]);
    } catch (err) {
      console.error("Gallery compression error:", err);
      showStatus("error", "Failed to process selected gallery photos");
    } finally {
      setUploadProgress("");
    }
  };

  // Helper to upload single base64 image via /api/upload
  const uploadSingleImage = async (base64Img: string, folder = "photography/albums"): Promise<string> => {
    if (!base64Img || !base64Img.startsWith("data:")) {
      return base64Img || "/images/hero3.jpg";
    }

    const res = await fetch("/api/upload", {
      method: "POST",
      headers: { "Content-Type": "application/json" },
      body: JSON.stringify({ image: base64Img, folder }),
    });

    const data = await res.json();
    if (!data.success || !data.imageUrl) {
      throw new Error(data.error || "Image upload failed");
    }
    return data.imageUrl;
  };

  // Create Album
  const handleCreateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!clientName || !eventName) {
      showStatus("error", "Client Name and Event Name are required");
      return;
    }

    try {
      setSubmitting(true);

      // 1. Upload Cover Image to Cloudinary first
      let uploadedCoverUrl = coverImageBase64 || "/images/hero3.jpg";
      if (coverImageBase64 && coverImageBase64.startsWith("data:")) {
        setUploadProgress("Uploading cover image to Cloudinary...");
        uploadedCoverUrl = await uploadSingleImage(coverImageBase64, "photography/covers");
      }

      // 2. Upload Gallery Photos sequentially to Cloudinary
      const uploadedGalleryUrls: string[] = [];
      if (galleryPhotosBase64.length > 0) {
        for (let i = 0; i < galleryPhotosBase64.length; i++) {
          setUploadProgress(`Uploading photo ${i + 1} of ${galleryPhotosBase64.length} to Cloudinary...`);
          const photoUrl = await uploadSingleImage(galleryPhotosBase64[i], "photography/gallery");
          uploadedGalleryUrls.push(photoUrl);
        }
      }

      // 3. Post lightweight album document to /api/albums
      setUploadProgress("Saving album to MongoDB Atlas...");
      const res = await fetch("/api/albums", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          eventName,
          description,
          coverImage: uploadedCoverUrl,
          photos: uploadedGalleryUrls,
        }),
      });

      const data = await res.json();
      if (data.success) {
        showStatus("success", `Album created! MongoDB ObjectId: ${data.albumId}`);
        resetForm();
        setActiveTab("list");
        await fetchAlbums();
      } else {
        showStatus("error", data.error || "Failed to create album");
      }
    } catch (err: any) {
      console.error("Create album error:", err);
      showStatus("error", err.message || "Failed to create album. Please try again.");
    } finally {
      setSubmitting(false);
      setUploadProgress("");
    }
  };

  // Select album to Edit & view Photos
  const handleSelectAlbumForEdit = async (album: Album) => {
    setSelectedAlbum(album);
    setClientName(album.clientName);
    setEventName(album.eventName);
    setDescription(album.description || "");
    setCoverImageBase64(album.coverImage);
    setActiveTab("edit");

    // Fetch photos for this album
    try {
      setLoadingPhotos(true);
      const res = await fetch(`/api/albums/${album._id}`);
      const data = await res.json();
      if (data.success) {
        setPhotos(data.photos || []);
      }
    } catch {
      showStatus("error", "Failed to load album photos");
    } finally {
      setLoadingPhotos(false);
    }
  };

  // Update Album Details
  const handleUpdateAlbum = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!selectedAlbum) return;

    try {
      setSubmitting(true);
      let uploadedCoverUrl = coverImageBase64;
      if (coverImageBase64 && coverImageBase64.startsWith("data:")) {
        setUploadProgress("Uploading new cover image...");
        uploadedCoverUrl = await uploadSingleImage(coverImageBase64, "photography/covers");
      }

      setUploadProgress("Updating album details...");
      const res = await fetch(`/api/albums/${selectedAlbum._id}`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          clientName,
          eventName,
          description,
          coverImage: uploadedCoverUrl,
        }),
      });

      const data = await res.json();
      if (data.success) {
        showStatus("success", "Album details updated!");
        await fetchAlbums();
      } else {
        showStatus("error", data.error || "Failed to update album");
      }
    } catch (err: any) {
      showStatus("error", err.message || "Error updating album");
    } finally {
      setSubmitting(false);
      setUploadProgress("");
    }
  };

  // Delete Album
  const handleDeleteAlbum = async (id: string, name: string) => {
    if (!confirm(`Are you sure you want to delete the album "${name}" and all its photos?`)) {
      return;
    }

    try {
      setSubmitting(true);
      const res = await fetch(`/api/albums/${id}`, { method: "DELETE" });
      const data = await res.json();
      if (data.success) {
        showStatus("success", `Album "${name}" deleted`);
        if (selectedAlbum?._id === id) {
          setSelectedAlbum(null);
          setActiveTab("list");
        }
        await fetchAlbums();
      } else {
        showStatus("error", data.error || "Failed to delete album");
      }
    } catch {
      showStatus("error", "Error deleting album");
    } finally {
      setSubmitting(false);
    }
  };

  // Add Photos to existing Album
  const handleAddPhotosToSelectedAlbum = async (e: React.ChangeEvent<HTMLInputElement>) => {
    if (!selectedAlbum) return;
    const files = e.target.files;
    if (!files || files.length === 0) return;

    const fileList = Array.from(files);
    try {
      setLoadingPhotos(true);

      const uploadedPhotoUrls: string[] = [];
      for (let i = 0; i < fileList.length; i++) {
        setUploadProgress(`Uploading photo ${i + 1} of ${fileList.length}...`);
        const compressed = await compressImage(fileList[i]);
        const photoUrl = await uploadSingleImage(compressed, `photography/albums/${selectedAlbum._id}`);
        uploadedPhotoUrls.push(photoUrl);
      }

      setUploadProgress("Adding photos to set...");
      const res = await fetch(`/api/albums/${selectedAlbum._id}/photos`, {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ photos: uploadedPhotoUrls }),
      });
      const data = await res.json();
      if (data.success) {
        showStatus("success", `${uploadedPhotoUrls.length} photo(s) added!`);
        handleSelectAlbumForEdit(selectedAlbum);
      } else {
        showStatus("error", data.error || "Failed to upload photos");
      }
    } catch (err: any) {
      showStatus("error", err.message || "Error uploading photos");
    } finally {
      setLoadingPhotos(false);
      setUploadProgress("");
    }
  };

  // Delete Individual Photo
  const handleDeletePhoto = async (photoId: string) => {
    if (!selectedAlbum) return;

    try {
      const res = await fetch(`/api/albums/${selectedAlbum._id}/photos?photoId=${photoId}`, {
        method: "DELETE",
      });
      const data = await res.json();
      if (data.success) {
        setPhotos((prev) => prev.filter((p) => p._id !== photoId));
        showStatus("success", "Photo deleted");
      } else {
        showStatus("error", data.error || "Failed to delete photo");
      }
    } catch {
      showStatus("error", "Error deleting photo");
    }
  };

  // Reorder Photo (Up or Down)
  const handleReorderPhoto = async (index: number, direction: "up" | "down") => {
    if (!selectedAlbum || photos.length < 2) return;
    const targetIndex = direction === "up" ? index - 1 : index + 1;
    if (targetIndex < 0 || targetIndex >= photos.length) return;

    const newPhotos = [...photos];
    const temp = newPhotos[index];
    newPhotos[index] = newPhotos[targetIndex];
    newPhotos[targetIndex] = temp;

    setPhotos(newPhotos);

    try {
      const orderedIds = newPhotos.map((p) => p._id);
      await fetch(`/api/albums/${selectedAlbum._id}/photos`, {
        method: "PUT",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({ orderedPhotoIds: orderedIds }),
      });
    } catch (err) {
      console.error("Failed to persist photo order:", err);
    }
  };

  const resetForm = () => {
    setClientName("");
    setEventName("");
    setDescription("");
    setCoverImageBase64("");
    setGalleryPhotosBase64([]);
    setSelectedAlbum(null);
  };

  return (
    <div className="min-h-screen bg-[#faf8f5] text-gray-900 selection:bg-[#d4af37] selection:text-white">
      {/* Top Navbar */}
      <header className="sticky top-0 z-30 bg-white/90 backdrop-blur-md border-b border-gray-200 px-6 py-4 shadow-xs">
        <div className="max-w-7xl mx-auto flex items-center justify-between">
          <div className="flex items-center gap-3">
            <span className="p-2 bg-[#d4af37]/10 rounded border border-[#d4af37]/30 text-[#d4af37]">
              <Sparkles className="w-5 h-5" />
            </span>
            <div>
              <h1 className="font-playfair text-xl text-gray-900 font-semibold">
                Client Albums Admin
              </h1>
              <p className="text-xs text-gray-500">MongoDB Atlas & Cloudinary Dashboard</p>
            </div>
          </div>

          <div className="flex items-center gap-4">
            <Link
              href="/"
              className="text-xs uppercase tracking-wider text-gray-700 hover:text-[#d4af37] font-semibold flex items-center gap-1.5"
            >
              <Home className="w-4 h-4" /> View Site
            </Link>
            <button
              onClick={handleSeedDatabase}
              disabled={submitting}
              className="px-3.5 py-1.5 text-xs uppercase tracking-wider bg-[#d4af37] text-white rounded hover:bg-[#b89528] transition-all flex items-center gap-1.5 font-medium shadow-xs"
            >
              <FolderPlus className="w-4 h-4" /> Seed Sample Albums
            </button>
          </div>
        </div>
      </header>

      {/* Notification Toast */}
      {statusMessage && (
        <div
          className={`fixed top-20 right-6 z-50 px-4 py-3 rounded-lg border shadow-2xl text-sm flex items-center gap-3 max-w-md ${
            statusMessage.type === "success"
              ? "bg-emerald-900 text-white border-emerald-700"
              : "bg-rose-900 text-white border-rose-700"
          }`}
        >
          {statusMessage.type === "success" ? (
            <CheckCircle className="w-5 h-5 text-emerald-300 shrink-0" />
          ) : (
            <AlertCircle className="w-5 h-5 text-rose-300 shrink-0" />
          )}
          <span>{statusMessage.text}</span>
        </div>
      )}

      {/* Main Admin Container */}
      <main className="max-w-7xl mx-auto px-6 py-8">
        {/* Navigation Tabs */}
        <div className="flex border-b border-gray-200 mb-8 space-x-6">
          <button
            onClick={() => setActiveTab("list")}
            className={`pb-3 text-sm font-medium uppercase tracking-wider border-b-2 transition-colors ${
              activeTab === "list"
                ? "border-[#d4af37] text-[#d4af37]"
                : "border-transparent text-gray-500 hover:text-gray-900"
            }`}
          >
            All Albums ({albums.length})
          </button>
          <button
            onClick={() => {
              resetForm();
              setActiveTab("create");
            }}
            className={`pb-3 text-sm font-medium uppercase tracking-wider border-b-2 transition-colors flex items-center gap-2 ${
              activeTab === "create"
                ? "border-[#d4af37] text-[#d4af37]"
                : "border-transparent text-gray-500 hover:text-gray-900"
            }`}
          >
            <Plus className="w-4 h-4" /> Create New Album
          </button>

          {activeTab === "edit" && selectedAlbum && (
            <button
              className="pb-3 text-sm font-medium uppercase tracking-wider border-b-2 border-[#d4af37] text-[#d4af37] flex items-center gap-2"
            >
              <Edit3 className="w-4 h-4" /> Edit: {selectedAlbum.clientName}
            </button>
          )}
        </div>

        {/* TAB 1: ALBUMS LIST */}
        {activeTab === "list" && (
          <div>
            {loading ? (
              <div className="text-center py-16 text-gray-500 flex items-center justify-center gap-3">
                <RefreshCw className="w-5 h-5 animate-spin text-[#d4af37]" />
                Loading albums from MongoDB...
              </div>
            ) : albums.length === 0 ? (
              <div className="text-center py-16 bg-white border border-gray-200 rounded-xl p-8 max-w-md mx-auto shadow-sm">
                <ImageIcon className="w-12 h-12 text-[#d4af37]/40 mx-auto mb-4" />
                <h3 className="text-lg font-playfair text-gray-900 font-semibold mb-2">No Albums in MongoDB</h3>
                <p className="text-xs text-gray-500 mb-6">
                  Create your first client album or populate with sample wedding sets.
                </p>
                <div className="flex flex-col gap-3">
                  <button
                    onClick={() => setActiveTab("create")}
                    className="px-4 py-2.5 bg-[#d4af37] text-white text-xs font-semibold uppercase tracking-wider rounded shadow-xs"
                  >
                    + Create New Album
                  </button>
                  <button
                    onClick={handleSeedDatabase}
                    disabled={submitting}
                    className="px-4 py-2.5 bg-gray-100 border border-gray-300 text-gray-800 text-xs font-semibold uppercase tracking-wider rounded hover:bg-gray-200"
                  >
                    Seed Demo Client Albums
                  </button>
                </div>
              </div>
            ) : (
              <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                {albums.map((album) => (
                  <div
                    key={album._id}
                    className="bg-white border border-gray-200 rounded-xl overflow-hidden flex flex-col justify-between hover:border-[#d4af37] transition-all group shadow-sm hover:shadow-md"
                  >
                    <div>
                      <div className="relative aspect-[16/9] bg-gray-100">
                        <Image
                          src={album.coverImage || "/images/hero3.jpg"}
                          alt={album.clientName}
                          fill
                          className="object-cover group-hover:scale-105 transition-transform duration-500"
                        />
                        <div className="absolute top-2 right-2 bg-white/90 backdrop-blur-sm text-[#d4af37] text-[10px] font-semibold uppercase font-mono tracking-widest px-2 py-1 rounded border border-gray-200 shadow-xs">
                          {album.eventName}
                        </div>
                      </div>

                      <div className="p-5">
                        <h3 className="font-playfair text-xl text-gray-900 font-semibold mb-1">
                          {album.clientName}
                        </h3>
                        <p className="text-xs text-gray-600 line-clamp-2 mb-4">
                          {album.description || "No description provided."}
                        </p>
                        <div className="text-[11px] text-gray-400 font-mono">
                          ID: {album._id}
                        </div>
                      </div>
                    </div>

                    <div className="p-4 bg-gray-50 border-t border-gray-100 flex items-center justify-between gap-2">
                      <Link
                        href={`/set/${album._id}`}
                        target="_blank"
                        className="px-3 py-1.5 text-xs text-[#d4af37] bg-[#d4af37]/10 hover:bg-[#d4af37] hover:text-white border border-[#d4af37]/30 rounded flex items-center gap-1 font-semibold transition-colors"
                      >
                        <ExternalLink className="w-3.5 h-3.5" /> View Set
                      </Link>

                      <div className="flex items-center gap-2">
                        <button
                          onClick={() => handleSelectAlbumForEdit(album)}
                          className="p-1.5 text-gray-600 hover:text-[#d4af37] hover:bg-gray-200 rounded transition-colors"
                          title="Edit Album & Photos"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleDeleteAlbum(album._id, album.clientName)}
                          className="p-1.5 text-rose-600 hover:text-rose-700 hover:bg-rose-50 rounded transition-colors"
                          title="Delete Album"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            )}
          </div>
        )}

        {/* TAB 2: CREATE ALBUM */}
        {activeTab === "create" && (
          <div className="max-w-3xl mx-auto bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
            <h2 className="font-playfair text-2xl text-gray-900 font-semibold mb-6 flex items-center gap-2">
              <FolderPlus className="w-6 h-6 text-[#d4af37]" /> Create New Client Album
            </h2>

            <form onSubmit={handleCreateAlbum} className="space-y-6">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                    Client Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Anush & Aswini"
                    value={clientName}
                    onChange={(e) => setClientName(e.target.value)}
                    className="w-full bg-[#faf8f5] border border-gray-200 rounded p-3 text-sm text-gray-900 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                    Event Name *
                  </label>
                  <input
                    type="text"
                    required
                    placeholder="e.g. Wedding Ceremony / Pre-Wedding"
                    value={eventName}
                    onChange={(e) => setEventName(e.target.value)}
                    className="w-full bg-[#faf8f5] border border-gray-200 rounded p-3 text-sm text-gray-900 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>
              </div>

              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                  Description
                </label>
                <textarea
                  rows={3}
                  placeholder="Cinematic wedding storytelling captured in grand aesthetic..."
                  value={description}
                  onChange={(e) => setDescription(e.target.value)}
                  className="w-full bg-[#faf8f5] border border-gray-200 rounded p-3 text-sm text-gray-900 focus:outline-none focus:border-[#d4af37]"
                />
              </div>

              {/* Cover Image Upload */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                  Cover Image (Cloudinary)
                </label>
                <div className="flex items-center gap-4">
                  <label className="cursor-pointer px-4 py-2.5 bg-[#faf8f5] border border-gray-300 hover:border-[#d4af37] rounded text-xs uppercase tracking-wider text-gray-800 flex items-center gap-2 transition-colors font-medium">
                    <Upload className="w-4 h-4 text-[#d4af37]" /> Choose Cover Photo
                    <input type="file" accept="image/*" onChange={handleCoverSelect} className="hidden" />
                  </label>

                  {coverImageBase64 && (
                    <div className="relative w-16 h-16 rounded overflow-hidden border border-[#d4af37]">
                      <Image src={coverImageBase64} alt="Cover Preview" fill className="object-cover" />
                    </div>
                  )}
                </div>
              </div>

              {/* Multiple Gallery Photos Upload */}
              <div>
                <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                  Upload Gallery Photos (Multiple)
                </label>
                <label className="cursor-pointer px-4 py-3 bg-[#faf8f5] border border-gray-300 hover:border-[#d4af37] rounded text-xs uppercase tracking-wider text-gray-800 flex items-center justify-center gap-2 transition-colors w-full border-dashed font-medium">
                  <Upload className="w-5 h-5 text-[#d4af37]" /> Select Multiple Images for Gallery
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleGalleryPhotosSelect}
                    className="hidden"
                  />
                </label>

                {galleryPhotosBase64.length > 0 && (
                  <div className="mt-4">
                    <span className="text-xs text-[#d4af37] font-mono font-semibold mb-2 block">
                      {galleryPhotosBase64.length} photo(s) queued for upload
                    </span>
                    <div className="grid grid-cols-4 sm:grid-cols-6 gap-2">
                      {galleryPhotosBase64.map((src, i) => (
                        <div key={i} className="relative aspect-square rounded overflow-hidden bg-gray-100 border border-gray-200">
                          <Image src={src} alt="queued" fill className="object-cover" />
                          <button
                            type="button"
                            onClick={() =>
                              setGalleryPhotosBase64((prev) => prev.filter((_, idx) => idx !== i))
                            }
                            className="absolute top-1 right-1 p-1 bg-black/70 text-white rounded-full"
                          >
                            <X className="w-3 h-3" />
                          </button>
                        </div>
                      ))}
                    </div>
                  </div>
                )}
              </div>

              <div className="pt-4 flex items-center gap-4">
                <button
                  type="submit"
                  disabled={submitting}
                  className="px-6 py-3 bg-[#d4af37] text-white font-semibold text-xs uppercase tracking-wider rounded hover:bg-[#b89528] transition-colors flex items-center gap-2 shadow-xs disabled:opacity-50"
                >
                  {submitting ? (
                    <>
                      <RefreshCw className="w-4 h-4 animate-spin" /> {uploadProgress || "Saving Album..."}
                    </>
                  ) : (
                    "Save & Publish Album"
                  )}
                </button>
                <button
                  type="button"
                  onClick={() => setActiveTab("list")}
                  className="px-4 py-3 text-xs uppercase tracking-wider text-gray-500 hover:text-gray-900"
                >
                  Cancel
                </button>
              </div>
            </form>
          </div>
        )}

        {/* TAB 3: EDIT ALBUM & MANAGE PHOTOS */}
        {activeTab === "edit" && selectedAlbum && (
          <div className="space-y-8">
            {/* Album Metadata Form */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="flex items-center justify-between mb-6">
                <h2 className="font-playfair text-2xl text-gray-900 font-semibold">
                  Edit Album Details
                </h2>
                <Link
                  href={`/set/${selectedAlbum._id}`}
                  target="_blank"
                  className="text-xs uppercase tracking-wider text-[#d4af37] font-semibold hover:underline flex items-center gap-1"
                >
                  <ExternalLink className="w-4 h-4" /> Live Set Page
                </Link>
              </div>

              <form onSubmit={handleUpdateAlbum} className="space-y-6">
                <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                      Client Name
                    </label>
                    <input
                      type="text"
                      required
                      value={clientName}
                      onChange={(e) => setClientName(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-gray-200 rounded p-3 text-sm text-gray-900 focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                      Event Name
                    </label>
                    <input
                      type="text"
                      required
                      value={eventName}
                      onChange={(e) => setEventName(e.target.value)}
                      className="w-full bg-[#faf8f5] border border-gray-200 rounded p-3 text-sm text-gray-900 focus:outline-none focus:border-[#d4af37]"
                    />
                  </div>
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                    Description
                  </label>
                  <textarea
                    rows={3}
                    value={description}
                    onChange={(e) => setDescription(e.target.value)}
                    className="w-full bg-[#faf8f5] border border-gray-200 rounded p-3 text-sm text-gray-900 focus:outline-none focus:border-[#d4af37]"
                  />
                </div>

                <div>
                  <label className="block text-xs uppercase tracking-wider text-gray-700 font-semibold mb-2">
                    Change Cover Image
                  </label>
                  <div className="flex items-center gap-4">
                    <label className="cursor-pointer px-4 py-2 bg-[#faf8f5] border border-gray-300 hover:border-[#d4af37] rounded text-xs uppercase tracking-wider text-gray-800 font-medium flex items-center gap-2">
                      <Upload className="w-4 h-4 text-[#d4af37]" /> Upload New Cover
                      <input type="file" accept="image/*" onChange={handleCoverSelect} className="hidden" />
                    </label>

                    {coverImageBase64 && (
                      <div className="relative w-14 h-14 rounded overflow-hidden border border-[#d4af37]">
                        <Image src={coverImageBase64} alt="Cover" fill className="object-cover" />
                      </div>
                    )}
                  </div>
                </div>

                <div className="pt-2 flex items-center gap-4">
                  <button
                    type="submit"
                    disabled={submitting}
                    className="px-5 py-2.5 bg-[#d4af37] text-white font-semibold text-xs uppercase tracking-wider rounded hover:bg-[#b89528]"
                  >
                    Save Details
                  </button>
                </div>
              </form>
            </div>

            {/* Photos Management Section */}
            <div className="bg-white border border-gray-200 rounded-2xl p-6 md:p-8 shadow-sm">
              <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4 mb-6">
                <div>
                  <h3 className="font-playfair text-xl text-gray-900 font-semibold">
                    Manage Set Photos ({photos.length})
                  </h3>
                  <p className="text-xs text-gray-500 mt-1">
                    Reorder photos, remove photos, or upload additional photos to this album.
                  </p>
                </div>

                <label className="cursor-pointer px-4 py-2 bg-[#d4af37] text-white rounded text-xs font-semibold uppercase tracking-wider flex items-center gap-2 hover:bg-[#b89528]">
                  <Upload className="w-4 h-4" /> Add Photos to Set
                  <input
                    type="file"
                    multiple
                    accept="image/*"
                    onChange={handleAddPhotosToSelectedAlbum}
                    className="hidden"
                  />
                </label>
              </div>

              {loadingPhotos ? (
                <div className="text-center py-12 text-gray-500 flex items-center justify-center gap-2">
                  <RefreshCw className="w-5 h-5 animate-spin text-[#d4af37]" />
                  Loading photos...
                </div>
              ) : photos.length === 0 ? (
                <div className="text-center py-12 bg-[#faf8f5] rounded-xl border border-gray-200">
                  <p className="text-xs text-gray-500 mb-4">No photos uploaded for this album yet.</p>
                  <label className="cursor-pointer px-4 py-2 bg-white border border-[#d4af37] text-[#d4af37] rounded text-xs uppercase font-semibold">
                    + Upload Photos
                    <input
                      type="file"
                      multiple
                      accept="image/*"
                      onChange={handleAddPhotosToSelectedAlbum}
                      className="hidden"
                    />
                  </label>
                </div>
              ) : (
                <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-4 lg:grid-cols-5 gap-4">
                  {photos.map((photo, index) => (
                    <div
                      key={photo._id}
                      className="bg-gray-50 border border-gray-200 rounded-lg overflow-hidden flex flex-col justify-between group shadow-xs"
                    >
                      <div className="relative aspect-[4/5] bg-gray-100">
                        <Image
                          src={photo.imageUrl}
                          alt={`Photo ${index + 1}`}
                          fill
                          className="object-cover"
                        />
                        <div className="absolute top-2 left-2 bg-white/90 text-[#d4af37] text-[10px] font-mono font-semibold px-2 py-0.5 rounded border border-gray-200 shadow-xs">
                          #{index + 1}
                        </div>
                      </div>

                      <div className="p-2 bg-white flex items-center justify-between border-t border-gray-200">
                        <div className="flex items-center gap-1">
                          <button
                            onClick={() => handleReorderPhoto(index, "up")}
                            disabled={index === 0}
                            className="p-1 text-gray-600 hover:text-[#d4af37] disabled:opacity-30"
                            title="Move Up"
                          >
                            <ArrowUp className="w-3.5 h-3.5" />
                          </button>
                          <button
                            onClick={() => handleReorderPhoto(index, "down")}
                            disabled={index === photos.length - 1}
                            className="p-1 text-gray-600 hover:text-[#d4af37] disabled:opacity-30"
                            title="Move Down"
                          >
                            <ArrowDown className="w-3.5 h-3.5" />
                          </button>
                        </div>

                        <button
                          onClick={() => handleDeletePhoto(photo._id)}
                          className="p-1 text-rose-500 hover:text-rose-700 rounded"
                          title="Delete Photo"
                        >
                          <Trash2 className="w-3.5 h-3.5" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              )}
            </div>
          </div>
        )}
      </main>
    </div>
  );
}
