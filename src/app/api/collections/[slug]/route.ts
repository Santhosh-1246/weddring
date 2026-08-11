import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import {
  getDiskCollections,
  updateDiskCollection,
  deleteDiskCollection,
} from "@/lib/collectionsServer";

export async function GET(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  const normalizedSlug = slug.toLowerCase();

  try {
    const db = await getDb();
    const item = await db.collection("collections").findOne({
      $or: [{ slug: normalizedSlug }, { id: normalizedSlug }],
    });

    if (item) {
      return NextResponse.json({
        success: true,
        collection: {
          ...item,
          _id: item._id.toString(),
          id: item.slug || item.id || item._id.toString(),
        },
      });
    }
  } catch (error) {
    console.warn("MongoDB fetch error, searching disk store:", error);
  }

  // Fallback to disk dataset
  const fallbackItem = getDiskCollections().find(
    (c) => c.slug === normalizedSlug || c.id === normalizedSlug
  );

  if (fallbackItem) {
    return NextResponse.json({
      success: true,
      collection: fallbackItem,
      isFallback: true,
    });
  }

  return NextResponse.json(
    { success: false, error: "Collection not found" },
    { status: 404 }
  );
}

export async function PUT(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    const body = await req.json();

    const updateDoc = { ...body, updatedAt: new Date() };
    delete updateDoc._id;

    // Update disk store permanently
    updateDiskCollection(slug, updateDoc);

    try {
      const db = await getDb();
      await db.collection("collections").updateOne(
        { $or: [{ slug }, { id: slug }] },
        { $set: updateDoc }
      );
    } catch (err) {
      console.warn("MongoDB update error, saved to disk store:", err);
    }

    return NextResponse.json({ success: true, message: "Updated successfully" });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}

export async function DELETE(
  req: Request,
  { params }: { params: Promise<{ slug: string }> }
) {
  const { slug } = await params;
  try {
    // Delete from disk store permanently
    const deletedFromDisk = deleteDiskCollection(slug);

    try {
      const db = await getDb();
      await db.collection("collections").deleteOne({
        $or: [{ slug }, { id: slug }],
      });
    } catch (err) {
      console.warn("MongoDB delete error, deleted from disk store:", err);
    }

    return NextResponse.json({
      success: true,
      message: "Gallery deleted permanently",
      deletedFromDisk,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message },
      { status: 500 }
    );
  }
}
