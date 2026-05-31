import { cn } from '../../../utils/cn';
import { NavLink } from 'react-router-dom';
import type { Dispatch } from 'react';
import {
  LayoutDashboard,
  FileText,
  PlusCircle,
  MessageSquare,
  Settings,
  Pen,
  LogOut,
  ChevronRight,
  ChevronLeft,
} from 'lucide-react';
import { useAuth } from '../../../context/auth/AuthContext';

interface AdminSidebarProps {
  collapsed: boolean;
  setCollapsed: (v: boolean) => void;
  SetMobileMenuOpen: Dispatch<React.SetStateAction<boolean>>;
}

function DashboardSidebar({
  collapsed,
  setCollapsed,
  SetMobileMenuOpen,
}: AdminSidebarProps) {
  const nav = [
    {
      label: 'Dashboard',
      route: '/',
      icon: <LayoutDashboard size={18} />,
    },
    {
      label: 'All Posts',
      route: '/posts',
      icon: <FileText size={18} />,
    },
    {
      label: 'New Post',
      route: '/create-post',
      icon: <PlusCircle size={18} />,
    },
    {
      label: 'Comments',
      route: '/comments',
      icon: <MessageSquare size={18} />,
      badge: 4,
    },
  ];
  const bottom = [{ label: 'Settings', icon: <Settings size={18} /> }];

  const { logout } = useAuth();

  return (
    <aside
      className={cn(
        'bg-sidebar h-screen border-r border-sidebar-border flex flex-col shrink-0 transition-all duration-300',
        collapsed ? 'w-16' : 'w-56'
      )}
    >
      {/* Logo */}
      <div
        className={cn(
          'flex items-center h-16 border-b border-sidebar-border px-4',
          collapsed ? 'justify-center' : 'gap-3'
        )}
      >
        <div className="w-8 h-8 bg-accent rounded-lg flex items-center justify-center shrink-0">
          <Pen size={15} className="text-white" />
        </div>
        {!collapsed && (
          <div>
            <div
              style={{ fontFamily: 'var(--font-serif)' }}
              className="text-sm font-bold text-sidebar-foreground"
            >
              DBlog
            </div>
            <div className="text-xs text-sidebar-foreground/40">
              Admin Panel
            </div>
          </div>
        )}
      </div>

      {/* Nav */}
      <nav className="flex-1 py-4 px-2 space-y-0.5">
        {nav.map((item) => (
          <NavLink
            key={item.label}
            to={item.route}
            onClick={() => SetMobileMenuOpen(false)}
          >
            {({ isActive }) => (
              <div
                key={item.label}
                className={cn(
                  'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm transition-all cursor-pointer group',
                  isActive
                    ? 'bg-sidebar-accent text-sidebar-foreground font-medium'
                    : 'text-sidebar-foreground/60 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground',
                  collapsed && 'justify-center'
                )}
              >
                <span
                  className={cn(
                    isActive
                      ? 'text-accent'
                      : 'text-sidebar-foreground/40 group-hover:text-sidebar-foreground/60'
                  )}
                >
                  {item.icon}
                </span>

                {!collapsed && (
                  <span className="flex-1 text-left">{item.label}</span>
                )}
                {!collapsed && item.badge && (
                  <span className="bg-accent text-white text-xs font-bold w-5 h-5 rounded-full flex items-center justify-center">
                    {item.badge}
                  </span>
                )}
              </div>
            )}
          </NavLink>
        ))}
      </nav>

      {/* Bottom */}
      <div className="py-4 px-2 border-t border-sidebar-border space-y-0.5">
        {bottom.map((item, i) => (
          <button
            key={i}
            className={cn(
              'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-sidebar-foreground/40 hover:bg-sidebar-accent/60 hover:text-sidebar-foreground transition-all cursor-pointer',
              collapsed && 'justify-center'
            )}
          >
            {item.icon}
            {!collapsed && <span>{item.label}</span>}
          </button>
        ))}
        <button
          onClick={() => logout()}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2.5 rounded-lg text-sm text-red-400 hover:bg-red-50 dark:hover:bg-red-900/20 hover:text-red-600 transition-all cursor-pointer',
            collapsed && 'justify-center'
          )}
        >
          <LogOut size={18} />
          {!collapsed && <span>Sign out</span>}
        </button>
        {/* Collapse toggle */}
        <button
          onClick={() => setCollapsed(!collapsed)}
          className={cn(
            'w-full flex items-center gap-3 px-3 py-2 rounded-lg text-xs text-sidebar-foreground/30 hover:text-sidebar-foreground/60 transition-all cursor-pointer',
            collapsed ? 'justify-center' : ''
          )}
        >
          {collapsed ? (
            <ChevronRight size={14} />
          ) : (
            <>
              <ChevronLeft size={14} />
              <span>Collapse</span>
            </>
          )}
        </button>
      </div>
    </aside>
  );
}

export default DashboardSidebar;
