import { useEffect, useState } from 'react';
import { Search, Calendar, Users, Clock, Video, Building2, Filter } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { apiGet, apiPost } from '../lib/api';
import { toast } from 'sonner@2.0.3';

interface Event {
  id: string;
  title: string;
  type: 'Webinar' | 'Networking' | 'Workshop' | 'Conference';
  date: string;
  time: string;
  location: string;
  isVirtual: boolean;
  attendees: number;
  maxAttendees: number;
  description: string;
  host: string;
  imageUrl: string;
  isRegistered: boolean;
  isPast: boolean;
  price: string;
}

export function EventsPage() {
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedType, setSelectedType] = useState<string>('All');
  const [selectedLocation, setSelectedLocation] = useState<string>('All');
  const [activeTab, setActiveTab] = useState<'upcoming' | 'past'>('upcoming');
  const [events, setEvents] = useState<Event[]>([]);
  const [sortBy, setSortBy] = useState('Date: Soonest First');

  const eventTypes = ['All', 'Webinar', 'Networking', 'Workshop', 'Conference'];
  const locations = ['All', 'Online', 'In-Person'];

  const filteredEvents = [...events].sort((a, b) => {
    if (sortBy === 'Most Attendees') return b.attendees - a.attendees;
    if (sortBy === 'Price: Low to High') return a.price.localeCompare(b.price);
    return 0;
  });

  const loadEvents = async () => {
    const params = new URLSearchParams();
    if (searchQuery.trim()) params.set('search', searchQuery.trim());
    if (selectedType !== 'All') params.set('type', selectedType);
    if (selectedLocation !== 'All') params.set('locationType', selectedLocation);
    params.set('tab', activeTab);

    const query = params.toString();
    const res = await apiGet<Event[]>(`/api/events.php?${query}`);
    if (!res.ok) {
      toast.error(res.error || 'Could not load events');
      return;
    }
    setEvents(res.data);
  };

  useEffect(() => {
    void loadEvents();
  }, [searchQuery, selectedType, selectedLocation, activeTab]);

  const resetFilters = () => {
    setSearchQuery('');
    setSelectedType('All');
    setSelectedLocation('All');
  };

  const toggleRegistration = (eventId: string) => {
    void (async () => {
      const res = await apiPost<{ eventId: string; isRegistered: boolean; attendees: number }>(
        '/api/toggle_event_registration.php',
        { eventId: Number(eventId) }
      );
      if (!res.ok) {
        toast.error(res.error || 'Could not update registration');
        return;
      }

      setEvents((prev) =>
        prev.map((event) =>
          event.id === res.data.eventId
            ? { ...event, isRegistered: res.data.isRegistered, attendees: res.data.attendees }
            : event
        )
      );
      toast.success(res.data.isRegistered ? 'Registered for event' : 'Registration cancelled');
    })();
  };

  const getEventTypeColor = (type: string) => {
    const colors: Record<string, string> = {
      Webinar: 'bg-blue-100 text-blue-700',
      Networking: 'bg-purple-100 text-purple-700',
      Workshop: 'bg-green-100 text-green-700',
      Conference: 'bg-orange-100 text-orange-700',
    };
    return colors[type] || 'bg-slate-100 text-slate-700';
  };

  return (
    <div className="min-h-screen bg-background text-foreground">
      {/* Header */}
      <div className="bg-white border-b border-slate-200 sticky top-0 z-10">
        <div className="max-w-7xl mx-auto px-4 py-6">
          <h1 className="text-slate-900 mb-4">Professional Events</h1>
          <div className="flex gap-4 items-center">
            <div className="flex-1 relative">
              <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-5 h-5 text-slate-400" />
              <Input
                placeholder="Search events..."
                value={searchQuery}
                onChange={(e) => setSearchQuery(e.target.value)}
                className="pl-10 bg-slate-50"
              />
            </div>
            <Button style={{ backgroundColor: '#2e4556' }} className="text-white" onClick={() => void loadEvents()}>
              Search
            </Button>
          </div>

          {/* Tabs */}
          <div className="flex gap-4 mt-4 border-b border-slate-200">
            <button
              onClick={() => setActiveTab('upcoming')}
              className={`px-4 py-2 border-b-2 transition-colors ${
                activeTab === 'upcoming'
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Upcoming Events
            </button>
            <button
              onClick={() => setActiveTab('past')}
              className={`px-4 py-2 border-b-2 transition-colors ${
                activeTab === 'past'
                  ? 'border-slate-900 text-slate-900'
                  : 'border-transparent text-slate-600 hover:text-slate-900'
              }`}
            >
              Past Events
            </button>
          </div>
        </div>
      </div>

      <div className="max-w-7xl mx-auto px-4 py-8">
        <div className="grid grid-cols-1 lg:grid-cols-4 gap-6">
          {/* Filters Sidebar */}
          <div className="lg:col-span-1">
            <Card className="p-6 sticky top-24">
              <div className="flex items-center gap-2 mb-4">
                <Filter className="w-5 h-5 text-slate-700" />
                <h3 className="text-slate-900">Filters</h3>
              </div>
              
              {/* Event Type Filter */}
              <div className="mb-6">
                <h4 className="text-slate-700 mb-3">Event Type</h4>
                <div className="space-y-2">
                  {eventTypes.map(type => (
                    <button
                      key={type}
                      onClick={() => setSelectedType(type)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedType === type
                          ? 'bg-slate-900 text-white'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {type}
                    </button>
                  ))}
                </div>
              </div>

              {/* Location Filter */}
              <div className="mb-6">
                <h4 className="text-slate-700 mb-3">Location</h4>
                <div className="space-y-2">
                  {locations.map(location => (
                    <button
                      key={location}
                      onClick={() => setSelectedLocation(location)}
                      className={`w-full text-left px-3 py-2 rounded-lg text-sm transition-colors ${
                        selectedLocation === location
                          ? 'bg-slate-900 text-white'
                          : 'hover:bg-slate-100 text-slate-700'
                      }`}
                    >
                      {location}
                    </button>
                  ))}
                </div>
              </div>

              <Button variant="outline" className="w-full" onClick={resetFilters}>
                Reset Filters
              </Button>

              {/* Quick Stats */}
              <div className="mt-6 pt-6 border-t border-slate-200">
                <h4 className="text-slate-700 mb-3">Quick Stats</h4>
                <div className="space-y-3 text-sm">
                  <div className="flex justify-between">
                    <span className="text-slate-600">Total Events</span>
                    <span className="text-slate-900">{events.length}</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-slate-600">Registered</span>
                    <span className="text-slate-900">
                      {events.filter(e => e.isRegistered).length}
                    </span>
                  </div>
                </div>
              </div>
            </Card>
          </div>

          {/* Event Listings */}
          <div className="lg:col-span-3">
            <div className="mb-4 flex items-center justify-between">
              <p className="text-slate-600">
                {filteredEvents.length} events found
              </p>
              <select
                className="px-4 py-2 border border-slate-300 rounded-lg bg-white text-slate-700"
                value={sortBy}
                onChange={(e) => setSortBy(e.target.value)}
              >
                <option>Date: Soonest First</option>
                <option>Date: Latest First</option>
                <option>Most Attendees</option>
                <option>Price: Low to High</option>
              </select>
            </div>

            <div className="grid grid-cols-1 gap-6">
              {filteredEvents.map(event => (
                <Card key={event.id} className="overflow-hidden hover:shadow-lg transition-shadow">
                  <div className="grid grid-cols-1 md:grid-cols-3">
                    {/* Event Image */}
                    <div className="relative h-48 md:h-auto">
                      <ImageWithFallback
                        src={event.imageUrl}
                        alt={event.title}
                        className="w-full h-full object-cover"
                      />
                      <div className="absolute top-3 left-3">
                        <Badge className={getEventTypeColor(event.type)}>
                          {event.type}
                        </Badge>
                      </div>
                      {event.isRegistered && (
                        <div className="absolute top-3 right-3">
                          <Badge className="bg-green-600 text-white">
                            Registered
                          </Badge>
                        </div>
                      )}
                    </div>

                    {/* Event Details */}
                    <div className="md:col-span-2 p-6">
                      <div className="flex items-start justify-between mb-3">
                        <div className="flex-1">
                          <h3 className="text-slate-900 mb-2">{event.title}</h3>
                          <p className="text-slate-600 text-sm mb-3">{event.description}</p>
                        </div>
                      </div>

                      <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mb-4 text-sm">
                        <div className="flex items-center gap-2 text-slate-600">
                          <Calendar className="w-4 h-4" />
                          {event.date}
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                          <Clock className="w-4 h-4" />
                          {event.time}
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                          {event.isVirtual ? (
                            <Video className="w-4 h-4" />
                          ) : (
                            <Building2 className="w-4 h-4" />
                          )}
                          {event.location}
                        </div>
                        <div className="flex items-center gap-2 text-slate-600">
                          <Users className="w-4 h-4" />
                          {event.attendees} / {event.maxAttendees} attendees
                        </div>
                      </div>

                      <div className="flex items-center justify-between pt-4 border-t border-slate-200">
                        <div>
                          <p className="text-sm text-slate-600">Hosted by</p>
                          <p className="text-slate-900">{event.host}</p>
                        </div>
                        <div className="flex items-center gap-3">
                          <div className="text-right">
                            <p className="text-slate-900">{event.price}</p>
                          </div>
                          {!event.isPast && (
                            <Button
                              onClick={() => toggleRegistration(event.id)}
                              style={{ backgroundColor: event.isRegistered ? '#6b7280' : '#2e4556' }}
                              className="text-white"
                            >
                              {event.isRegistered ? 'Cancel' : 'Register'}
                            </Button>
                          )}
                          {event.isPast && (
                            <Button variant="outline">
                              View Recording
                            </Button>
                          )}
                        </div>
                      </div>
                    </div>
                  </div>
                </Card>
              ))}
            </div>

            {filteredEvents.length === 0 && (
              <Card className="p-12 text-center">
                <Calendar className="w-12 h-12 text-slate-400 mx-auto mb-4" />
                <h3 className="text-slate-900 mb-2">No events found</h3>
                <p className="text-slate-600">
                  Try adjusting your filters or search criteria
                </p>
              </Card>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}
