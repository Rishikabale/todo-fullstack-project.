import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import {type TForgotPasswordSchema, forgotPasswordSchema } from '../lib/validators';
import apiClient from '../lib/api';
import { useState } from 'react';

const ForgotPasswordPage = () => {
  
  const [isSuccess, setIsSuccess] = useState(false);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<TForgotPasswordSchema>({
    resolver: zodResolver(forgotPasswordSchema),
  });

  const onSubmit = async (data: TForgotPasswordSchema) => {
    try {
      
      await apiClient.post('/auth/forgot-password', data);

      
      setIsSuccess(true);

    } catch (error) {
      setError('root', { message: 'An unknown error occurred' });
    }
  };

  
  if (isSuccess) {
    return (
      <div>
        <h2>Check your console</h2>
        <p>If an account with that email exists, a reset token has been logged to your backend console.</p>
      </div>
    );
  }

  
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}
    >
      <h2>Forgot Password</h2>
      <p>Enter your email, and we'll log a reset token to the backend console.</p>

      <div>
        <label htmlFor="email">Email</label>
        <input
          {...register('email')}
          type="email"
          id="email"
          placeholder="name@example.com"
        />
        {errors.email && (
          <p style={{ color: 'red' }}>{errors.email.message}</p>
        )}
      </div>

      {errors.root && (
        <p style={{ color: 'red' }}>{errors.root.message}</p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Sending...' : 'Get Reset Token'}
      </button>
    </form>
  );
};

export default ForgotPasswordPage;