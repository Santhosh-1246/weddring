import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { ObjectId } from "mongodb";
import { deleteFromCloudinary, uploadToCloudinary } from "@/lib/cloudinary";

interface RouteParams {
  params: Promise<{ id: string }>;
}

// POST /api/albums/[id]/photos - Add new photo(s) to album
export async function POST(req: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid Album ID format" }, { status: 400 });
    }

    const db = await getDb();
    const albumObjectId = new ObjectId(id);
    const body = await req.json();

    const { photos } = body; // Array of base64/URLs or single photo string
    if (!photos || (Array.isArray(photos) && photos.length === 0)) {
      return NextResponse.json({ success: false, error: "No photo provided" }, { status: 400 });
    }

    // Get current max sortOrder
    const highestSortPhoto = await db
      .collection("photos")
      .find({ albumId: albumObjectId })
      .sort({ sortOrder: -1 })
      .limit(1)
      .toArray();

    let currentSort = highestSortPhoto.length > 0 ? highestSortPhoto[0].sortOrder : 0;

    const photoList = Array.isArray(photos) ? photos : [photos];
    const insertedPhotos = [];

    for (const item of photoList) {
      currentSort += 1;
      let finalUrl = item;
      if (typeof item === "string" && item.startsWith("data:")) {
        finalUrl = await uploadToCloudinary(item, `photography/albums/${id}`);
      }

      const doc = {
        albumId: albumObjectId,
        imageUrl: finalUrl,
        sortOrder: currentSort,
        createdAt: new Date(),
      };

      const res = await db.collection("photos").insertOne(doc);
      insertedPhotos.push({
        _id: res.insertedId.toString(),
        albumId: id,
        imageUrl: finalUrl,
        sortOrder: currentSort,
      });
    }

    return NextResponse.json({
      success: true,
      message: "Photos added successfully",
      photos: insertedPhotos,
    });
  } catch (error: any) {
    console.error("Error uploading photo to album:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to add photos" },
      { status: 500 }
    );
  }
}

// DELETE /api/albums/[id]/photos?photoId=... - Delete individual photo
export async function DELETE(req: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    const { searchParams } = new URL(req.url);
    const photoId = searchParams.get("photoId");

    if (!ObjectId.isValid(id) || !photoId || !ObjectId.isValid(photoId)) {
      return NextResponse.json(
        { success: false, error: "Invalid Album ID or Photo ID" },
        { status: 400 }
      );
    }

    const db = await getDb();
    const photoObjId = new ObjectId(photoId);

    const photo = await db.collection("photos").findOne({ _id: photoObjId });
    if (!photo) {
      return NextResponse.json({ success: false, error: "Photo not found" }, { status: 404 });
    }

    if (photo.imageUrl && photo.imageUrl.includes("cloudinary")) {
      await deleteFromCloudinary(photo.imageUrl);
    }

    await db.collection("photos").deleteOne({ _id: photoObjId });

    return NextResponse.json({
      success: true,
      message: "Photo deleted successfully",
    });
  } catch (error: any) {
    console.error("Error deleting photo:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to delete photo" },
      { status: 500 }
    );
  }
}

// PUT /api/albums/[id]/photos - Reorder photos
export async function PUT(req: Request, { params }: RouteParams) {
  try {
    const { id } = await params;
    if (!ObjectId.isValid(id)) {
      return NextResponse.json({ success: false, error: "Invalid Album ID format" }, { status: 400 });
    }

    const db = await getDb();
    const body = await req.json();
    const { orderedPhotoIds } = body; // Array of photoId strings in new order

    if (!Array.isArray(orderedPhotoIds)) {
      return NextResponse.json(
        { success: false, error: "orderedPhotoIds array is required" },
        { status: 400 }
      );
    }

    const photosCol = db.collection("photos");
    const bulkOps = orderedPhotoIds.map((photoId: string, index: number) => ({
      updateOne: {
        filter: { _id: new ObjectId(photoId) },
        update: { $set: { sortOrder: index + 1 } },
      },
    }));

    if (bulkOps.length > 0) {
      await photosCol.bulkWrite(bulkOps);
    }

    return NextResponse.json({
      success: true,
      message: "Photos reordered successfully",
    });
  } catch (error: any) {
    console.error("Error reordering photos:", error);
    return NextResponse.json(
      { success: false, error: error.message || "Failed to reorder photos" },
      { status: 500 }
    );
  }
}
