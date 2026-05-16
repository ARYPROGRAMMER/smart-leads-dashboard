import { Request, Response, NextFunction } from "express";
import * as authService from "../services/auth.service";
import { z } from "zod";
export const registerSchema = z.object({
  name: z.string().min(2),
  email: z.string().email(),
  password: z.string().min(6),
  role: z.enum(["admin", "sales"]).optional(),
});
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(6),
});
export async function register(
  req: Request,
  res: Response,
  next: NextFunction,
) {
  try {
    const parsed = registerSchema.parse(req.body);
    const role = parsed.role ?? "sales";
    const result = await authService.registerUser(
      parsed.name,
      parsed.email,
      parsed.password,
      role,
    );
    return res.status(201).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}
export async function login(req: Request, res: Response, next: NextFunction) {
  try {
    const parsed = loginSchema.parse(req.body);
    const result = await authService.loginUser(parsed.email, parsed.password);
    return res.status(200).json({ success: true, data: result });
  } catch (error) {
    next(error);
  }
}
export async function me(req: Request, res: Response, next: NextFunction) {
  try {
    if (!req.user) {
      return res.status(401).json({ success: false, message: "Unauthorized" });
    }
    const safeUser = {
      id: req.user._id.toString(),
      name: req.user.name,
      email: req.user.email,
      role: req.user.role,
      createdAt: req.user.createdAt,
    };
    return res.status(200).json({ success: true, data: safeUser });
  } catch (error) {
    next(error);
  }
}
