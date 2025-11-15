import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { type TLoginSchema, loginSchema } from '../lib/validators.ts';
import apiClient from '../lib/api.ts'; 
import { useNavigate } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';

const LoginPage = () => {
  const navigate = useNavigate();
  const loginAction = useAuthStore((state) => state.login);

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<TLoginSchema>({
    resolver: zodResolver(loginSchema),
  });

  const onSubmit = async (data: TLoginSchema) => {
    try {
      const response = await apiClient.post('/auth/login', data);
      const { token } = response.data;

      loginAction(token); 
      navigate('/'); 

    } catch (error: any) {
      if (error.response && error.response.data && error.response.data.message) {
        setError('root', {
          message: error.response.data.message,
        });
      } else {
        setError('root', {
          message: 'An unknown error occurred. Please try again.',
        });
      }
    }
  };

  return (
    
    <div className="form-container">
      <form
        onSubmit={handleSubmit(onSubmit)}
        
      >
        <h2>Login</h2>
        
        <div>
          <label htmlFor="email">Email</label>
          <input
            {...register('email')}
            type="email"
            id="email"
            placeholder="name@example.com"
          />
          {errors.email && (
            <p>{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            {...register('password')}
            type="password"
            id="password"
            placeholder="Your password"
          />
          {errors.password && (
            <p>{errors.password.message}</p>
          )}
        </div>

        {errors.root && (
          <p>{errors.root.message}</p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Logging in...' : 'Login'}
        </button>
      </form>
    </div> 
  );
};

export default LoginPage;