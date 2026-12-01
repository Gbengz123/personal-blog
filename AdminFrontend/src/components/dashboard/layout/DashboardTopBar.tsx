import { Bell, Moon, Sun } from 'lucide-react';
import type { Theme } from '../../../utils/theme';
import type { Dispatch } from 'react';
import { Menu } from 'lucide-react';
import Avatar from '../../ui/Avatar';
import { useAuth } from '../../../context/auth/AuthContext';
import getInitials from '../../../utils/getInitials';
import type { Admin } from '../../../types/userTypes';

interface DashboardTopBarProps {
  theme: Theme;
  setTheme: (newTheme: Theme) => void;
  SetMobileMenuOpen: Dispatch<React.SetStateAction<boolean>>;
}

function DashBoardTopbar({
  theme,
  setTheme,
  SetMobileMenuOpen,
}: DashboardTopBarProps) {
  const { user } = useAuth();
  const admin = user as Admin;

  return (
    <header className="h-16 bg-background border-b border-border flex items-center px-6 gap-4 shrink-0">
      <div className="flex-1 flex gap-2">
        <button
          onClick={() => SetMobileMenuOpen(true)}
          className="md:hidden block cursor-pointer text-muted-foreground hover:text-foreground"
        >
          <Menu size={20} />
        </button>
        <h1 className="text-base font-semibold text-foreground">Dashboard</h1>
      </div>
      <div className="flex items-center gap-2">
        <button className="hidden md:flex relative w-9 h-9 items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer">
          <Bell size={18} />
          <span className="absolute top-1.5 right-1.5 w-2 h-2 bg-accent rounded-full" />
        </button>
        <button
          onClick={() => setTheme(theme === 'dark' ? 'light' : 'dark')}
          className="w-9 h-9 flex items-center justify-center rounded-lg text-muted-foreground hover:text-foreground hover:bg-secondary transition-all cursor-pointer"
        >
          {theme === 'dark' ? <Sun size={18} /> : <Moon size={18} />}
        </button>
        <div className="hidden md:flex items-center gap-2 pl-2 border-l border-border ml-1">
          <Avatar
            initials={getInitials(admin.fullName)}
            size="sm"
            color="accent"
          />
          <div className="hidden sm:block">
            <p className="text-xs font-semibold text-foreground">
              {admin.fullName}
            </p>
            <p className="text-xs text-muted-foreground">Administrator</p>
          </div>
        </div>
      </div>
    </header>
  );
}

export default DashBoardTopbar;
