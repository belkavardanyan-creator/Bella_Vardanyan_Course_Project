import { Search, MessageSquare, Bell, User, Menu } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';

interface HeaderProps {
  onMessagesClick: () => void;
  onNavigate: (page: 'home' | 'about') => void;
  currentPage: 'home' | 'about';
}

export function Header({ onMessagesClick, onNavigate, currentPage }: HeaderProps) {
  return (
    <header className="sticky top-0 z-50 bg-white border-b border-slate-200 shadow-sm">
      <div className="max-w-7xl mx-auto px-4 py-4">
        <div className="flex items-center justify-between gap-4">
          <div className="flex items-center gap-8">
            <button onClick={() => onNavigate('home')} className="text-blue-600 hover:text-blue-700 transition-colors">
              <h1 className="text-blue-600">ProConnect</h1>
            </button>
            <nav className="hidden md:flex items-center gap-6">
              <button 
                onClick={() => onNavigate('home')} 
                className={`transition-colors ${currentPage === 'home' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'}`}
              >
                Home
              </button>
              <button 
                onClick={() => onNavigate('about')} 
                className={`transition-colors ${currentPage === 'about' ? 'text-blue-600' : 'text-slate-700 hover:text-blue-600'}`}
              >
                About Us
              </button>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
                Jobs
              </a>
              <a href="#" className="text-slate-700 hover:text-blue-600 transition-colors">
                Events
              </a>
            </nav>
          </div>

          <div className="flex-1 max-w-md hidden lg:block">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
              <Input 
                placeholder="Search professionals, skills, or professions..." 
                className="pl-10"
              />
            </div>
          </div>

          <div className="flex items-center gap-2">
            <Button variant="ghost" size="icon" className="relative">
              <Bell className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs">
                3
              </Badge>
            </Button>
            <Button variant="ghost" size="icon" onClick={onMessagesClick} className="relative">
              <MessageSquare className="w-5 h-5" />
              <Badge className="absolute -top-1 -right-1 w-5 h-5 flex items-center justify-center p-0 text-xs">
                5
              </Badge>
            </Button>
            <Button variant="ghost" size="icon">
              <User className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" className="md:hidden">
              <Menu className="w-5 h-5" />
            </Button>
          </div>
        </div>
      </div>
    </header>
  );
}
