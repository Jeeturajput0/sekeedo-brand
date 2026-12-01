import mongoose from "mongoose";
import { hash } from "bcryptjs";
import { readFileSync } from "node:fs";

const envValues = Object.fromEntries(
  readFileSync(".env.local", "utf8")
    .split(/\r?\n/)
    .flatMap((line) => {
      const match = line.match(/^([A-Z0-9_]+)=(.*)$/);
      if (!match) return [];
      const value = match[2]
        .trim()
        .replace(
          /^(?:"(.*)"|'(.*)')$/,
          (_, doubleQuoted, singleQuoted) => doubleQuoted ?? singleQuoted,
        );
      return [[match[1], value]];
    }),
);

const { MONGODB_URI, ADMIN_EMAIL, ADMIN_NAME, ADMIN_PASSWORD } = envValues;

if (!MONGODB_URI) throw new Error("Set MONGODB_URI in .env.local first.");
if (!ADMIN_EMAIL || !ADMIN_NAME || !ADMIN_PASSWORD) {
  throw new Error("Set ADMIN_EMAIL, ADMIN_NAME and ADMIN_PASSWORD in .env.local first.");
}
if (ADMIN_PASSWORD.length < 12) {
  throw new Error("ADMIN_PASSWORD must contain at least 12 characters.");
}

const adminSchema = new mongoose.Schema(
  {
    email: { type: String, required: true, unique: true, lowercase: true, trim: true },
    name: { type: String, required: true, trim: true },
    passwordHash: { type: String, required: true, select: false },
    role: { type: String, enum: ["super-admin", "admin"], default: "super-admin" },
    isActive: { type: Boolean, default: true },
    sessionVersion: { type: Number, default: 0 },
  },
  { timestamps: true, versionKey: false },
);

const Admin = mongoose.models.Admin ?? mongoose.model("Admin", adminSchema);
const sessionSchema = new mongoose.Schema(
  {
    adminId: { type: mongoose.Schema.Types.ObjectId, required: true },
    revokedAt: { type: Date, default: null },
  },
  { timestamps: true, versionKey: false },
);
const AdminSession = mongoose.models.AdminSession ?? mongoose.model("AdminSession", sessionSchema);
const resetPassword = process.argv.includes("--reset");

try {
  await mongoose.connect(MONGODB_URI);
  const email = ADMIN_EMAIL.trim().toLowerCase();
  const existing = await Admin.findOne({ email }).select("_id").lean();
  if (existing) {
    if (!resetPassword) {
      console.log(`Admin already exists: ${email}. No changes made.`);
    } else {
      await Admin.updateOne(
        { _id: existing._id },
        {
          $set: {
            name: ADMIN_NAME.trim(),
            passwordHash: await hash(ADMIN_PASSWORD, 12),
            isActive: true,
          },
          $inc: { sessionVersion: 1 },
        },
      );
      await AdminSession.updateMany(
        { adminId: existing._id, revokedAt: null },
        { $set: { revokedAt: new Date() } },
      );
      console.log(`Admin password reset and sessions revoked: ${email}`);
    }
  } else {
    await Admin.create({
      email,
      name: ADMIN_NAME.trim(),
      passwordHash: await hash(ADMIN_PASSWORD, 12),
      role: "super-admin",
      isActive: true,
    });
    console.log(`Admin created: ${email}`);
  }
} finally {
  await mongoose.disconnect();
}
