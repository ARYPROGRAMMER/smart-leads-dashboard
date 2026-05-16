import { Request, Response, NextFunction } from 'express'
import { UserRole } from '../types/user.types'
export function authorize(allowed: UserRole[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = req.user
    if (!user) return res.status(401).json({ success: false, message: 'Unauthorized' })
    if (!allowed.includes(user.role as UserRole)) {
      return res.status(403).json({ success: false, message: 'Forbidden' })
    }
    next()
  }
}
