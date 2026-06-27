import { useState, useEffect } from 'react';
import { cn } from '../../../shared/utils/cn';
import { Pen, Sun, Moon, X, Menu } from 'lucide-react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../../shared/theme/useTheme';
import Button from '../../../shared/components/ui/Button';

function NavBar() {
  const [menuOpen, setMenuOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);

  const { theme, setTheme } = useTheme();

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
        <div className="flex items-center gap-2">
          <button
            onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
          >
            {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
          </button>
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
          <button
            className="flex size-9 cursor-pointer items-center justify-center rounded-lg transition-all hover:bg-secondary md:hidden"
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={20} /> : <Menu size={20} />}
          </button>
        </div>
      </div>
      {menuOpen && (
        <div className="flex flex-col gap-3 border-t border-border bg-card p-4 md:hidden">
          <Link
            to="/"
            onClick={() => {
              setMenuOpen(false);
            }}
            className="cursor-pointer py-2 text-left text-sm text-foreground"
          >
            Blog
          </Link>
          <Link
            to=""
            className="cursor-pointer py-2 text-left text-sm text-foreground"
          >
            About
          </Link>
          <Link
            to=""
            className="cursor-pointer py-2 text-left text-sm text-foreground"
          >
            Newsletter
          </Link>
          <div className="flex gap-2 border-t border-border pt-2">
            <Button
              variant="secondary"
              size="sm"
              onClick={() => {
                setMenuOpen(false);
              }}
              className="flex-1"
            >
              <Link to="/auth/login">Sign In</Link>
            </Button>

            <Button
              variant="accent"
              size="sm"
              onClick={() => {
                setMenuOpen(false);
              }}
              className="flex-1"
            >
              <Link to="/auth/sign-up">Get Started</Link>
            </Button>
          </div>
        </div>
      )}
    </nav>
  );
}

export default NavBar;
