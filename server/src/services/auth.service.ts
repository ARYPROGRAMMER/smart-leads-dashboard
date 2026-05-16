import User from "../models/User";
import { hashPassword, comparePassword } from "../utils/hashPassword";
import { generateToken } from "../utils/generateToken";
import { IUser } from "../types/user.types";
export async function registerUser(
  name: string,
  email: string,
  password: string,
  role: IUser["role"],
) {
  const existing = await User.findOne({ email });
  if (existing) {
    throw new Error("Email already in use");
  }
  const hashed = await hashPassword(password);
  const user = await User.create({ name, email, password: hashed, role });
  const token = generateToken({ id: user._id.toString(), role: user.role });
  const safeUser = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
  return { token, user: safeUser };
}
export async function loginUser(email: string, password: string) {
  const user = await User.findOne({ email });
  if (!user) {
    throw new Error("Invalid credentials");
  }
  const match = await comparePassword(password, user.password);
  if (!match) {
    throw new Error("Invalid credentials");
  }
  const token = generateToken({ id: user._id.toString(), role: user.role });
  const safeUser = {
    id: user._id.toString(),
    name: user.name,
    email: user.email,
    role: user.role,
    createdAt: user.createdAt,
  };
  return { token, user: safeUser };
}
