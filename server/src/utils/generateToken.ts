import jwt from "jsonwebtoken";
const secret = process.env.JWT_SECRET ?? "";
const expiresIn = process.env.JWT_EXPIRES_IN ?? "7d";
export function generateToken(payload: { id: string; role: string }): string {
  return jwt.sign(payload, secret, { expiresIn });
}
export function verifyToken(token: string): { id: string; role: string } {
  return jwt.verify(token, secret) as { id: string; role: string };
}
