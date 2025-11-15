import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type TResetPasswordSchema, resetPasswordSchema } from '../lib/validators';
import apiClient from '../lib/api';
import { useState } from 'react';
import { useNavigate, useParams } from 'react-router-dom';

const ResetPasswordPage = () => {
  const [isSuccess, setIsSuccess] = useState(false);
  const navigate = useNavigate();

  
  const { token } = useParams<{ token: string }>();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<TResetPasswordSchema>({
    resolver: zodResolver(resetPasswordSchema),
  });

  const onSubmit = async (data: TResetPasswordSchema) => {
    try {
      
      await apiClient.post(`/auth/reset-password/${token}`, {
        newPassword: data.newPassword,
      });

      
      setIsSuccess(true);

      
      setTimeout(() => {
        navigate('/login');
      }, 3000); 

    } catch (error: any) {
      
      if (error.response && error.response.data && error.response.data.message) {
        setError('root', { message: error.response.data.message });
      } else {
        setError('root', { message: 'An unknown error occurred' });
      }
    }
  };

  
  if (isSuccess) {
    return (
      <div>
        <h2>Password Reset Successful</h2>
        <p>Your password has been updated. Redirecting you to the login page...</p>
      </div>
    );
  }

  
  return (
    <form
      onSubmit={handleSubmit(onSubmit)}
      style={{ display: 'flex', flexDirection: 'column', gap: '1rem', width: '300px' }}
    >
      <h2>Reset Your Password</h2>
      <p>Enter your new password below.</p>

      <div>
        <label htmlFor="newPassword">New Password</label>
        <input
          {...register('newPassword')}
          type="password"
          id="newPassword"
          placeholder="Your new password"
        />
        {errors.newPassword && (
          <p style={{ color: 'red' }}>{errors.newPassword.message}</p>
        )}
      </div>

      {errors.root && (
        <p style={{ color: 'red' }}>{errors.root.message}</p>
      )}

      <button type="submit" disabled={isSubmitting}>
        {isSubmitting ? 'Saving...' : 'Set New Password'}
      </button>
    </form>
  );
};

export default ResetPasswordPage;