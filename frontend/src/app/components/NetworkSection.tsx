import { useState } from 'react';
import { Card } from './ui/card';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Badge } from './ui/badge';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { 
  MessageSquare, 
  UserPlus, 
  UserMinus, 
  Search, 
  Filter,
  MoreVertical,
  TrendingUp,
  Users,
  Award,
  Eye,
  UserCheck,
  X,
  Check,
  ChevronDown
} from 'lucide-react';
import {
  DropdownMenu,
  DropdownMenuContent,
  DropdownMenuItem,
  DropdownMenuTrigger,
  DropdownMenuSeparator,
} from './ui/dropdown-menu';
import { Select, SelectContent, SelectItem, SelectTrigger, SelectValue } from './ui/select';
import { Professional } from '../App';
import { toast } from 'sonner@2.0.3';

interface Connection extends Professional {
  status: 'connected' | 'pending-sent' | 'pending-received';
  connectedDate?: string;
  mutualConnections: number;
  industry?: string;
  endorsements?: number;
}

const mockConnections: Connection[] = [
  {
    id: '1',
    name: 'Michael Rodriguez',
    profession: 'Marketing',
    title: 'Marketing Director',
    location: 'New York, NY',
    bio: 'Strategic marketing leader with expertise in digital marketing and brand development.',
    skills: ['Digital Marketing', 'SEO', 'Brand Strategy', 'Analytics', 'Content Marketing'],
    experience: '8 years',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    connections: 890,
    isConnected: true,
    status: 'connected',
    connectedDate: '2 days ago',
    mutualConnections: 12,
    industry: 'Marketing',
    endorsements: 45,
  },
  {
    id: '2',
    name: 'Jessica Thompson',
    profession: 'Finance',
    title: 'Financial Analyst',
    location: 'Chicago, IL',
    bio: 'Helping businesses make data-driven financial decisions. CFA Level III candidate.',
    skills: ['Financial Modeling', 'Excel', 'Data Analysis', 'Forecasting', 'Risk Management'],
    experience: '7 years',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
    connections: 780,
    isConnected: true,
    status: 'connected',
    connectedDate: '5 days ago',
    mutualConnections: 8,
    industry: 'Finance',
    endorsements: 32,
  },
  {
    id: '3',
    name: 'Sarah Chen',
    profession: 'Software Engineering',
    title: 'Senior Software Engineer',
    location: 'San Francisco, CA',
    bio: 'Passionate about building scalable systems and mentoring junior developers.',
    skills: ['React', 'Node.js', 'AWS', 'Python', 'System Design'],
    experience: '10+ years',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    connections: 1250,
    isConnected: false,
    status: 'pending-sent',
    mutualConnections: 15,
    industry: 'Technology',
    endorsements: 78,
  },
  {
    id: '4',
    name: 'David Kim',
    profession: 'Design',
    title: 'UX/UI Designer',
    location: 'Seattle, WA',
    bio: 'Creating beautiful and intuitive user experiences.',
    skills: ['Figma', 'User Research', 'Prototyping', 'Design Systems', 'UI/UX'],
    experience: '6 years',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    connections: 1100,
    isConnected: false,
    status: 'pending-received',
    mutualConnections: 22,
    industry: 'Design',
    endorsements: 56,
  },
  {
    id: '5',
    name: 'Alex Martinez',
    profession: 'Product Management',
    title: 'Product Manager',
    location: 'Austin, TX',
    bio: 'Building products that users love. Focus on data-driven decision making.',
    skills: ['Product Strategy', 'Agile', 'User Analytics', 'Roadmapping', 'Stakeholder Management'],
    experience: '9 years',
    imageUrl: 'https://images.unsplash.com/photo-1506794778202-cad84cf45f1d?w=400',
    connections: 950,
    isConnected: true,
    status: 'connected',
    connectedDate: '1 week ago',
    mutualConnections: 18,
    industry: 'Technology',
    endorsements: 41,
  },
  {
    id: '6',
    name: 'Sophie Anderson',
    profession: 'Data Science',
    title: 'Data Scientist',
    location: 'Boston, MA',
    bio: 'Turning data into insights. Machine learning enthusiast.',
    skills: ['Python', 'Machine Learning', 'SQL', 'Data Visualization', 'Statistics'],
    experience: '5 years',
    imageUrl: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=400',
    connections: 680,
    isConnected: true,
    status: 'connected',
    connectedDate: '1 week ago',
    mutualConnections: 10,
    industry: 'Technology',
    endorsements: 38,
  },
  {
    id: '7',
    name: 'Chris Taylor',
    profession: 'DevOps',
    title: 'Senior DevOps Engineer',
    location: 'San Diego, CA',
    bio: 'Infrastructure automation and cloud architecture specialist.',
    skills: ['Kubernetes', 'Docker', 'AWS', 'CI/CD', 'Terraform'],
    experience: '8 years',
    imageUrl: 'https://images.unsplash.com/photo-1463453091185-61582044d556?w=400',
    connections: 720,
    isConnected: true,
    status: 'connected',
    connectedDate: '2 weeks ago',
    mutualConnections: 14,
    industry: 'Technology',
    endorsements: 29,
  },
  {
    id: '8',
    name: 'Emily Watson',
    profession: 'Healthcare',
    title: 'Clinical Psychologist',
    location: 'Boston, MA',
    bio: 'Specialized in cognitive behavioral therapy and mental health advocacy.',
    skills: ['CBT', 'Mental Health', 'Counseling', 'Research', 'Patient Care'],
    experience: '12 years',
    imageUrl: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=400',
    connections: 650,
    isConnected: false,
    status: 'pending-sent',
    mutualConnections: 7,
    industry: 'Healthcare',
    endorsements: 51,
  },
  {
    id: '9',
    name: 'Robert Chen',
    profession: 'Legal',
    title: 'Corporate Attorney',
    location: 'Washington, DC',
    bio: 'Specializing in corporate law and compliance.',
    skills: ['Corporate Law', 'Compliance', 'Contract Negotiation', 'Legal Research'],
    experience: '11 years',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    connections: 820,
    isConnected: false,
    status: 'pending-received',
    mutualConnections: 9,
    industry: 'Legal',
    endorsements: 43,
  },
  {
    id: '10',
    name: 'Maria Garcia',
    profession: 'Human Resources',
    title: 'HR Director',
    location: 'Miami, FL',
    bio: 'Building inclusive workplace cultures. Talent acquisition and development expert.',
    skills: ['Talent Acquisition', 'Employee Relations', 'Performance Management', 'DEI'],
    experience: '10 years',
    imageUrl: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?w=400',
    connections: 1150,
    isConnected: true,
    status: 'connected',
    connectedDate: '3 weeks ago',
    mutualConnections: 25,
    industry: 'Human Resources',
    endorsements: 67,
  },
];

