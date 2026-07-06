import { Pen } from 'lucide-react';
import { Outlet } from 'react-router-dom';
import { Sun, Moon } from 'lucide-react';
import { useTheme } from '../../../shared/theme/useTheme';

function AuthLayout() {
  const {theme, setTheme} = useTheme()

  return (
    <div className="relative flex min-h-screen flex-1 bg-background">
      <div className="absolute top-5 right-5">
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="flex size-9 cursor-pointer items-center justify-center rounded-lg text-muted-foreground transition-all hover:bg-secondary hover:text-foreground"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
      </div>
      {/* Left decorative panel */}
      <div className="relative hidden flex-col justify-between overflow-hidden border-r border-border bg-sidebar p-12 lg:flex lg:w-2/5">
        {/* Subtle warm texture */}
        <div
          className="absolute inset-0 opacity-[0.035] dark:opacity-[0.06]"
          style={{
            backgroundImage:
              'radial-gradient(ellipse at 15% 85%, var(--accent) 0%, transparent 55%), radial-gradient(ellipse at 85% 10%, var(--chart-2) 0%, transparent 55%)',
          }}
        />

        {/* Grid dot texture */}
        <div
          className="absolute inset-0 opacity-[0.025]"
          style={{
            backgroundImage:
              'radial-gradient(circle, var(--foreground) 1px, transparent 1px)',
            backgroundSize: '24px 24px',
          }}
        />

        {/* Logo */}
        <div className="relative z-10 flex items-center gap-2.5">
          <div className="flex size-8 items-center justify-center rounded-lg bg-accent shadow-sm">
            <Pen size={15} className="text-white" />
          </div>
          <span
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-xl font-semibold text-foreground"
          >
            DBlog
          </span>
        </div>

        {/* Quote */}
        <div className="relative z-10 space-y-4">
          <div className="h-px w-8 bg-accent" />
          <blockquote
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-xl leading-relaxed text-foreground/80 italic"
          >
            "The first draft of anything is garbage."
          </blockquote>
          <cite className="block text-sm text-muted-foreground not-italic">
            — Ernest Hemingway
          </cite>
        </div>

        {/* Footer */}
        <div className="relative z-10 text-xs text-muted-foreground/50">
          © 2026 DBlog
        </div>
      </div>

      {/* Right form panel */}
      <div className="flex flex-1 items-center justify-center px-6 py-12">
        <div className="w-full max-w-sm">
          <div className="mb-8">
            {/* Mobile logo */}
            <div className="mb-8 flex items-center gap-2.5 lg:hidden">
              <div className="flex size-8 items-center justify-center rounded-lg bg-accent shadow-sm">
                <Pen size={15} className="text-white" />
              </div>
              <span
                style={{ fontFamily: 'var(--font-serif)' }}
                className="text-xl font-semibold text-foreground"
              >
                Folio
              </span>
            </div>
          </div>

          <Outlet />
        </div>
      </div>
    </div>
  );
}

export default AuthLayout;
