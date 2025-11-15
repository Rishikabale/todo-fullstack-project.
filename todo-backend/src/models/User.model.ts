import { Schema, model, Document } from 'mongoose';
import { compare } from 'bcryptjs';


export interface IUser extends Document {
  email: string;
  passwordHash: string;
  createdAt: Date;
  
  resetPasswordToken?: string; 
  resetPasswordExpires?: Date;
  comparePassword(password: string): Promise<boolean>;
}


const userSchema = new Schema<IUser>({
  email: {
    type: String,
    required: [true, 'Email is required'],
    unique: true,
    lowercase: true,
    trim: true,
  },
  passwordHash: {
    type: String,
    required: [true, 'Password hash is required'],
  },
  createdAt: {
    type: Date,
    default: Date.now,
  },
  resetPasswordToken: { 
    type: String,
    required: false,
  },
  resetPasswordExpires: { 
    type: Date,
    required: false,
  },
});


userSchema.methods.comparePassword = function (password: string): Promise<boolean> {
  return compare(password, this.passwordHash);
};


export const User = model<IUser>('User', userSchema);