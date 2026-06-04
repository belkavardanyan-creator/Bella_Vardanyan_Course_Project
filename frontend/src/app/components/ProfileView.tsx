import { X, MapPin, Briefcase, Award, UserPlus, MessageSquare, Check } from 'lucide-react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Card } from './ui/card';
import { Separator } from './ui/separator';
import { Professional } from '../App';
import { toast } from 'sonner@2.0.3';
import { useState } from 'react';

interface ProfileViewProps {
  professional: Professional;
  onClose: () => void;
  onMessage: (professional: Professional) => void;
}

export function ProfileView({ professional, onClose, onMessage }: ProfileViewProps) {
  const [isConnected, setIsConnected] = useState(professional.isConnected);

  const handleConnect = () => {
    setIsConnected(true);
    toast.success(`Connection request sent to ${professional.name}`);
  };

  const handleMessage = () => {
    onMessage(professional);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl max-h-[90vh] overflow-y-auto">
        <div className="sticky top-0 bg-white z-10 p-4 border-b border-slate-200 flex justify-between items-center">
          <h3 className="text-slate-900">Professional Profile</h3>
          <Button variant="ghost" size="icon" onClick={onClose}>
            <X className="w-5 h-5" />
          </Button>
        </div>

        <div className="h-32 bg-gradient-to-r from-blue-500 to-purple-500" />

        <div className="p-8 -mt-16">
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <div className="flex flex-col items-center md:items-start">
              <Avatar className="w-32 h-32 border-4 border-white shadow-lg mb-4">
                <AvatarImage src={professional.imageUrl} alt={professional.name} />
                <AvatarFallback className="text-2xl">
                  {professional.name.split(' ').map(n => n[0]).join('')}
                </AvatarFallback>
              </Avatar>
              
              <div className="flex gap-2">
                {isConnected ? (
                  <Button variant="outline" disabled>
                    <Check className="w-4 h-4 mr-2" />
                    Connected
                  </Button>
                ) : (
                  <Button onClick={handleConnect}>
                    <UserPlus className="w-4 h-4 mr-2" />
                    Connect
                  </Button>
                )}
                <Button variant="outline" onClick={handleMessage}>
                  <MessageSquare className="w-4 h-4 mr-2" />
                  Message
                </Button>
              </div>
            </div>

            <div className="flex-1">
              <h2 className="text-slate-900 mb-2">{professional.name}</h2>
              <p className="text-slate-600 text-lg mb-3">{professional.title}</p>
              
              <div className="flex flex-wrap gap-3 mb-4">
                <Badge className="gap-1">
                  <Briefcase className="w-3 h-3" />
                  {professional.profession}
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <MapPin className="w-3 h-3" />
                  {professional.location}
                </Badge>
                <Badge variant="secondary" className="gap-1">
                  <Award className="w-3 h-3" />
                  {professional.experience}
                </Badge>
              </div>

              <div className="text-slate-500 text-sm">
                {professional.connections.toLocaleString()} connections
              </div>
            </div>
          </div>

          <Separator className="my-6" />

          <div className="space-y-6">
            <div>
              <h3 className="text-slate-900 mb-3">About</h3>
              <p className="text-slate-600 leading-relaxed">{professional.bio}</p>
            </div>

            <Separator />

            <div>
              <h3 className="text-slate-900 mb-3">Skills & Expertise</h3>
              <div className="flex flex-wrap gap-2">
                {professional.skills.map((skill, index) => (
                  <Badge key={index} variant="secondary">
                    {skill}
                  </Badge>
                ))}
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-slate-900 mb-3">Experience</h3>
              <div className="space-y-4">
                <div className="flex gap-4">
                  <div className="w-12 h-12 rounded-lg bg-blue-100 flex items-center justify-center flex-shrink-0">
                    <Briefcase className="w-6 h-6 text-blue-600" />
                  </div>
                  <div>
                    <h4 className="text-slate-900 mb-1">{professional.title}</h4>
                    <p className="text-slate-600 text-sm mb-1">Current Position</p>
                    <p className="text-slate-500 text-sm">{professional.experience} of experience</p>
                  </div>
                </div>
              </div>
            </div>

            <Separator />

            <div>
              <h3 className="text-slate-900 mb-3">Open to Collaborate On</h3>
              <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-slate-700">Mentorship opportunities</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-slate-700">Project collaboration</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-slate-700">Knowledge sharing</p>
                </div>
                <div className="p-4 rounded-lg bg-slate-50 border border-slate-200">
                  <p className="text-slate-700">Networking events</p>
                </div>
              </div>
            </div>
          </div>
        </div>
      </Card>
    </div>
  );
}
