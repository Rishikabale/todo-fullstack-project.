import { Navigate, Outlet } from 'react-router-dom';
import { useAuthStore } from '../store/auth.store';

const ProtectedRoute = () => {
  // 1. Get the authentication status from our Zustand store
  const isAuthenticated = useAuthStore((state) => state.isAuthenticated);

  // 2. Check the status
  if (!isAuthenticated) {
    // 3. If not logged in, redirect them to the login page
    return <Navigate to="/login" replace />;
  }

  // 4. If they are logged in, show the child component (e.g., DashboardPage)
  // The <Outlet /> component is a placeholder for the child route.
  return <Outlet />;
};

export default ProtectedRoute;