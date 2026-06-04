import { X, UserPlus, MessageSquare, Briefcase, TrendingUp, Award, Check, XIcon } from 'lucide-react';
import { Button } from './ui/button';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { ScrollArea } from './ui/scroll-area';

interface Notification {
  id: string;
  type: 'connection_request' | 'connection_accepted' | 'message' | 'job_post' | 'skill_endorsement' | 'achievement' | 'new_work';
  user: {
    name: string;
    title: string;
    imageUrl: string;
  };
  content: string;
  timestamp: string;
  isRead: boolean;
}

const notifications: Notification[] = [
  {
    id: '1',
    type: 'connection_request',
    user: {
      name: 'Alex Martinez',
      title: 'Product Manager',
      imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    },
    content: 'wants to connect with you',
    timestamp: '5 minutes ago',
    isRead: false,
  },
  {
    id: '2',
    type: 'connection_accepted',
    user: {
      name: 'Michael Rodriguez',
      title: 'Marketing Director',
      imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    },
    content: 'accepted your connection request',
    timestamp: '2 hours ago',
    isRead: false,
  },
  {
    id: '3',
    type: 'skill_endorsement',
    user: {
      name: 'Sarah Chen',
      title: 'Senior Software Engineer',
      imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    },
    content: 'endorsed you for React and System Design',
    timestamp: '5 hours ago',
    isRead: false,
  },
  {
    id: '4',
    type: 'new_work',
    user: {
      name: 'David Kim',
      title: 'UX/UI Designer',
      imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    },
    content: 'shared a new project: Mobile Banking App Redesign',
    timestamp: '8 hours ago',
    isRead: true,
  },
  {
    id: '5',
    type: 'job_post',
    user: {
      name: 'Jessica Thompson',
      title: 'Financial Analyst',
      imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
    },
    content: 'posted a job that matches your profile: Senior Financial Analyst',
    timestamp: '1 day ago',
    isRead: true,
  },
  {
    id: '6',
    type: 'achievement',
    user: {
      name: 'Emily Watson',
      title: 'Clinical Psychologist',
      imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    },
    content: 'completed certification in Advanced Cognitive Behavioral Therapy',
    timestamp: '2 days ago',
    isRead: true,
  },
  {
    id: '7',
    type: 'connection_request',
    user: {
      name: 'Sophie Anderson',
      title: 'Data Scientist',
      imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    },
    content: 'wants to connect with you',
    timestamp: '2 days ago',
    isRead: true,
  },
  {
    id: '8',
    type: 'message',
    user: {
      name: 'Chris Taylor',
      title: 'Senior DevOps Engineer',
      imageUrl: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400',
    },
    content: 'sent you a message',
    timestamp: '3 days ago',
    isRead: true,
  },
];

const notificationIcons = {
  connection_request: UserPlus,
  connection_accepted: UserPlus,
  message: MessageSquare,
  job_post: Briefcase,
  skill_endorsement: TrendingUp,
  achievement: Award,
  new_work: Briefcase,
};

const notificationColors = {
  connection_request: 'text-blue-600 bg-blue-50',
  connection_accepted: 'text-green-600 bg-green-50',
  message: 'text-purple-600 bg-purple-50',
  job_post: 'text-orange-600 bg-orange-50',
  skill_endorsement: 'text-yellow-600 bg-yellow-50',
  achievement: 'text-pink-600 bg-pink-50',
  new_work: 'text-indigo-600 bg-indigo-50',
};

interface NotificationPanelProps {
  onClose: () => void;
}

