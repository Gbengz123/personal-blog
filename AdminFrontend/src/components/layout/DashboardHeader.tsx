import { Bell, Moon } from 'lucide-react';
import type { Theme } from '../../utils/theme';
import { Sun } from 'lucide-react';

interface DashboardHeaderProps {
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
}

function DashboardHeader({ theme, setTheme }: DashboardHeaderProps) {
  return (
    <header className="h-16 bg-background border-b border-border flex items-center px-6 gap-4 w-full flex-shrink-0">
      <div className="flex-1">
        <h1 className="text-text-primary font-semibold">Dashboard</h1>
      </div>
      <div className="flex items-center gap-2">
        <button className="relative w-9 h-9 flex items-center justify-center rounded-lg text-text-primary hover:text-foreground hover:bg-secondary transition-all cursor-pointer">
          <Bell className="w-5 h-5" />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-primary rounded-full"></span>
        </button>
        <button
          className="w-9 h-9 flex items-center justify-center rounded-lg text-text-primary hover:text-foreground hover:bg-secondary transition-all cursor-pointer"
          onClick={() => {
            setTheme(theme === 'dark' ? 'light' : 'dark');
          }}
        >
          {theme === 'dark' ? <Moon /> : <Sun />}
        </button>
        <div className="flex items-center gap-2 pl-2 border-l border-border ml-1">
          <div className="rounded-full flex items-center justify-center font-semibold flex-shrink-0 w-7 h-7 text-xs bg-primary text-text-primary">
            SC
          </div>
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-text-primary">Sarah Chen</p>
            <p className="text-xs text-text-secondary">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashboardHeader;
