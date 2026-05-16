import * as jwt from 'jsonwebtoken'
const secret = (process.env.JWT_SECRET ?? '') as jwt.Secret
const expiresIn = process.env.JWT_EXPIRES_IN ?? '7d'
export function generateToken(payload: { id: string; role: string }): string {
  return jwt.sign(payload as string | object | Buffer, secret, { expiresIn } as jwt.SignOptions)
}
export function verifyToken(token: string): { id: string; role: string } {
  return jwt.verify(token, secret) as { id: string; role: string }
}