export function NotificationPanel({ onClose }: NotificationPanelProps) {
  const unreadCount = notifications.filter(n => !n.isRead).length;

  return (
    <>
      {/* Backdrop */}
      <div 
        className="fixed inset-0 bg-black/20 backdrop-blur-sm z-40"
        onClick={onClose}
      />
      
      {/* Panel */}
      <div className="fixed top-0 right-0 h-full w-full md:w-[450px] bg-white shadow-2xl z-50 flex flex-col">
        {/* Header */}
        <div className="p-6 border-b border-slate-200">
          <div className="flex items-center justify-between mb-2">
            <div className="flex items-center gap-2">
              <h2 className="text-slate-900">Notifications</h2>
              {unreadCount > 0 && (
                <Badge className="bg-blue-600">
                  {unreadCount} new
                </Badge>
              )}
            </div>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
          <p className="text-sm text-slate-600">
            Stay updated with your network activities
          </p>
        </div>

        {/* Notifications List */}
        <ScrollArea className="flex-1">
          <div className="p-4">
            {/* Unread Notifications */}
            {notifications.filter(n => !n.isRead).length > 0 && (
              <div className="mb-6">
                <h3 className="text-sm text-slate-900 mb-3 px-2">New</h3>
                <div className="space-y-2">
                  {notifications.filter(n => !n.isRead).map((notification) => {
                    const Icon = notificationIcons[notification.type];
                    const colorClass = notificationColors[notification.type];
                    const isConnectionRequest = notification.type === 'connection_request';
                    
                    return (
                      <div 
                        key={notification.id} 
                        className="p-4 rounded-lg bg-blue-50/50 hover:bg-blue-50 transition-colors border border-blue-100"
                      >
                        <div className="flex gap-3">
                          <Avatar className="w-12 h-12 flex-shrink-0 cursor-pointer">
                            <AvatarImage src={notification.user.imageUrl} alt={notification.user.name} />
                            <AvatarFallback>{notification.user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <p className="text-sm text-slate-900">
                                <span className="font-medium cursor-pointer hover:text-blue-600">{notification.user.name}</span>
                                {' '}
                                <span className="text-slate-600">{notification.content}</span>
                              </p>
                              <div className={`w-8 h-8 rounded-full ${colorClass} flex items-center justify-center flex-shrink-0`}>
                                <Icon className="w-4 h-4" />
                              </div>
                            </div>
                            <p className="text-xs text-slate-500 mb-2">{notification.user.title}</p>
                            <p className="text-xs text-slate-500 mb-3">{notification.timestamp}</p>
                            
                            {/* Action Buttons for Connection Requests */}
                            {isConnectionRequest && (
                              <div className="flex gap-2">
                                <Button size="sm" className="flex-1 h-8 bg-blue-600 hover:bg-blue-700">
                                  <Check className="w-3.5 h-3.5 mr-1" />
                                  Accept
                                </Button>
                                <Button size="sm" variant="outline" className="flex-1 h-8">
                                  <XIcon className="w-3.5 h-3.5 mr-1" />
                                  Decline
                                </Button>
                              </div>
                            )}
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}

            {/* Read Notifications */}
            {notifications.filter(n => n.isRead).length > 0 && (
              <div>
                <h3 className="text-sm text-slate-900 mb-3 px-2">Earlier</h3>
                <div className="space-y-2">
                  {notifications.filter(n => n.isRead).map((notification) => {
                    const Icon = notificationIcons[notification.type];
                    const colorClass = notificationColors[notification.type];
                    
                    return (
                      <div 
                        key={notification.id} 
                        className="p-4 rounded-lg hover:bg-slate-50 transition-colors cursor-pointer"
                      >
                        <div className="flex gap-3">
                          <Avatar className="w-12 h-12 flex-shrink-0">
                            <AvatarImage src={notification.user.imageUrl} alt={notification.user.name} />
                            <AvatarFallback>{notification.user.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                          </Avatar>
                          
                          <div className="flex-1 min-w-0">
                            <div className="flex items-start justify-between gap-2 mb-1">
                              <p className="text-sm text-slate-900">
                                <span className="font-medium cursor-pointer hover:text-blue-600">{notification.user.name}</span>
                                {' '}
                                <span className="text-slate-600">{notification.content}</span>
                              </p>
                              <div className={`w-8 h-8 rounded-full ${colorClass} flex items-center justify-center flex-shrink-0`}>
                                <Icon className="w-4 h-4" />
                              </div>
                            </div>
                            <p className="text-xs text-slate-500 mb-1">{notification.user.title}</p>
                            <p className="text-xs text-slate-500">{notification.timestamp}</p>
                          </div>
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>
            )}
          </div>
        </ScrollArea>

        {/* Footer */}
        <div className="p-4 border-t border-slate-200">
          <Button variant="ghost" className="w-full">
            Mark all as read
          </Button>
        </div>
      </div>
    </>
  );
}
