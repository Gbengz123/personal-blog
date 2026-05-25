import { Outlet } from 'react-router-dom';
import { Pen } from 'lucide-react';

function AuthLayout() {
  return (
    <div className="min-h-screen bg-background flex flex-col items-center justify-center px-4 py-12">
      {/* Icon */}
      <div className="w-14 h-14 bg-primary rounded-[14px] flex items-center justify-center mb-5">
        <Pen className="w-6 h-6 text-white"></Pen>
      </div>

      {/* Heading */}
      <h1 className="text-text-primary text-2xl font-bold font-serif mb-1">
        Admin
      </h1>
      <p className="text-text-secondary text-sm mb-7">
        Content management portal
      </p>
      <Outlet />
      <p className="text-text-secondary text-sm mt-6">
        Restricted access. Authorized personnel only.
      </p>
    </div>
  );
}

export default AuthLayout;
