import axios from 'axios';
import { useAuthStore } from '../store/auth.store';

// 1. Create a new Axios instance with a base URL
const apiClient = axios.create({
  baseURL: 'http://localhost:3001/api', // Your backend API URL
});

// 2. Use an interceptor to add the auth token to every request
apiClient.interceptors.request.use(
  (config) => {
    // Get the token from the Zustand store
    const token = useAuthStore.getState().token;

    if (token) {
      // Add the token to the Authorization header
      config.headers['Authorization'] = `Bearer ${token}`;
    }
    return config;
  },
  (error) => {
    return Promise.reject(error);
  }
);

export default apiClient;