import { NextResponse } from "next/server";
import { getDb } from "@/lib/mongodb";
import { INITIAL_COLLECTIONS } from "@/lib/collectionsData";
import { getDiskCollections, addDiskCollection } from "@/lib/collectionsServer";

export async function GET() {
  try {
    const db = await getDb();
    const dbCollections = await db
      .collection("collections")
      .find({})
      .sort({ order: 1, createdAt: -1 })
      .toArray();

    if (dbCollections && dbCollections.length > 0) {
      const formatted = dbCollections.map((col) => ({
        ...col,
        _id: col._id.toString(),
        id: col.slug || col.id || col._id.toString(),
      }));
      return NextResponse.json({ success: true, collections: formatted });
    }
  } catch (error) {
    console.warn("MongoDB connection unavailable or empty, returning disk dataset:", error);
  }

  // Fallback to disk dataset
  return NextResponse.json({
    success: true,
    collections: getDiskCollections(),
    isFallback: true,
  });
}

export async function POST(req: Request) {
  try {
    const body = await req.json();

    // Check for seed action
    if (body.action === "seed") {
      try {
        const db = await getDb();
        const col = db.collection("collections");

        if (body.clear) {
          await col.deleteMany({});
        }

        const toInsert = INITIAL_COLLECTIONS.map((c, idx) => {
          const { _id, ...rest } = c;
          return {
            ...rest,
            order: idx + 1,
            createdAt: new Date(),
          };
        });

        await col.insertMany(toInsert as any);

        return NextResponse.json({
          success: true,
          message: "Database successfully seeded with initial wedding collections!",
        });
      } catch (err: any) {
        return NextResponse.json(
          { success: false, error: err.message || "MongoDB seeding failed" },
          { status: 500 }
        );
      }
    }

    // Standard creation
    const { coupleName, slug, year, category, coverImage, featuredImages, galleryImages } = body;
    if (!coupleName) {
      return NextResponse.json(
        { success: false, error: "coupleName is required" },
        { status: 400 }
      );
    }

    const generatedSlug = slug || coupleName.toLowerCase().replace(/[^a-z0-9]+/g, "-");
    const newDoc = {
      id: generatedSlug,
      slug: generatedSlug,
      coupleName,
      year: year || "2024",
      category: category || "Wedding",
      coverImage: coverImage || "/images/hero1.jpg",
      featuredImages: featuredImages || [],
      galleryImages: galleryImages || [],
      order: Date.now(),
    };

    // Save to disk store permanently
    addDiskCollection(newDoc);

    try {
      const db = await getDb();
      await db.collection("collections").insertOne(newDoc);
    } catch (err) {
      console.warn("MongoDB insert error, saved to disk store:", err);
    }

    return NextResponse.json({
      success: true,
      collection: newDoc,
    });
  } catch (error: any) {
    return NextResponse.json(
      { success: false, error: error.message || "Failed to create collection" },
      { status: 500 }
    );
  }
}
