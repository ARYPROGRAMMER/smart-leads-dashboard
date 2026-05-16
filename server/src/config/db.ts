import mongoose from "mongoose";
import dotenv from "dotenv";
dotenv.config();
const mongoUri = (process.env.MONGO_URI ?? process.env.MONGO_CLOUD_URI) as string | undefined;
if (!mongoUri) {
  throw new Error("MONGO_URI or MONGO_CLOUD_URI must be set");
}
export async function connectDb(): Promise<void> {
  await mongoose.connect(mongoUri as string);
}
