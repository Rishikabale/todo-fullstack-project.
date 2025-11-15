import { Schema, model, Document, Types } from 'mongoose';


export interface ITodo extends Document {
  user: Types.ObjectId; 
  title: string;
  description?: string;
  isCompleted: boolean;
  createdAt: Date;
}


const todoSchema = new Schema<ITodo>({
  user: {
    type: Schema.Types.ObjectId,
    ref: 'User', 
    required: true,
    index: true, 
  },
  title: {
    type: String,
    required: [true, 'Title is required'],
    trim: true,
  },
  description: {
    type: String,
    trim: true,
  },
  isCompleted: {
    type: Boolean,
    default: false,
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
});


export const Todo = model<ITodo>('Todo', todoSchema);