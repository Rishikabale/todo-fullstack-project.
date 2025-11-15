import { Request, Response, NextFunction } from 'express';
import { logErrorToDB } from '../utils/logger';


export const globalErrorHandler = (
  err: Error,
  req: Request,
  res: Response,
  next: NextFunction
) => {
  
  logErrorToDB(err, req);

  
  console.error(err.stack); 

  
  
  res.status(500).json({
    message: 'An unexpected error occurred on the server.',
  });
};