const connectionSuggestions: Connection[] = [
  {
    id: '11',
    name: 'Lisa Wang',
    profession: 'Engineering',
    title: 'Engineering Manager',
    location: 'San Francisco, CA',
    bio: 'Leading high-performing engineering teams. Focus on scalable architecture.',
    skills: ['Team Leadership', 'System Design', 'Microservices', 'AWS', 'Mentoring'],
    experience: '12 years',
    imageUrl: 'https://images.unsplash.com/photo-1534528741775-53994a69daeb?w=400',
    connections: 980,
    isConnected: false,
    status: 'connected',
    mutualConnections: 34,
    industry: 'Technology',
  },
  {
    id: '12',
    name: 'Thomas Brown',
    profession: 'Sales',
    title: 'Sales Director',
    location: 'Dallas, TX',
    bio: 'B2B sales expert. Building long-term client relationships.',
    skills: ['Enterprise Sales', 'Account Management', 'Negotiation', 'CRM', 'Lead Generation'],
    experience: '9 years',
    imageUrl: 'https://images.unsplash.com/photo-1519085360753-af0119f7cbe7?w=400',
    connections: 1340,
    isConnected: false,
    status: 'connected',
    mutualConnections: 28,
    industry: 'Sales',
  },
  {
    id: '13',
    name: 'Jennifer Lee',
    profession: 'Content Strategy',
    title: 'Content Strategist',
    location: 'Portland, OR',
    bio: 'Creating content that resonates. SEO and storytelling expert.',
    skills: ['Content Strategy', 'SEO', 'Copywriting', 'Editorial Planning', 'Brand Voice'],
    experience: '6 years',
    imageUrl: 'https://images.unsplash.com/photo-1487412720507-e7ab37603c6f?w=400',
    connections: 670,
    isConnected: false,
    status: 'connected',
    mutualConnections: 19,
    industry: 'Marketing',
  },
];

