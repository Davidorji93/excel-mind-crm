import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';
const JWT_SECRET = process.env.JWT_SECRET || 'change_this_secret';
export function authGuard(req: Request & { user?: any }, res: Response, next: NextFunction){
  const header = req.headers.authorization;
  if(!header) return res.status(401).json({message: 'Missing auth'});
  const token = header.replace('Bearer ', '');
  try{
    const payload:any = jwt.verify(token, JWT_SECRET);
    req.user = payload;
    next();
  }catch(e){
    return res.status(401).json({message: 'Invalid token'});
  }
}
export function roleGuard(roles: string[]){
  return function(req: Request & { user?: any }, res: Response, next: NextFunction){
    if(!req.user) return res.status(401).json({message: 'Unauthorized'});
    if(!roles.includes(req.user.role)) return res.status(403).json({message: 'Forbidden'});
    next();
  }
}
