import DashboardLayout from '../../layouts/DashboardLayout';
import { Outlet } from 'react-router-dom';
import { Toaster } from 'sonner';
import { dismissPostErrorToasts } from '../../lib/toast/PostToast';
import { useEffect } from 'react';
import { useLocation } from 'react-router-dom';

// Clear post error toast on route change
function RouteToastCleanup() {
  const location = useLocation();

  useEffect(() => {
    dismissPostErrorToasts();
  }, [location.pathname]);

  return null;
}

function Dashboard() {
  return (
    <DashboardLayout>
      <Toaster id="editor" position="bottom-right" expand visibleToasts={3} />
      <RouteToastCleanup />
      <Outlet />
    </DashboardLayout>
  );
}

export default Dashboard;
