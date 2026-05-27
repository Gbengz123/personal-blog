import DashboardLayout from '../../layouts/DashboardLayout';
import { Outlet } from 'react-router-dom';

function Dashboard() {
  return (
    <DashboardLayout>
      <Outlet />
    </DashboardLayout>
  );
}

export default Dashboard;
