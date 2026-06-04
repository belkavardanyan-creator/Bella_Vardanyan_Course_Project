import { Card } from './ui/card';
import { Users, UserCheck, Eye, TrendingUp } from 'lucide-react';

interface Stat {
  label: string;
  value: string;
  change: string;
  icon: React.ElementType;
  color: string;
}

const stats: Stat[] = [
  {
    label: 'Connections',
    value: '1,284',
    change: '+12% this month',
    icon: Users,
    color: 'text-blue-600 bg-blue-50',
  },
  {
    label: 'Profile Views',
    value: '3,742',
    change: '+23% this week',
    icon: Eye,
    color: 'text-purple-600 bg-purple-50',
  },
  {
    label: 'Connection Requests',
    value: '47',
    change: '12 pending',
    icon: UserCheck,
    color: 'text-green-600 bg-green-50',
  },
  {
    label: 'Network Growth',
    value: '156%',
    change: 'vs. last quarter',
    icon: TrendingUp,
    color: 'text-orange-600 bg-orange-50',
  },
];

export function NetworkStats() {
  return (
    <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-4">
      {stats.map((stat) => {
        const Icon = stat.icon;
        
        return (
          <Card key={stat.label} className="p-6 hover:shadow-md transition-shadow cursor-pointer">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 rounded-lg ${stat.color} flex items-center justify-center`}>
                <Icon className="w-6 h-6" />
              </div>
            </div>
            
            <div>
              <p className="text-sm text-slate-600 mb-1">{stat.label}</p>
              <p className="text-slate-900">{stat.value}</p>
              <p className="text-xs text-slate-500 mt-2">{stat.change}</p>
            </div>
          </Card>
        );
      })}
    </div>
  );
}
