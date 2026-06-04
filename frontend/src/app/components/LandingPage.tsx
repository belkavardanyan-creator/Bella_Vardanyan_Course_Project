import { useState } from 'react';
import { LandingHeader } from './LandingHeader';
import { Hero } from './Hero';
import { FamousEngineers } from './FamousEngineers';
import { Footer } from './Footer';
import { RegistrationModal } from './RegistrationModal';
import { LoginModal } from './LoginModal';

interface LandingPageProps {
  onNavigate: (page: 'landing' | 'about' | 'userHome' | 'jobs' | 'events') => void;
}

export function LandingPage({ onNavigate }: LandingPageProps) {
  const [authModal, setAuthModal] = useState<'login' | 'register' | null>(null);

  const handleAuthSuccess = () => {
    setAuthModal(null);
    onNavigate('userHome');
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      <LandingHeader 
        onNavigate={onNavigate}
        currentPage="landing"
        onShowLogin={() => setAuthModal('login')}
        onShowRegistration={() => setAuthModal('register')}
      />
      <Hero 
        onCreateAccount={() => setAuthModal('register')}
        onLogin={() => setAuthModal('login')}
      />
      <FamousEngineers onNavigateToRegister={() => setAuthModal('register')} />

      <Footer onNavigate={onNavigate} />

      {/* Registration Modal */}
      {authModal === 'register' && (
        <RegistrationModal 
          onClose={() => setAuthModal(null)}
          onSuccess={handleAuthSuccess}
          onSwitchToLogin={() => setAuthModal('login')}
        />
      )}

      {authModal === 'login' && (
        <LoginModal 
          onClose={() => setAuthModal(null)}
          onSuccess={handleAuthSuccess}
          onSwitchToRegister={() => setAuthModal('register')}
        />
      )}
    </div>
  );
}