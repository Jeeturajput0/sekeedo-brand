import { readFileSync } from "node:fs";
import mongoose from "mongoose";

const localEnv = readFileSync(".env.local", "utf8");
const uri = localEnv.match(/^MONGODB_URI=(.*)$/m)?.[1]?.trim();

if (!uri) throw new Error("MONGODB_URI is missing from .env.local.");

try {
  await mongoose.connect(uri, { serverSelectionTimeoutMS: 10_000 });
  console.log("MongoDB connection succeeded.");
} finally {
  await mongoose.disconnect();
}
