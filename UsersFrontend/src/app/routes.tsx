import type { RouteObject } from 'react-router-dom';
import App from './App';
import HomePage from './pages/HomePage';
import PostPage from './pages/PostPage';
import { Navigate } from 'react-router-dom';
import { AuthLayout, LoginPage, SignUpPage, ForgotPWPage } from './pages/Auth';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        index: true,
        element: <HomePage />,
      },
      {
        path: 'posts/:id',
        element: <PostPage />,
      },
      {
        path: 'auth',
        element: <AuthLayout />,
        children: [
          {
            index: true,
            element: <Navigate to="login" replace />,
          },
          {
            path: 'login',
            element: <LoginPage />,
          },
          {
            path: 'sign-up',
            element: <SignUpPage />,
          },
          {
            path: 'forgot',
            element: <ForgotPWPage />,
          },
        ],
      },
    ],
  },
];

export default routes;
