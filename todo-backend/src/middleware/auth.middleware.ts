import { Request, Response, NextFunction } from 'express';
import jwt from 'jsonwebtoken';



declare global {
  namespace Express {
    interface Request {
      userId?: string;
    }
  }
}

export const checkAuth = (req: Request, res: Response, next: NextFunction) => {
  try {
    
    const authHeader = req.headers.authorization;
    if (!authHeader) {
      return res.status(401).json({ message: 'Authentication failed: No token provided' });
    }

    const token = authHeader.split(' ')[1]; 
    if (!token) {
      return res.status(401).json({ message: 'Authentication failed: Token format invalid' });
    }

    
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not defined in .env file');
    }

    
    const decodedToken = jwt.verify(token, jwtSecret) as { userId: string };

    
    req.userId = decodedToken.userId;

    
    next();

  } catch (error) {
    return res.status(401).json({ message: 'Authentication failed: Invalid token' });
  }
};