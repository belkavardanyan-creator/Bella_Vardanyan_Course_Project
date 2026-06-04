import { useEffect, useState } from 'react';
import { LandingPage } from './components/LandingPage';
import { UserHomePage } from './components/UserHomePage';
import { AboutUs } from './components/AboutUs';
import { LandingHeader } from './components/LandingHeader';
import { Footer } from './components/Footer';
import { Toaster } from './components/ui/sonner';
import { RegistrationModal } from './components/RegistrationModal';
import { LoginModal } from './components/LoginModal';
import { apiGet } from './lib/api';
import { toast } from 'sonner@2.0.3';

export type Professional = {
  id: string;
  name: string;
  profession: string;
  title: string;
  location: string;
  bio: string;
  skills: string[];
  experience: string;
  imageUrl: string;
  connections: number;
  isConnected: boolean;
};

type GuestPage = 'landing' | 'about';

export default function App() {
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [guestPage, setGuestPage] = useState<GuestPage>('landing');
  const [authModal, setAuthModal] = useState<'login' | 'register' | null>(null);
  const [isBootstrappingAuth, setIsBootstrappingAuth] = useState(true);

  useEffect(() => {
    void (async () => {
      const res = await apiGet('/api/me.php');
      if (res.ok) setIsAuthenticated(true);
      setIsBootstrappingAuth(false);
    })();
  }, []);

  if (isBootstrappingAuth) {
    return (
      <div className="min-h-screen flex items-center justify-center bg-background text-foreground">
        <p className="text-slate-600">Loading ProConnect...</p>
      </div>
    );
  }

  if (isAuthenticated) {
    return (
      <>
        <UserHomePage onNavigate={(page) => {
          if (page === 'landing') setIsAuthenticated(false);
        }} />
        <Toaster />
      </>
    );
  }

  const guestNavigate = (page: string) => {
    if (page === 'jobs' || page === 'events') {
      toast.message('Please log in to access this section');
      setAuthModal('login');
      return;
    }
    if (page === 'landing' || page === 'about') setGuestPage(page);
  };

  if (guestPage === 'landing') {
    return (
      <>
        <LandingPage
          onNavigate={(page) => {
            if (page === 'userHome') {
              setIsAuthenticated(true);
              return;
            }
            guestNavigate(page);
          }}
        />
        <Toaster />
      </>
    );
  }

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <LandingHeader
        onNavigate={guestNavigate}
        currentPage="about"
        onShowLogin={() => setAuthModal('login')}
        onShowRegistration={() => setAuthModal('register')}
      />
      <div className="flex-1">
        <AboutUs />
      </div>
      <Footer onNavigate={guestNavigate} />

      {authModal === 'register' && (
        <RegistrationModal
          onClose={() => setAuthModal(null)}
          onSuccess={() => {
            setAuthModal(null);
            setIsAuthenticated(true);
          }}
          onSwitchToLogin={() => setAuthModal('login')}
        />
      )}
      {authModal === 'login' && (
        <LoginModal
          onClose={() => setAuthModal(null)}
          onSuccess={() => {
            setAuthModal(null);
            setIsAuthenticated(true);
          }}
          onSwitchToRegister={() => setAuthModal('register')}
        />
      )}
      <Toaster />
    </div>
  );
}
