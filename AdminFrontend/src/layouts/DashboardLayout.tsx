import { useOutletContext } from 'react-router-dom';
import DashboardHeader from '../components/layout/Dashboardheader';
import type { AppOutletContext } from '../app/App';

function DashboardLayout() {
  const { theme, setTheme } = useOutletContext<AppOutletContext>();

  return (
    <div className="flex w-screen">
      <DashboardHeader theme={theme} setTheme={setTheme} />
    </div>
  );
}

export default DashboardLayout;
