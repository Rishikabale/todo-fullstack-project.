import { Schema, model, Document } from 'mongoose';


export interface IErrorLog extends Document {
  timestamp: Date;
  message: string;
  stack?: string;
  route?: string;
}


const errorLogSchema = new Schema<IErrorLog>({
  timestamp: {
    type: Date,
    default: Date.now,
  },
  message: {
    type: String,
    required: true,
  },
  stack: {
    type: String,
  },
  route: {
    type: String, 
  },
});


export const ErrorLog = model<IErrorLog>('ErrorLog', errorLogSchema);