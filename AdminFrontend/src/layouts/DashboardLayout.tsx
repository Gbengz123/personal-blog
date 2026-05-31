import { useOutletContext } from 'react-router-dom';
import DashboardTopBar from '../components/dashboard/layout/DashboardTopBar';
import DashboardSidebar from '../components/dashboard/layout/DashboardSideBar';
import { cn } from '../utils/cn';
import { useState } from 'react';
import type { AppOutletContext } from '../app/App';

function DashboardLayout({ children }: { children: React.ReactNode }) {
  const [collapsed, setCollapsed] = useState(false);
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);

  const { theme, setTheme } = useOutletContext<AppOutletContext>();
  return (
    <div className="flex h-screen overflow-hidden bg-background">
      {/* Mobile overlay */}
      {mobileMenuOpen && (
        <div
          className="md:hidden fixed inset-0 z-40 bg-black/40"
          onClick={() => setMobileMenuOpen(false)}
        />
      )}
      {/* Sidebar — hidden on mobile unless open */}
      <div
        className={cn(
          'md:relative fixed inset-y-0 z-50 transition-transform duration-300 md:translate-x-0',
          mobileMenuOpen ? 'translate-x-0' : '-translate-x-full'
        )}
      >
        <DashboardSidebar
          collapsed={collapsed}
          setCollapsed={setCollapsed}
          SetMobileMenuOpen={setMobileMenuOpen}
        />
      </div>
      <div className="flex-1 flex flex-col min-w-0 overflow-hidden">
        <DashboardTopBar
          theme={theme}
          setTheme={setTheme}
          SetMobileMenuOpen={setMobileMenuOpen}
        />
        <main className="flex-1 overflow-y-auto bg-background">{children}</main>
      </div>
    </div>
  );
}

export default DashboardLayout;
