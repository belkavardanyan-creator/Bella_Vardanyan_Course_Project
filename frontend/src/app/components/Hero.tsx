import { Button } from './ui/button';
import { Users, Briefcase, MessageCircle, TrendingUp } from 'lucide-react';
import heroImage from 'figma:asset/0ce21350f3cac10a9391327645e9b6014c7e0502.png';

interface HeroProps {
  onCreateAccount: () => void;
  onLogin: () => void;
}

export function Hero({ onCreateAccount, onLogin }: HeroProps) {
  return (
    <div 
      className="text-white relative bg-cover bg-center"
      style={{ 
        backgroundImage: `linear-gradient(rgba(46, 69, 86, 0.5), rgba(46, 69, 86, 0.5)), url(${heroImage})`,
        backgroundSize: 'cover',
        backgroundPosition: 'center'
      }}
    >
      <div className="max-w-7xl mx-auto px-4 py-16">
        <div className="max-w-3xl">
          <h2 className="text-white mb-4">
            Connect with Professionals Across All Industries
          </h2>
          <p className="text-slate-200 mb-8 text-lg">
            Build your network, share knowledge, and grow your career. Join thousands of professionals who are collaborating and learning together.
          </p>
          <div className="flex flex-wrap gap-4">
            <Button 
              size="lg" 
              className="text-white hover:opacity-90"
              style={{ backgroundColor: '#2e4556' }}
              onClick={onCreateAccount}
            >
              Create Account
            </Button>
            <Button 
              size="lg" 
              variant="outline" 
              className="bg-transparent text-white border-white hover:bg-white/10" 
              onClick={onLogin}
            >
              Login
            </Button>
          </div>
        </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-6 mt-12">
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <Users className="w-8 h-8 text-slate-200" />
            </div>
            <div className="text-2xl mb-1">50K+</div>
            <div className="text-slate-200 text-sm">Active Members</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <Briefcase className="w-8 h-8 text-slate-200" />
            </div>
            <div className="text-2xl mb-1">120+</div>
            <div className="text-slate-200 text-sm">Professions</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <MessageCircle className="w-8 h-8 text-slate-200" />
            </div>
            <div className="text-2xl mb-1">1M+</div>
            <div className="text-slate-200 text-sm">Connections Made</div>
          </div>
          <div className="text-center">
            <div className="flex justify-center mb-2">
              <TrendingUp className="w-8 h-8 text-slate-200" />
            </div>
            <div className="text-2xl mb-1">85%</div>
            <div className="text-slate-200 text-sm">Success Rate</div>
          </div>
        </div>
      </div>
    </div>
  );
}