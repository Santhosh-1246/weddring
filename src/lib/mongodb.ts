import { MongoClient, Db } from "mongodb";

const uri = process.env.MONGODB_URI || "";

const options = {};

let client: MongoClient;
let clientPromise: Promise<MongoClient> | null = null;

declare global {
  // eslint-disable-next-line no-var
  var _mongoClientPromise: Promise<MongoClient> | undefined;
}

const isPlaceholderUri =
  !uri ||
  uri.includes("<username>") ||
  uri.includes("username:password") ||
  uri.includes("demo:demo");

if (isPlaceholderUri) {
  console.warn(
    "⚠️ MONGODB_URI is using a placeholder string in .env.local. Please update it with your real MongoDB Atlas connection URI."
  );
} else {
  if (process.env.NODE_ENV === "development") {
    if (!global._mongoClientPromise) {
      client = new MongoClient(uri, options);
      global._mongoClientPromise = client.connect();
    }
    clientPromise = global._mongoClientPromise;
  } else {
    client = new MongoClient(uri, options);
    clientPromise = client.connect();
  }
}

export async function getDb(): Promise<Db> {
  if (isPlaceholderUri || !clientPromise) {
    throw new Error(
      "MONGODB_URI is not configured with a valid MongoDB Atlas connection string in .env.local."
    );
  }

  try {
    const client = await clientPromise;
    return client.db("photography");
  } catch (error: any) {
    console.error("Failed to connect to MongoDB Atlas:", error.message);
    throw error;
  }
}

export default clientPromise;
