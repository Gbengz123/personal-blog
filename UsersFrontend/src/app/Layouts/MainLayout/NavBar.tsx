import { useState, useEffect } from 'react';
import { useTheme } from '../../../shared/theme/useTheme';
import { useAuth } from '../../../shared/auth/useAuth';
import { Link } from 'react-router-dom';
import Button from '../../../shared/components/ui/Button';
import UserMenu from '../../../shared/components/ui/UserMenu';
import Avatar from '../../../shared/components/ui/Avatar';
import getInitials from '../../../shared/utils/getInitials';
import { Pen, Sun, Moon, X, Menu, LayoutDashboard, LogOut } from 'lucide-react';
import { cn } from '../../../shared/utils/cn';

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { theme, setTheme } = useTheme();
  const { user, logout } = useAuth();

  useEffect(() => {
    const el = document.getElementById('pub-scroll');
    if (!el) return;
    const handler = () => setScrolled(el.scrollTop > 20);
    el.addEventListener('scroll', handler);
    return () => el.removeEventListener('scroll', handler);
  }, []);

  return (
    <nav
      className={cn(
        'sticky top-0 z-50 bg-background transition-all duration-300',
        scrolled
          ? 'border-b border-border shadow-sm'
          : 'border-b border-transparent'
      )}
    >
      <div className="mx-auto flex h-16 max-w-6xl items-center justify-between px-4 sm:px-6">
        {/* Logo */}
        <Link to="/" className="group flex cursor-pointer items-center gap-2">
          <div className="flex size-8 items-center justify-center rounded-lg bg-accent">
            <Pen size={16} className="text-white" />
          </div>
          <span
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-xl font-semibold text-foreground"
          >
            DBlog
          </span>
        </Link>

        {/* Desktop nav links */}
        <div className="hidden items-center gap-6 md:flex">
          <Link
            to="/"
            className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Blog
          </Link>
          <Link
            to=""
            className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            About
          </Link>
          <Link
            to=""
            className="cursor-pointer text-sm text-muted-foreground transition-colors hover:text-foreground"
          >
            Newsletter
          </Link>
        </div>

        {/* Right actions */}
        <div className="flex items-center gap-1">
          {/* Theme toggle */}
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>

          {/* Auth state */}
          {user ? (
            <UserMenu />
          ) : (
            <div className="hidden items-center gap-2 md:flex">
              <Link to="/auth/login">
                <Button variant="ghost" size="sm">
                  Sign In
                </Button>
              </Link>
              <Link to="/auth/sign-up">
                <Button variant="accent" size="sm">
                  Get Started
                </Button>
              </Link>
            </div>
          )}

          {/* Mobile hamburger */}
          <button
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg transition-all hover:bg-secondary md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>

      {/* Mobile menu */}
      {menuOpen && (
        <div className="flex flex-col gap-1 border-t border-border bg-card p-3 md:hidden">
          <Link
            to="/"
            onClick={() => setMenuOpen(false)}
            className="cursor-pointer rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
          >
            Blog
          </Link>
          <Link
            to=""
            className="cursor-pointer rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
          >
            About
          </Link>
          <Link
            to=""
            className="cursor-pointer rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
          >
            Newsletter
          </Link>

          {user ? (
            <div className="mt-1 space-y-1 border-t border-border pt-2">
              <div className="flex items-center gap-2.5 px-3 py-2">
                <Avatar
                  initials={getInitials(
                    user.role === 'user' ? user.username : user.fullName
                  )}
                  size="sm"
                  color="accent"
                />
                <div className="min-w-0">
                  <p className="truncate text-sm font-medium text-foreground">
                    {user.role === 'user' ? user.username : user.fullName}
                  </p>
                </div>
              </div>
              {user.role === 'admin' && (
                <Link
                  to="/dashboard"
                  onClick={() => setMenuOpen(false)}
                  className="flex cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-foreground transition-colors hover:bg-secondary"
                >
                  <LayoutDashboard
                    size={14}
                    className="text-muted-foreground"
                  />
                  Dashboard
                </Link>
              )}
              <button
                onClick={() => {
                  setMenuOpen(false);
                  logout();
                }}
                className="flex w-full cursor-pointer items-center gap-2.5 rounded-lg px-3 py-2 text-sm text-destructive transition-colors hover:bg-destructive/8"
              >
                <LogOut size={14} />
                Sign out
              </button>
            </div>
          ) : (
            <div className="mt-1 flex gap-2 border-t border-border pt-3">
              <Button
                variant="secondary"
                size="sm"
                onClick={() => setMenuOpen(false)}
                className="flex-1"
              >
                <Link to="/auth/login">Sign In</Link>
              </Button>
              <Button
                variant="accent"
                size="sm"
                onClick={() => setMenuOpen(false)}
                className="flex-1"
              >
                <Link to="/auth/sign-up">Get Started</Link>
              </Button>
            </div>
          )}
        </div>
      )}
    </nav>
  );
}

export default NavBar;
