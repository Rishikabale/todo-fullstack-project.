import { z } from 'zod';

export const signupSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
  password: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
});
export const loginSchema = z.object({
  email: z.string().email(),
  password: z.string().min(1, { message: 'Password is required' }),
});
export const newTodoSchema = z.object({
  title: z.string().min(1, { message: 'Title is required' }),
});
export const forgotPasswordSchema = z.object({
  email: z.string().email({ message: 'Invalid email address' }),
});

export const resetPasswordSchema = z.object({
  newPassword: z
    .string()
    .min(6, { message: 'Password must be at least 6 characters' }),
});

export type TResetPasswordSchema = z.infer<typeof resetPasswordSchema>;
export type TForgotPasswordSchema = z.infer<typeof forgotPasswordSchema>;

export type TNewTodoSchema = z.infer<typeof newTodoSchema>;
export type TLoginSchema = z.infer<typeof loginSchema>;

export type TSignupSchema = z.infer<typeof signupSchema>;