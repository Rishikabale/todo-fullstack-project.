import { Request, Response, NextFunction } from 'express'; 
import { User } from '../models/User.model';
import { hash, compare } from 'bcryptjs';
import jwt from 'jsonwebtoken';
import crypto from 'crypto';


export const signup = async (req: Request, res: Response, next: NextFunction) => { 
  try {
    const { email, password } = req.body;

    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    
    const existingUser = await User.findOne({ email });
    if (existingUser) {
      return res.status(409).json({ message: 'Email already in use' });
    }

    
    const passwordHash = await hash(password, 12);

    
    const newUser = new User({
      email,
      passwordHash,
    });
    await newUser.save();

    res.status(201).json({ message: 'User created successfully' });

  } catch (error) {
    next(error); 
  }
};


export const login = async (req: Request, res: Response, next: NextFunction) => { 
  try {
    const { email, password } = req.body;

    
    if (!email || !password) {
      return res.status(400).json({ message: 'Email and password are required' });
    }

    
    const user = await User.findOne({ email });
    if (!user) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    
    const isMatch = await user.comparePassword(password);
    if (!isMatch) {
      return res.status(401).json({ message: 'Invalid credentials' });
    }

    
    const jwtSecret = process.env.JWT_SECRET;
    if (!jwtSecret) {
      throw new Error('JWT_SECRET is not defined in .env file');
    }

    const token = jwt.sign(
      { userId: user._id }, 
      jwtSecret,            
      { expiresIn: '1d' }  
    );

    
    res.status(200).json({
      message: 'Login successful',
      token,
      userId: user._id,
      email: user.email,
    });

  } catch (error) {
    next(error); 
  }
}; 


export const forgotPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { email } = req.body;
    const user = await User.findOne({ email });

    if (!user) {
      return res.status(200).json({ message: 'If a user with that email exists, a reset link has been sent.' });
    }

    
    const resetToken = crypto.randomBytes(32).toString('hex');

    
    user.resetPasswordToken = crypto
      .createHash('sha256')
      .update(resetToken)
      .digest('hex');
    
    
    user.resetPasswordExpires = new Date(Date.now() + 10 * 60 * 1000); 

    await user.save();

    
    console.log('--- PASSWORD RESET ---');
    console.log('Use this token to reset your password:');
    console.log(resetToken);
    console.log('---------------------');

    res.status(200).json({ message: 'Password reset token generated. Check console.' });

  } catch (error) {
    next(error);
  }
};


export const resetPassword = async (req: Request, res: Response, next: NextFunction) => {
  try {
    const { token } = req.params;
    const { newPassword } = req.body;

    if (!newPassword) {
      return res.status(400).json({ message: 'New password is required' });
    }

    
    const hashedToken = crypto
      .createHash('sha256')
      .update(token)
      .digest('hex');

    
    const user = await User.findOne({
      resetPasswordToken: hashedToken,
      resetPasswordExpires: { $gt: Date.now() }, 
    });

    if (!user) {
      return res.status(400).json({ message: 'Token is invalid or has expired' });
    }

    
    user.passwordHash = await hash(newPassword, 12);
    
    
    user.resetPasswordToken = undefined;
    user.resetPasswordExpires = undefined;

    await user.save();

    res.status(200).json({ message: 'Password has been reset successfully' });

  } catch (error) {
    next(error);
  }
}; 