import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { MessageSquare } from 'lucide-react';

interface Connection {
  id: string;
  name: string;
  title: string;
  imageUrl: string;
  mutualConnections: number;
  connectedDate: string;
}

const recentConnections: Connection[] = [
  {
    id: '1',
    name: 'Michael Rodriguez',
    title: 'Marketing Director',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    mutualConnections: 12,
    connectedDate: '2 days ago',
  },
  {
    id: '2',
    name: 'Jessica Thompson',
    title: 'Financial Analyst',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
    mutualConnections: 8,
    connectedDate: '5 days ago',
  },
  {
    id: '3',
    name: 'Alex Martinez',
    title: 'Product Manager',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    mutualConnections: 15,
    connectedDate: '1 week ago',
  },
  {
    id: '4',
    name: 'Sophie Anderson',
    title: 'Data Scientist',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    mutualConnections: 6,
    connectedDate: '1 week ago',
  },
  {
    id: '5',
    name: 'Chris Taylor',
    title: 'Senior DevOps Engineer',
    imageUrl: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400',
    mutualConnections: 9,
    connectedDate: '2 weeks ago',
  },
];

export function RecentConnections() {
  return (
    <Card className="p-6">
      <div className="mb-4">
        <h3 className="text-slate-900 mb-1">Recent Connections</h3>
        <p className="text-slate-600 text-sm">People who recently joined your network</p>
      </div>
      
      <div className="space-y-3">
        {recentConnections.map((connection) => (
          <div 
            key={connection.id} 
            className="flex items-center gap-3 p-3 rounded-lg hover:bg-slate-50 transition-colors"
          >
            <Avatar className="w-12 h-12 cursor-pointer">
              <AvatarImage src={connection.imageUrl} alt={connection.name} />
              <AvatarFallback>{connection.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            
            <div className="flex-1 min-w-0">
              <p className="text-sm text-slate-900 truncate cursor-pointer hover:text-blue-600">
                {connection.name}
              </p>
              <p className="text-xs text-slate-600 truncate">{connection.title}</p>
              <p className="text-xs text-slate-500 mt-1">
                {connection.mutualConnections} mutual connections • {connection.connectedDate}
              </p>
            </div>
            
            <Button size="sm" variant="ghost" className="flex-shrink-0">
              <MessageSquare className="w-4 h-4" />
            </Button>
          </div>
        ))}
      </div>
      
      <button className="w-full text-center text-sm text-blue-600 hover:text-blue-700 mt-4 py-2">
        View all connections
      </button>
    </Card>
  );
}