interface NetworkSectionProps {
  onViewProfile: (professional: Professional) => void;
  onMessage: (professional: Professional) => void;
}

export function NetworkSection({ onViewProfile, onMessage }: NetworkSectionProps) {
  const [connections, setConnections] = useState<Connection[]>(mockConnections);
  const [suggestions, setSuggestions] = useState<Connection[]>(connectionSuggestions);
  const [searchQuery, setSearchQuery] = useState('');
  const [selectedStatus, setSelectedStatus] = useState<string>('all');
  const [sortBy, setSortBy] = useState<string>('recent');

  // Filter connections based on search and status
  const filteredConnections = connections.filter(connection => {
    const matchesSearch = connection.name.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         connection.title.toLowerCase().includes(searchQuery.toLowerCase()) ||
                         connection.profession.toLowerCase().includes(searchQuery.toLowerCase());
    
    const matchesStatus = selectedStatus === 'all' || connection.status === selectedStatus;
    
    return matchesSearch && matchesStatus;
  }).sort((a, b) => {
    if (sortBy === 'name') {
      return a.name.localeCompare(b.name);
    } else if (sortBy === 'mutual') {
      return b.mutualConnections - a.mutualConnections;
    }
    // Default: recent
    return 0;
  });

  const connectedCount = connections.filter(c => c.status === 'connected').length;
  const pendingSentCount = connections.filter(c => c.status === 'pending-sent').length;
  const pendingReceivedCount = connections.filter(c => c.status === 'pending-received').length;

  // Group connections by industry
  const connectionsByIndustry = connections
    .filter(c => c.status === 'connected' && c.industry)
    .reduce((acc, connection) => {
      const industry = connection.industry!;
      acc[industry] = (acc[industry] || 0) + 1;
      return acc;
    }, {} as Record<string, number>);

  const handleAcceptConnection = (connectionId: string) => {
    setConnections(connections.map(c => 
      c.id === connectionId 
        ? { ...c, status: 'connected' as const, connectedDate: 'Just now' }
        : c
    ));
  };

  const handleDeclineConnection = (connectionId: string) => {
    setConnections(connections.filter(c => c.id !== connectionId));
  };

  const handleRemoveConnection = (connectionId: string) => {
    setConnections(connections.filter(c => c.id !== connectionId));
  };

  const handleCancelRequest = (connectionId: string) => {
    setConnections(connections.filter(c => c.id !== connectionId));
  };

  return (
    <div className="space-y-6">
      {/* Network Overview Stats */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Users className="w-8 h-8 text-blue-600" />
            <TrendingUp className="w-5 h-5 text-green-600" />
          </div>
          <p className="text-slate-600 text-sm">Total Connections</p>
          <p className="text-slate-900 mt-1">{connectedCount}</p>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <UserPlus className="w-8 h-8 text-orange-600" />
            <Badge variant="secondary">{pendingReceivedCount}</Badge>
          </div>
          <p className="text-slate-600 text-sm">Pending Requests</p>
          <p className="text-slate-900 mt-1">Received</p>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <UserCheck className="w-8 h-8 text-purple-600" />
            <Badge variant="secondary">{pendingSentCount}</Badge>
          </div>
          <p className="text-slate-600 text-sm">Sent Requests</p>
          <p className="text-slate-900 mt-1">Awaiting Response</p>
        </Card>
        
        <Card className="p-6">
          <div className="flex items-center justify-between mb-2">
            <Eye className="w-8 h-8 text-green-600" />
            <span className="text-green-600 text-sm">+12%</span>
          </div>
          <p className="text-slate-600 text-sm">Profile Views</p>
          <p className="text-slate-900 mt-1">342 this week</p>
        </Card>
      </div>

      {/* Main Network Management */}
      <Tabs defaultValue="connections" className="w-full">
        <TabsList className="grid w-full grid-cols-2 max-w-xl">
          <TabsTrigger value="connections">
            My Network ({connectedCount})
          </TabsTrigger>
          <TabsTrigger value="suggestions">
            Suggestions ({suggestions.length})
          </TabsTrigger>
        </TabsList>

        {/* Connections Tab */}
        <TabsContent value="connections" className="space-y-4">
          {/* Search and Filter Bar */}
          <Card className="p-4">
            <div className="flex flex-col lg:flex-row gap-4">
              <div className="flex-1 relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input
                  placeholder="Search connections by name, title, or profession..."
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                  className="pl-10"
                />
              </div>
              
              <div className="flex gap-2">
                <Select value={selectedStatus} onValueChange={setSelectedStatus}>
                  <SelectTrigger className="w-[180px]">
                    <Filter className="w-4 h-4 mr-2" />
                    <SelectValue placeholder="Filter by status" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="all">All ({connections.length})</SelectItem>
                    <SelectItem value="connected">Connected ({connectedCount})</SelectItem>
                    <SelectItem value="pending-sent">Sent ({pendingSentCount})</SelectItem>
                    <SelectItem value="pending-received">Received ({pendingReceivedCount})</SelectItem>
                  </SelectContent>
                </Select>

                <Select value={sortBy} onValueChange={setSortBy}>
                  <SelectTrigger className="w-[180px]">
                    <SelectValue placeholder="Sort by" />
                  </SelectTrigger>
                  <SelectContent>
                    <SelectItem value="recent">Most Recent</SelectItem>
                    <SelectItem value="name">Name (A-Z)</SelectItem>
                    <SelectItem value="mutual">Mutual Connections</SelectItem>
                  </SelectContent>
                </Select>
              </div>
            </div>
          </Card>

          {/* Connection List */}
          <div className="grid grid-cols-1 gap-4">
            {filteredConnections.length === 0 ? (
              <Card className="p-12 text-center">
                <Users className="w-12 h-12 text-slate-300 mx-auto mb-4" />
                <p className="text-slate-600">No connections found</p>
                <p className="text-slate-500 text-sm mt-2">Try adjusting your search or filters</p>
              </Card>
            ) : (
              filteredConnections.map((connection) => (
                <Card key={connection.id} className="p-6 hover:shadow-md transition-shadow">
                  <div className="flex items-start gap-4">
                    <Avatar 
                      className="w-16 h-16 cursor-pointer" 
                      onClick={() => onViewProfile(connection)}
                    >
                      <AvatarImage src={connection.imageUrl} alt={connection.name} />
                      <AvatarFallback>{connection.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                    </Avatar>
                    
                    <div className="flex-1 min-w-0">
                      <div className="flex items-start justify-between gap-4 mb-2">
                        <div className="flex-1 min-w-0">
                          <h4 
                            className="text-slate-900 cursor-pointer hover:text-blue-600 transition-colors truncate"
                            onClick={() => onViewProfile(connection)}
                          >
                            {connection.name}
                          </h4>
                          <p className="text-slate-600 text-sm truncate">{connection.title}</p>
                          <p className="text-slate-500 text-sm">{connection.location}</p>
                        </div>
                        
                        <DropdownMenu>
                          <DropdownMenuTrigger asChild>
                            <Button variant="ghost" size="icon">
                              <MoreVertical className="w-4 h-4" />
                            </Button>
                          </DropdownMenuTrigger>
                          <DropdownMenuContent align="end">
                            <DropdownMenuItem onClick={() => onViewProfile(connection)}>
                              <Eye className="w-4 h-4 mr-2" />
                              View Profile
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => onMessage(connection)}>
                              <MessageSquare className="w-4 h-4 mr-2" />
                              Send Message
                            </DropdownMenuItem>
                            <DropdownMenuItem onClick={() => toast.success(`Endorsed ${connection.name}`)}>
                              <Award className="w-4 h-4 mr-2" />
                              Endorse Skills
                            </DropdownMenuItem>
                            <DropdownMenuSeparator />
                            {connection.status === 'connected' && (
                              <DropdownMenuItem 
                                className="text-red-600"
                                onClick={() => handleRemoveConnection(connection.id)}
                              >
                                <UserMinus className="w-4 h-4 mr-2" />
                                Remove Connection
                              </DropdownMenuItem>
                            )}
                            {connection.status === 'pending-sent' && (
                              <DropdownMenuItem 
                                className="text-red-600"
                                onClick={() => handleCancelRequest(connection.id)}
                              >
                                <X className="w-4 h-4 mr-2" />
                                Cancel Request
                              </DropdownMenuItem>
                            )}
                          </DropdownMenuContent>
                        </DropdownMenu>
                      </div>
                      
                      <div className="flex flex-wrap gap-2 mb-3">
                        {connection.skills.slice(0, 3).map((skill, idx) => (
                          <Badge key={idx} variant="secondary" className="text-xs">
                            {skill}
                          </Badge>
                        ))}
                        {connection.skills.length > 3 && (
                          <Badge variant="outline" className="text-xs">
                            +{connection.skills.length - 3} more
                          </Badge>
                        )}
                      </div>
                      
                      <div className="flex items-center gap-4 text-xs text-slate-600">
                        <span>{connection.mutualConnections} mutual connections</span>
                        {connection.endorsements && (
                          <span>{connection.endorsements} endorsements</span>
                        )}
                        {connection.connectedDate && (
                          <span>Connected {connection.connectedDate}</span>
                        )}
                      </div>
                      
                      {connection.status === 'pending-received' && (
                        <div className="flex gap-2 mt-4">
                          <Button 
                            size="sm" 
                            className="bg-blue-600 hover:bg-blue-700"
                            onClick={() => handleAcceptConnection(connection.id)}
                          >
                            <Check className="w-4 h-4 mr-2" />
                            Accept
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => handleDeclineConnection(connection.id)}
                          >
                            <X className="w-4 h-4 mr-2" />
                            Decline
                          </Button>
                        </div>
                      )}
                      
                      {connection.status === 'pending-sent' && (
                        <div className="mt-4">
                          <Badge variant="outline" className="text-orange-600 border-orange-300">
                            Request Pending
                          </Badge>
                        </div>
                      )}
                      
                      {connection.status === 'connected' && (
                        <div className="flex gap-2 mt-4">
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => onMessage(connection)}
                          >
                            <MessageSquare className="w-4 h-4 mr-2" />
                            Message
                          </Button>
                          <Button 
                            size="sm" 
                            variant="outline"
                            onClick={() => toast.success(`Endorsed ${connection.name}`)}
                          >
                            <Award className="w-4 h-4 mr-2" />
                            Endorse
                          </Button>
                        </div>
                      )}
                    </div>
                  </div>
                </Card>
              ))
            )}
          </div>
        </TabsContent>

        {/* Suggestions Tab */}
        <TabsContent value="suggestions" className="space-y-4">
          <Card className="p-6 bg-gradient-to-br from-blue-50 to-purple-50">
            <h3 className="text-slate-900 mb-2">People You May Know</h3>
            <p className="text-slate-600 text-sm mb-4">
              Based on your profile, industry, and mutual connections
            </p>
          </Card>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            {suggestions.map((suggestion) => (
              <Card key={suggestion.id} className="p-6 hover:shadow-md transition-shadow">
                <div className="flex items-start gap-4">
                  <Avatar 
                    className="w-16 h-16 cursor-pointer"
                    onClick={() => onViewProfile(suggestion)}
                  >
                    <AvatarImage src={suggestion.imageUrl} alt={suggestion.name} />
                    <AvatarFallback>{suggestion.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                  </Avatar>
                  
                  <div className="flex-1 min-w-0">
                    <h4 
                      className="text-slate-900 cursor-pointer hover:text-blue-600 transition-colors truncate"
                      onClick={() => onViewProfile(suggestion)}
                    >
                      {suggestion.name}
                    </h4>
                    <p className="text-slate-600 text-sm truncate">{suggestion.title}</p>
                    <p className="text-slate-500 text-sm mb-3">{suggestion.location}</p>
                    
                    <div className="flex items-center gap-2 mb-4">
                      <Users className="w-4 h-4 text-slate-400" />
                      <span className="text-xs text-slate-600">
                        {suggestion.mutualConnections} mutual connections
                      </span>
                    </div>
                    
                    <div className="flex gap-2">
                      <Button
                        size="sm"
                        className="bg-blue-600 hover:bg-blue-700"
                        onClick={() => {
                          setSuggestions((prev) => prev.filter((item) => item.id !== suggestion.id));
                          toast.success(`Connection request sent to ${suggestion.name}`);
                        }}
                      >
                        <UserPlus className="w-4 h-4 mr-2" />
                        Connect
                      </Button>
                      <Button 
                        size="sm" 
                        variant="outline"
                        onClick={() => onViewProfile(suggestion)}
                      >
                        View Profile
                      </Button>
                    </div>
                  </div>
                </div>
              </Card>
            ))}
          </div>
        </TabsContent>
      </Tabs>
    </div>
  );
}
