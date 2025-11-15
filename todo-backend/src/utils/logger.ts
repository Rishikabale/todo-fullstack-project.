import { Request } from 'express';
import { ErrorLog } from '../models/ErrorLog.model';


export const logErrorToDB = async (error: Error, req: Request) => {
  try {
    const errorLog = new ErrorLog({
      message: error.message,
      stack: error.stack,
      route: req.originalUrl, 
      timestamp: new Date(),
    });
    
    await errorLog.save();
    console.log('Error logged to DB successfully.');

  } catch (dbError) {
    
    console.error('CRITICAL: Failed to log error to DB.', dbError);
    console.error('Original Error:', error);
  }
};