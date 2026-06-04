import { Separator } from './ui/separator';
import { Facebook, Twitter, Linkedin, Instagram, Youtube, Mail } from 'lucide-react';
import { Button } from './ui/button';

interface FooterProps {
  onNavigate: (page: 'home' | 'landing' | 'about' | 'userHome' | 'jobs' | 'events') => void;
}

export function Footer({ onNavigate }: FooterProps) {
  return (
    <footer style={{ backgroundColor: '#2e4556' }} className="text-slate-300">
      <div className="max-w-7xl mx-auto px-4 py-12">
        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 mb-8">
          {/* About Section */}
          <div>
            <h3 className="text-white mb-4">ProConnect</h3>
            <p className="text-sm mb-4">
              Building bridges between professionals worldwide. Connect, collaborate, and grow your career with us.
            </p>
            <div className="flex gap-2">
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white" style={{ backgroundColor: 'transparent' }}>
                <Facebook className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white" style={{ backgroundColor: 'transparent' }}>
                <Twitter className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white" style={{ backgroundColor: 'transparent' }}>
                <Linkedin className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white" style={{ backgroundColor: 'transparent' }}>
                <Instagram className="w-5 h-5" />
              </Button>
              <Button variant="ghost" size="icon" className="text-slate-300 hover:text-white" style={{ backgroundColor: 'transparent' }}>
                <Youtube className="w-5 h-5" />
              </Button>
            </div>
          </div>

          {/* Quick Links */}
          <div>
            <h4 className="text-white mb-4">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('landing')} className="hover:text-white transition-colors">
                  Home
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-white transition-colors">
                  About Us
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('jobs')} className="hover:text-white transition-colors">
                  Jobs
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('events')} className="hover:text-white transition-colors">
                  Events
                </button>
              </li>
            </ul>
          </div>

          {/* Contact */}
          <div>
            <h4 className="text-white mb-4">Contact</h4>
            <div className="space-y-2 text-sm">
              <div className="flex items-center gap-2">
                <Mail className="w-4 h-4 flex-shrink-0" />
                <span>support@proconnect.com</span>
              </div>
            </div>
          </div>
        </div>

        <Separator className="mb-6" style={{ backgroundColor: '#4a5f73' }} />

        {/* Bottom Bar */}
        <div className="text-center text-sm text-slate-400">
          © 2025 ProConnect. All rights reserved.
        </div>
      </div>
    </footer>
  );
}