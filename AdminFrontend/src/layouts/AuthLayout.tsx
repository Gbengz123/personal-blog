import { Pen } from 'lucide-react';
import { useOutletContext } from 'react-router-dom';
import type { AppOutletContext } from '../app/App';
import { Moon, Sun } from 'lucide-react';

function AuthLayout({ children }: { children: React.ReactNode }) {
  const { theme, setTheme } = useOutletContext<AppOutletContext>();
  return (
    <div className="min-h-screen bg-background flex items-center justify-center p-6 relative overflow-hidden">
      <div
        className="absolute inset-0 opacity-5"
        style={{
          backgroundImage:
            'radial-gradient(circle at 30% 70%, #D4745A 0%, transparent 60%), radial-gradient(circle at 70% 30%, #7BAFC8 0%, transparent 60%)',
        }}
      />
      <button
        onClick={() => {
          setTheme(theme === 'dark' ? 'light' : 'dark');
        }}
        className="absolute top-4 right-4 w-9 h-9 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer"
      >
        {theme === 'dark' ? <Moon /> : <Sun />}
      </button>
      <div className="relative z-10 w-full max-w-sm">
        <div className="text-center mb-8">
          <div className="w-12 h-12 bg-accent rounded-xl flex items-center justify-center mx-auto mb-4">
            <Pen size={22} className="text-accent-foreground" />
          </div>
          <h1
            style={{ fontFamily: 'var(--font-serif)' }}
            className="text-2xl font-bold text-primary mb-1"
          >
            DBlog Admin
          </h1>
          <p className="text-muted-foreground text-sm">
            Content management portal
          </p>
        </div>
        <div className="bg-card backdrop-blur-sm border border-background-foreground rounded-2xl p-8">
          {children}
        </div>
        <p className="text-center text-xs text-muted-foreground mt-6">
          Restricted access. Authorized personnel only.
        </p>
      </div>
    </div>
  );
}

export default AuthLayout;
