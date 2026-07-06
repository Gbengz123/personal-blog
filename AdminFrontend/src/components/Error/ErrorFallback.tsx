import type { ReactNode } from 'react';
import { Link } from 'react-router-dom';
import { useTheme } from '../../hooks/useTheme';
import { Sun, Moon } from 'lucide-react';

interface ErrorFallbackProps {
  error?: Error;
  title?: string;
  description?: string;
  actions?: ReactNode;
}

export default function ErrorFallback({
  error,
  title = 'Something went wrong.',
  description = 'An unexpected error occurred. Try again, or head back to home if the problem continues.',
  actions,
}: ErrorFallbackProps) {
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
      <div className="max-w-100">
        <p className="mb-3 text-xs font-medium tracking-[0.08em] text-destructive uppercase">
          Error
        </p>

        <h1 className="mb-3 font-serif text-2xl font-medium italic">{title}</h1>

        <p className="mb-7 text-sm leading-relaxed text-muted-foreground">
          {description}
        </p>

        {error?.message && (
          <details className="mb-7 rounded-lg border border-border bg-secondary px-4 py-3 text-left">
            <summary className="cursor-pointer text-xs font-medium text-muted-foreground">
              Error details
            </summary>

            <pre className="mt-2 text-xs wrap-break-word whitespace-pre-wrap text-muted-foreground">
              {error.message}
            </pre>
          </details>
        )}

        <div className="flex items-center justify-center gap-3">
          {actions}

          <Link
            to="/"
            className="rounded-lg border border-border px-5 py-2.5 text-sm font-medium text-foreground no-underline transition-colors hover:bg-secondary"
          >
            Back to home
          </Link>
        </div>
      </div>
    </div>
  );
}
