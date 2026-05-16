import mongoose, { Schema, Model } from "mongoose";
import { IUser } from "../types/user.types";
const userSchema = new Schema<IUser>(
  {
    name: { type: String, required: true },
    email: { type: String, required: true, unique: true, index: true },
    password: { type: String, required: true },
    role: { type: String, enum: ["admin", "sales"], default: "sales" },
  },
  { timestamps: true },
);
const User: Model<IUser> =
  mongoose.models.User ?? mongoose.model<IUser>("User", userSchema);
export default User;
