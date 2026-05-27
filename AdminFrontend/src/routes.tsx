import type { RouteObject } from 'react-router-dom';
import Posts from './pages/dashboard/posts/Posts';
import CreatePost from './pages/dashboard/posts/CreatePost';
import EditPost from './pages/dashboard/posts/EditPost';
import Comments from './pages/dashboard/comments/Comments';
import Login from './pages/Login';
import App from './app/App';
import ProtectedRoute from './components/auth/ProtetedRoute';
import LoginForm from './components/auth/LoginForm';
import Dashboard from './pages/dashboard/Dashboard';

const routes: RouteObject[] = [
  {
    path: '/',
    element: <App />,
    children: [
      {
        path: '',
        element: (
          <ProtectedRoute>
            <Dashboard />
          </ProtectedRoute>
        ),
        children: [
          { path: 'posts', index: true, element: <Posts /> },
          { path: 'create-post', element: <CreatePost /> },
          { path: 'edit-post/:id', element: <EditPost /> },
          { path: 'comments', element: <Comments /> },
        ],
      },
      {
        path: '/login',
        element: <Login />,
        children: [{ path: '', index: true, element: <LoginForm /> }],
      },
    ],
  },
];

export default routes;
