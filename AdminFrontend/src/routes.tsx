import type { RouteObject } from 'react-router-dom';
import Posts from './pages/dashboard/page_content/Posts';
import CreatePost from './pages/dashboard/page_content/CreatePost';
import EditPost from './pages/dashboard/page_content/EditPost';
import Comments from './pages/dashboard/page_content/Comments';
import AuthPage from './pages/auth/AuthPage';
import App from './app/App';
import ProtectedRoute from './components/auth/ProtetedRoute';
import LoginForm from './pages/auth/page_content/LoginForm';
import Dashboard from './pages/dashboard/Dashboard';
import Home from './pages/dashboard/page_content/Home';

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
          { index: true, element: <Home /> },
          { path: 'posts', element: <Posts /> },
          { path: 'create-post', element: <CreatePost /> },
          { path: 'edit-post/:id', element: <EditPost /> },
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
];

export default routes;
