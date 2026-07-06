import { Link } from 'react-router-dom';
import { useTheme } from '../../shared/theme/useTheme';
import { Sun, Moon } from 'lucide-react';

export default function NotFoundPage() {
  const { theme, setTheme } = useTheme();

  return (
    <div className="relative flex min-h-screen items-center justify-center bg-background px-8 text-center text-foreground">
      <div className="absolute top-5 right-5">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
      <div className="max-w-90">
        <p className="mb-3 text-xs font-medium tracking-[0.08em] text-muted-foreground uppercase">
          404
        </p>
        <h1 className="mb-3 font-serif text-2xl font-medium italic">
          This page doesn't exist.
        </h1>
        <p className="mb-7 text-sm leading-relaxed text-muted-foreground">
          The link may be broken, or the page may have been moved.
        </p>
        <Link
          to="/"
          className="inline-block rounded-lg bg-primary px-5 py-2.5 text-sm font-medium text-primary-foreground no-underline transition-opacity hover:opacity-90"
        >
          Back to home
        </Link>
      </div>
    </div>
  );
}
