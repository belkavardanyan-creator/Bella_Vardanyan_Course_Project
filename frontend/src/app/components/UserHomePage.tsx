import { useEffect, useMemo, useState } from 'react';
import { Search } from 'lucide-react';
import { Card } from './ui/card';
import { Input } from './ui/input';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { ProfessionalCard } from './ProfessionalCard';
import { MessagingPanel } from './MessagingPanel';
import { ProfileView } from './ProfileView';
import { NotificationPanel } from './NotificationPanel';
import { TrendingSkills } from './TrendingSkills';
import { NetworkSection } from './NetworkSection';
import { JobsPage } from './JobsPage';
import { EventsPage } from './EventsPage';
import { AboutUs } from './AboutUs';
import { ProfilePage } from './ProfilePage';
import { SettingsPage } from './SettingsPage';
import { MainNav, NavPage } from './MainNav';
import { Footer } from './Footer';
import { Professional } from '../App';
import { apiGet, apiPost } from '../lib/api';
import { toast } from 'sonner@2.0.3';

interface UserHomePageProps {
  onNavigate: (page: 'landing' | 'about' | 'userHome' | 'jobs' | 'events') => void;
}

export function UserHomePage({ onNavigate }: UserHomePageProps) {
  const [professionals, setProfessionals] = useState<Professional[]>([]);
  const [suggestions, setSuggestions] = useState<Professional[]>([]);
  const [isLoadingProfessionals, setIsLoadingProfessionals] = useState(false);
  const [selectedProfessional, setSelectedProfessional] = useState<Professional | null>(null);
  const [showMessaging, setShowMessaging] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);
  const [activePage, setActivePage] = useState<NavPage>('home');
  const [messagingWith, setMessagingWith] = useState<Professional | null>(null);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedProfession, setSelectedProfession] = useState('all');
  const [showSuggestions, setShowSuggestions] = useState(false);

  const professionOptions = useMemo(
    () => ['all', ...new Set(professionals.map((item) => item.profession))],
    [professionals]
  );

  const loadProfessionals = async (search = '', profession = 'all') => {
    setIsLoadingProfessionals(true);
    const params = new URLSearchParams();
    if (search.trim()) params.set('search', search.trim());
    if (profession !== 'all') params.set('profession', profession);

    const query = params.toString();
    const path = `/api/professionals.php${query ? `?${query}` : ''}`;
    const res = await apiGet<Professional[]>(path);
    setIsLoadingProfessionals(false);

    if (!res.ok) {
      if (res.error === 'Not authenticated') onNavigate('landing');
      toast.error(res.error || 'Could not load professionals');
      return;
    }

    setProfessionals(res.data);
    if (search.trim()) setSuggestions(res.data.slice(0, 6));
  };

  useEffect(() => {
    void loadProfessionals();
  }, []);

  useEffect(() => {
    const timeoutId = setTimeout(() => {
      void loadProfessionals(searchQuery, selectedProfession);
    }, 250);
    return () => clearTimeout(timeoutId);
  }, [searchQuery, selectedProfession]);

  const handleViewProfile = (professional: Professional) => {
    setSelectedProfessional(professional);
    setShowMessaging(false);
  };

  const handleMessage = (professional: Professional) => {
    setMessagingWith(professional);
    setShowMessaging(true);
    setSelectedProfessional(null);
  };

  const handleToggleConnection = async (professional: Professional) => {
    const res = await apiPost<{ professionalId: string; isConnected: boolean; connections: number }>(
      '/api/toggle_connection.php',
      { professionalId: Number(professional.id) }
    );

    if (!res.ok) {
      if (res.error === 'Not authenticated') onNavigate('landing');
      throw new Error(res.error || 'Could not update connection');
    }

    const updated = res.data;
    setProfessionals((prev) =>
      prev.map((p) =>
        p.id === updated.professionalId
          ? { ...p, isConnected: updated.isConnected, connections: updated.connections }
          : p
      )
    );
  };

  const handleLogout = async () => {
    const res = await apiPost<{ loggedOut: boolean }>('/api/logout.php', {});
    if (!res.ok) {
      toast.error(res.error || 'Could not logout');
      return;
    }
    onNavigate('landing');
  };

  const footerNavigate = (page: string) => {
    if (page === 'landing') onNavigate('landing');
    else if (page === 'about') setActivePage('about');
    else if (page === 'jobs') setActivePage('jobs');
    else if (page === 'events') setActivePage('events');
    else if (page === 'userHome') setActivePage('home');
  };

  return (
    <div className="min-h-screen flex flex-col bg-background text-foreground">
      <MainNav
        currentPage={activePage}
        onNavigate={setActivePage}
        onLogout={() => void handleLogout()}
        onToggleNotifications={() => setShowNotifications(!showNotifications)}
        onToggleMessaging={() => setShowMessaging(!showMessaging)}
      />

      <div className="flex-1">
        {activePage === 'about' && <AboutUs />}
        {activePage === 'jobs' && <JobsPage />}
        {activePage === 'events' && <EventsPage />}
        {activePage === 'profile' && <ProfilePage />}
        {activePage === 'settings' && <SettingsPage />}

        {activePage === 'home' && (
          <main className="max-w-7xl mx-auto px-4 py-8">
            <div className="max-w-3xl mx-auto mb-8 relative">
              <div className="flex flex-col md:flex-row gap-3">
                <div className="relative flex-1">
                  <Search className="absolute left-4 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
                  <Input
                    placeholder="Search professionals, skills, or professions..."
                    className="pl-12 h-14 text-lg"
                    value={searchQuery}
                    onChange={(e) => {
                      setSearchQuery(e.target.value);
                      setShowSuggestions(true);
                    }}
                    onFocus={() => setShowSuggestions(true)}
                    onBlur={() => setTimeout(() => setShowSuggestions(false), 200)}
                  />
                  {showSuggestions && searchQuery.trim() && suggestions.length > 0 && (
                    <Card className="absolute top-full left-0 right-0 mt-1 z-20 bg-white border shadow-lg p-2">
                      {suggestions.map((s) => (
                        <button
                          key={s.id}
                          type="button"
                          className="w-full text-left px-3 py-2 rounded hover:bg-slate-100 text-sm"
                          onMouseDown={() => {
                            setSearchQuery(s.name);
                            setShowSuggestions(false);
                          }}
                        >
                          <span className="font-medium text-slate-900">{s.name}</span>
                          <span className="text-slate-500"> — {s.title}</span>
                        </button>
                      ))}
                    </Card>
                  )}
                </div>
                <Select value={selectedProfession} onValueChange={setSelectedProfession}>
                  <SelectTrigger className="md:w-72 h-14 bg-white">
                    <SelectValue placeholder="All professions" />
                  </SelectTrigger>
                  <SelectContent>
                    {professionOptions.map((option) => (
                      <SelectItem key={option} value={option}>
                        {option === 'all' ? 'All professions' : option}
                      </SelectItem>
                    ))}
                  </SelectContent>
                </Select>
              </div>
            </div>

            <Tabs defaultValue="discover" className="w-full">
              <TabsList className="grid w-full grid-cols-2 max-w-xl mx-auto mb-8">
                <TabsTrigger value="discover">Discover</TabsTrigger>
                <TabsTrigger value="network">Network</TabsTrigger>
              </TabsList>

              <TabsContent value="discover" className="space-y-8">
                <div>
                  <h3 className="text-slate-900 mb-1">Recommended for You</h3>
                  <p className="text-slate-600 text-sm mb-6">Professionals you might want to connect with</p>
                  <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6">
                    {professionals.map((professional) => (
                      <ProfessionalCard
                        key={professional.id}
                        professional={professional}
                        onViewProfile={handleViewProfile}
                        onMessage={handleMessage}
                        onToggleConnection={handleToggleConnection}
                      />
                    ))}
                  </div>
                  {!isLoadingProfessionals && professionals.length === 0 && (
                    <div className="text-center text-slate-600 mt-6">
                      No professionals found. Try a different search or filter.
                    </div>
                  )}
                  {isLoadingProfessionals && (
                    <div className="text-center text-slate-500 mt-6">Loading professionals...</div>
                  )}
                </div>
                <TrendingSkills />
              </TabsContent>

              <TabsContent value="network">
                <NetworkSection onViewProfile={handleViewProfile} onMessage={handleMessage} />
              </TabsContent>
            </Tabs>
          </main>
        )}
      </div>

      <Footer onNavigate={footerNavigate} />

      {selectedProfessional && (
        <ProfileView
          professional={selectedProfessional}
          onClose={() => setSelectedProfessional(null)}
          onMessage={handleMessage}
        />
      )}
      {showNotifications && <NotificationPanel onClose={() => setShowNotifications(false)} />}
      {showMessaging && (
        <MessagingPanel professional={messagingWith} onClose={() => { setShowMessaging(false); setMessagingWith(null); }} />
      )}
    </div>
  );
}
