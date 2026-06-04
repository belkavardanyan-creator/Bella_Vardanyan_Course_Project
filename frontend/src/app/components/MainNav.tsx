import { Bell, LogOut, MessageSquare } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Logo } from './Logo';

export type NavPage = 'home' | 'about' | 'jobs' | 'events' | 'profile' | 'settings';

interface MainNavProps {
  currentPage: NavPage;
  onNavigate: (page: NavPage) => void;
  onLogout: () => void;
  onToggleNotifications?: () => void;
  onToggleMessaging?: () => void;
}

const navItems: { id: NavPage; label: string }[] = [
  { id: 'home', label: 'Home' },
  { id: 'about', label: 'About Us' },
  { id: 'jobs', label: 'Jobs' },
  { id: 'events', label: 'Events' },
  { id: 'profile', label: 'My Profile' },
  { id: 'settings', label: 'Settings' },
];

export function MainNav({
  currentPage,
  onNavigate,
  onLogout,
  onToggleNotifications,
  onToggleMessaging,
}: MainNavProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-3">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-6 min-w-0">
            <button
              onClick={() => onNavigate('home')}
              className="flex items-center gap-3 transition-opacity hover:opacity-90 shrink-0"
            >
              <Logo className="w-12 h-12" />
              <span className="text-2xl font-bold tracking-tight" style={{ color: '#2e4556' }}>
                ProConnect
              </span>
            </button>
            <nav className="hidden lg:flex items-center gap-1">
              {navItems.map((item) => (
                <button
                  key={item.id}
                  onClick={() => onNavigate(item.id)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === item.id
                      ? 'text-white'
                      : 'text-slate-600 hover:bg-slate-100'
                  }`}
                  style={currentPage === item.id ? { backgroundColor: '#2e4556' } : undefined}
                >
                  {item.label}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-1 shrink-0">
            <select
              className="lg:hidden border border-slate-200 rounded-lg px-2 py-1 text-sm"
              value={currentPage}
              onChange={(e) => onNavigate(e.target.value as NavPage)}
            >
              {navItems.map((item) => (
                <option key={item.id} value={item.id}>
                  {item.label}
                </option>
              ))}
            </select>
            {onToggleNotifications && (
              <Button variant="ghost" size="icon" className="relative" onClick={onToggleNotifications}>
                <Bell className="w-5 h-5" />
                <Badge
                  className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
                  style={{ backgroundColor: '#2e4556' }}
                >
                  3
                </Badge>
              </Button>
            )}
            {onToggleMessaging && (
              <Button variant="ghost" size="icon" className="relative" onClick={onToggleMessaging}>
                <MessageSquare className="w-5 h-5" />
                <Badge
                  className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs"
                  style={{ backgroundColor: '#2e4556' }}
                >
                  5
                </Badge>
              </Button>
            )}
            <Button variant="ghost" size="icon" onClick={onLogout} title="Logout">
              <LogOut className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
