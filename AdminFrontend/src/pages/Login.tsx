import AuthLayout from '../layouts/AuthLayout';
import { Outlet } from 'react-router-dom';

function Login() {
  return (
    <AuthLayout>
      <Outlet />
    </AuthLayout>
  );
}

export default Login;
