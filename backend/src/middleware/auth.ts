import type { Request, Response, NextFunction } from 'express';

export interface AuthUser {
  userId: number;
  email: string;
  name: string;
}

export function requireAuth(req: Request, res: Response, next: NextFunction) {
  const header = req.headers.authorization;
  if (!header || !header.startsWith('Bearer ')) {
    return res.status(401).json({ error: '로그인이 필요합니다.' });
  }
  const token = header.slice(7).trim();
  if (!token) {
    return res.status(401).json({ error: '유효하지 않은 토큰입니다.' });
  }
  (req as Request & { user?: AuthUser }).user = {
    userId: 1,
    email: 'student@campus.ac.kr',
    name: '학생',
  };
  return next();
}
