import { Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Logo } from './Logo';

interface LandingHeaderProps {
  onNavigate: (page: 'landing' | 'about' | 'userHome' | 'jobs' | 'events') => void;
  currentPage: 'landing' | 'about' | 'jobs' | 'events';
  onShowLogin?: () => void;
  onShowRegistration?: () => void;
}

export function LandingHeader({ onNavigate, currentPage, onShowLogin, onShowRegistration }: LandingHeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <button onClick={() => onNavigate('landing')} className="flex items-center gap-3 transition-opacity hover:opacity-90">
              <Logo className="w-11 h-11" />
              <span className="text-2xl font-bold tracking-tight" style={{ color: '#2e4556' }}>
                ProConnect
              </span>
            </button>
            <nav className="hidden md:flex items-center gap-1">
              {(['landing', 'about', 'jobs', 'events'] as const).map((page) => (
                <button
                  key={page}
                  onClick={() => onNavigate(page)}
                  className={`px-3 py-2 rounded-lg text-sm font-medium transition-colors ${
                    currentPage === page ? 'text-white' : 'text-slate-600 hover:bg-slate-100'
                  }`}
                  style={currentPage === page ? { backgroundColor: '#2e4556' } : undefined}
                >
                  {page === 'landing' ? 'Home' : page === 'about' ? 'About Us' : page === 'jobs' ? 'Jobs' : 'Events'}
                </button>
              ))}
            </nav>
          </div>

          <div className="flex items-center gap-3">
            {onShowLogin && (
              <Button variant="outline" onClick={onShowLogin}>
                Log In
              </Button>
            )}
            {onShowRegistration && (
              <Button style={{ backgroundColor: '#2e4556' }} className="text-white" onClick={onShowRegistration}>
                Sign Up
              </Button>
            )}
            <Button variant="ghost" size="icon" className="md:hidden" onClick={() => onNavigate('landing')}>
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}