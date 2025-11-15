import { createBrowserRouter, RouterProvider } from 'react-router-dom';
import ResetPasswordPage from './pages/ResetPasswordPage';
import Layout from './components/Layout';
import ProtectedRoute from './components/ProtectedRoute';
import ForgotPasswordPage from './pages/ForgotPasswordPage';

import LoginPage from './pages/LoginPage';
import SignupPage from './pages/SignupPage';
import DashboardPage from './pages/DashboardPage';


const router = createBrowserRouter([
  {
    path: '/',
    element: <Layout />, 
    children: [
     
      {
        element: <ProtectedRoute />,
        children: [
          {
            index: true,
            element: <DashboardPage />,
          },
          
        ],
      },

      {
        path: 'login',
        element: <LoginPage />,
      },
      {
        path: 'signup',
        element: <SignupPage />,
      },
      { 
        path: 'forgot-password',
        element: <ForgotPasswordPage />,
      },
    
       {
       path: 'reset-password/:token',
       element: <ResetPasswordPage />,
      },
    ],
  },
]);

function App() {

  return <RouterProvider router={router} />;
}

export default App;