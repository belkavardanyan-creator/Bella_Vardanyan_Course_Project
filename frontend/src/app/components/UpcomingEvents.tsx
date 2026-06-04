import { Card } from './ui/card';
import { Badge } from './ui/badge';
import { Button } from './ui/button';
import { Calendar, MapPin, Users, Clock } from 'lucide-react';

interface Event {
  id: string;
  title: string;
  type: 'webinar' | 'networking' | 'workshop' | 'conference';
  date: string;
  time: string;
  location: string;
  attendees: number;
  isOnline: boolean;
  organizer: string;
}

const upcomingEvents: Event[] = [
  {
    id: '1',
    title: 'AI in Healthcare: Future Trends',
    type: 'webinar',
    date: 'Nov 15, 2025',
    time: '2:00 PM EST',
    location: 'Online',
    attendees: 247,
    isOnline: true,
    organizer: 'TechHealth Summit',
  },
  {
    id: '2',
    title: 'Product Management Networking Event',
    type: 'networking',
    date: 'Nov 18, 2025',
    time: '6:00 PM EST',
    location: 'San Francisco, CA',
    attendees: 85,
    isOnline: false,
    organizer: 'PM Connect',
  },
  {
    id: '3',
    title: 'Advanced React Patterns Workshop',
    type: 'workshop',
    date: 'Nov 22, 2025',
    time: '10:00 AM EST',
    location: 'Online',
    attendees: 156,
    isOnline: true,
    organizer: 'Dev Academy',
  },
  {
    id: '4',
    title: 'Finance Professionals Summit 2025',
    type: 'conference',
    date: 'Dec 5, 2025',
    time: '9:00 AM EST',
    location: 'New York, NY',
    attendees: 523,
    isOnline: false,
    organizer: 'Finance Leaders Network',
  },
];

const eventTypeColors = {
  webinar: 'bg-blue-100 text-blue-700',
  networking: 'bg-green-100 text-green-700',
  workshop: 'bg-purple-100 text-purple-700',
  conference: 'bg-orange-100 text-orange-700',
};

export function UpcomingEvents() {
  return (
    <Card className="p-6">
      <div className="flex items-center gap-2 mb-4">
        <Calendar className="w-5 h-5 text-blue-600" />
        <h3 className="text-slate-900">Upcoming Events</h3>
      </div>
      
      <p className="text-slate-600 text-sm mb-6">
        Professional events you might be interested in
      </p>
      
      <div className="space-y-4">
        {upcomingEvents.map((event) => (
          <div 
            key={event.id} 
            className="p-4 rounded-lg border border-slate-200 hover:border-blue-300 hover:shadow-sm transition-all cursor-pointer"
          >
            <div className="flex items-start justify-between mb-3">
              <div className="flex-1 min-w-0">
                <h4 className="text-slate-900 text-sm mb-2">{event.title}</h4>
                <Badge className={`${eventTypeColors[event.type]} text-xs`}>
                  {event.type.charAt(0).toUpperCase() + event.type.slice(1)}
                </Badge>
              </div>
            </div>
            
            <div className="space-y-2 text-xs text-slate-600">
              <div className="flex items-center gap-2">
                <Calendar className="w-3.5 h-3.5" />
                <span>{event.date}</span>
              </div>
              <div className="flex items-center gap-2">
                <Clock className="w-3.5 h-3.5" />
                <span>{event.time}</span>
              </div>
              <div className="flex items-center gap-2">
                <MapPin className="w-3.5 h-3.5" />
                <span>{event.location}</span>
                {event.isOnline && (
                  <Badge variant="outline" className="ml-1 text-xs py-0">Online</Badge>
                )}
              </div>
              <div className="flex items-center gap-2">
                <Users className="w-3.5 h-3.5" />
                <span>{event.attendees} attending</span>
              </div>
            </div>
            
            <div className="mt-3 pt-3 border-t border-slate-100">
              <div className="flex items-center justify-between">
                <span className="text-xs text-slate-500">by {event.organizer}</span>
                <Button size="sm" variant="ghost" className="h-7 text-xs">
                  Register
                </Button>
              </div>
            </div>
          </div>
        ))}
      </div>
      
      <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 mt-4 py-2">
        View all events
      </button>
    </Card>
  );
}
