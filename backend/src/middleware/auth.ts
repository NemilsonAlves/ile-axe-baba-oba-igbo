import { Request, Response, NextFunction } from 'express'
import jwt from 'jsonwebtoken'

export interface AuthUser { sub: string, role: string, filhoId?: string }

export function authenticate(req: Request, res: Response, next: NextFunction) {
  const h = req.headers.authorization || ''
  const token = h.startsWith('Bearer ') ? h.slice(7) : ''
  if (!token) return res.status(401).json({ error: 'Unauthorized' })
  try {
    const payload = jwt.verify(token, process.env.JWT_SECRET || 'secret') as any
    ;(req as any).user = { sub: payload.sub, role: payload.role, filhoId: payload.filhoId }
    next()
  } catch {
    return res.status(401).json({ error: 'Unauthorized' })
  }
}

export function requireRole(...roles: string[]) {
  return (req: Request, res: Response, next: NextFunction) => {
    const user = (req as any).user as AuthUser | undefined
    if (!user) return res.status(401).json({ error: 'Unauthorized' })
    if (!roles.includes(user.role)) return res.status(403).json({ error: 'Forbidden' })
    next()
  }
}
