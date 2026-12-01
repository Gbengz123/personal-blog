import { useState, useEffect, useRef } from 'react';
import { cn } from '../../../shared/utils/cn';
import { LogOut, LayoutDashboard, ChevronDown } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useAuth } from '../../../shared/auth/useAuth';
import getInitials from '../../../shared/utils/getInitials';
import Avatar from '../../../shared/components/ui/Avatar';

function UserMenu() {
  const [open, setOpen] = useState(false);
  const ref = useRef<HTMLDivElement>(null);
  const { user, logout } = useAuth();

  // Close on outside click
  useEffect(() => {
    const handler = (e: MouseEvent) => {
      if (ref.current && !ref.current.contains(e.target as Node)) {
        setOpen(false);
      }
    };
    document.addEventListener('mousedown', handler);
    return () => document.removeEventListener('mousedown', handler);
  }, []);

  // Close on Escape
  useEffect(() => {
    const handler = (e: KeyboardEvent) => {
      if (e.key === 'Escape') setOpen(false);
    };
    document.addEventListener('keydown', handler);
    return () => document.removeEventListener('keydown', handler);
  }, []);

  if (!user) return null;

  const userName = user.role === 'user' ? user.username : user.fullName;

  return (
    <div ref={ref} className="relative">
      <button
        onClick={() => setOpen((o) => !o)}
        className="flex cursor-pointer items-center gap-2 rounded-lg px-2 py-1.5 transition-colors hover:bg-secondary"
        aria-expanded={open}
        aria-haspopup="true"
      >
        <Avatar initials={getInitials(userName)} size="sm" color="accent" />
        <span className="hidden text-sm font-medium text-foreground md:inline">
          {userName}
        </span>
        <ChevronDown
          size={14}
          className={cn(
            'hidden md:block text-muted-foreground transition-transform duration-200',
            open && 'rotate-180'
          )}
        />
      </button>

      {open && (
        <div className="absolute top-full right-0 z-50 mt-2 w-52 overflow-hidden rounded-xl border border-border bg-card shadow-lg shadow-black/5">
          {/* User info header */}
          <div className="border-b border-border px-4 py-3">
            <p className="truncate text-sm font-medium text-foreground">
              {userName}
            </p>
          </div>

          {/* Menu items */}
          <div className="p-1">
            {user.role === 'admin' && (
              <Link
                to="/dashboard"
                onClick={() => setOpen(false)}
                className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
              >
                <LayoutDashboard size={14} className="text-muted-foreground" />
                Dashboard
              </Link>
            )}

            <button
              onClick={() => {
                setOpen(false);
                logout();
              }}
              className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/8"
            >
              <LogOut size={14} />
              Sign out
            </button>
          </div>
        </div>
      )}
    </div>
  );
}

export default UserMenu;
