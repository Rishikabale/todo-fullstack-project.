import { useForm } from 'react-hook-form';
import { zodResolver } from '@hookform/resolvers/zod';
import { signupSchema } from "../lib/validators.ts";
import type { TSignupSchema } from "../lib/validators.ts";
 
import axios from 'axios';
import { useNavigate } from 'react-router-dom';

const SignupPage = () => {
  const navigate = useNavigate();

  const {
    register,
    handleSubmit,
    formState: { errors, isSubmitting },
    setError,
  } = useForm<TSignupSchema>({
    resolver: zodResolver(signupSchema), 
  });

  
  const onSubmit = async (data: TSignupSchema) => {
    try {
      
      await axios.post('http://localhost:3001/api/auth/signup', data);

      
      navigate('/login');
      
    } catch (error) {
      
      if (axios.isAxiosError(error) && error.response?.data?.message) {
        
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
        <h2>Create Account</h2>
        
        <div>
          <label htmlFor="email">Email</label>
          <input
            {...register('email')}
            
          />
          {errors.email && (
            <p>{errors.email.message}</p>
          )}
        </div>

        <div>
          <label htmlFor="password">Password</label>
          <input
            {...register('password')}
            
          />
          {errors.password && (
            <p>{errors.password.message}</p>
          )}
        </div>

        {errors.root && (
          <p>{errors.root.message}</p>
        )}

        <button type="submit" disabled={isSubmitting}>
          {isSubmitting ? 'Loading...' : 'Sign Up'}
        </button>
      </form>
    </div> 
  );
};

export default SignupPage;