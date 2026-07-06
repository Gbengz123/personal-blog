import type { RouteObject } from 'react-router-dom';
import Posts from './pages/dashboard/page_content/Posts';
import Comments from './pages/dashboard/page_content/Comments';
import AuthPage from './pages/auth/AuthPage';
import App from './app/App';
import ProtectedRoute from './components/auth/ProtetedRoute';
import LoginForm from './pages/auth/page_content/LoginForm';
import Dashboard from './pages/dashboard/Dashboard';
import Home from './pages/dashboard/page_content/Home';
import PostEditor from './pages/dashboard/page_content/EditPostPage';
import { RouteErrorBoundary } from './components/Error';
import NotFoundPage from './pages/NotFoundPage';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    errorElement: <RouteErrorBoundary />,
    children: [
      {
        path: '',
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
        children: [
          { index: true, element: <Home /> },
          { path: 'posts', element: <Posts /> },
          {
            path: 'create-post',
            element: <PostEditor mode={'create'} key={'create'} />,
          },
          {
            path: 'edit-post/:id',
            element: <PostEditor mode={'edit'} key={'edit'} />,
          },
          { path: 'comments', element: <Comments /> },
        ],
      },
      {
        path: '/login',
        element: <AuthPage />,
        children: [{ path: '', index: true, element: <LoginForm /> }],
      },
    ],
  },
  { path: '*', element: <NotFoundPage /> },
];

export default routes;
