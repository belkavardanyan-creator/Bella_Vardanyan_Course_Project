import { MapPin, UserPlus, MessageSquare, Check } from 'lucide-react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { toast } from 'sonner@2.0.3';
import { Professional } from '../App';
import { useState } from 'react';

interface ProfessionalCardProps {
  professional: Professional;
  onViewProfile: (professional: Professional) => void;
  onMessage: (professional: Professional) => void;
  onToggleConnection: (professional: Professional) => Promise<void>;
}

export function ProfessionalCard({ professional, onViewProfile, onMessage, onToggleConnection }: ProfessionalCardProps) {
  const [isSaving, setIsSaving] = useState(false);

  const handleConnect = async (e: React.MouseEvent) => {
    e.stopPropagation();
    if (isSaving) return;
    setIsSaving(true);
    try {
      await onToggleConnection(professional);
      toast.success(
        professional.isConnected
          ? `Disconnected from ${professional.name}`
          : `Connection request sent to ${professional.name}`
      );
    } catch {
      toast.error('Could not update connection');
    } finally {
      setIsSaving(false);
    }
  };

  const handleMessage = (e: React.MouseEvent) => {
    e.stopPropagation();
    onMessage(professional);
  };

  return (
    <Card 
      className="overflow-hidden hover:shadow-lg transition-all cursor-pointer group"
      onClick={() => onViewProfile(professional)}
    >
      <div className="h-24 bg-gradient-to-r from-blue-500 to-purple-500" />
      
      <div className="p-6 -mt-12">
        <div className="flex justify-center mb-4">
          <Avatar className="w-20 h-20 border-4 border-white shadow-lg">
            <AvatarImage src={professional.imageUrl} alt={professional.name} />
            <AvatarFallback>{professional.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
          </Avatar>
        </div>

        <div className="text-center mb-4">
          <h3 className="text-slate-900 mb-1">{professional.name}</h3>
          <p className="text-slate-600 text-sm mb-2">{professional.title}</p>
          <Badge variant="secondary" className="mb-2">
            {professional.profession}
          </Badge>
          <div className="flex items-center justify-center gap-1 text-slate-500 text-xs">
            <MapPin className="w-3 h-3" />
            <span>{professional.location}</span>
          </div>
        </div>

        <p className="text-slate-600 text-sm text-center mb-4 line-clamp-2">
          {professional.bio}
        </p>

        <div className="flex flex-wrap gap-1 mb-4 justify-center">
          {professional.skills.slice(0, 3).map((skill, index) => (
            <Badge key={index} variant="outline" className="text-xs">
              {skill}
            </Badge>
          ))}
          {professional.skills.length > 3 && (
            <Badge variant="outline" className="text-xs">
              +{professional.skills.length - 3}
            </Badge>
          )}
        </div>

        <div className="text-center text-xs text-slate-500 mb-4">
          {professional.connections.toLocaleString()} connections
        </div>

        <div className="flex gap-2">
          {professional.isConnected ? (
            <Button 
              variant="outline" 
              className="flex-1"
              onClick={handleConnect}
              disabled={isSaving}
            >
              <Check className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Connected'}
            </Button>
          ) : (
            <Button 
              variant="default" 
              className="flex-1"
              onClick={handleConnect}
              disabled={isSaving}
            >
              <UserPlus className="w-4 h-4 mr-2" />
              {isSaving ? 'Saving...' : 'Connect'}
            </Button>
          )}
          <Button 
            variant="outline" 
            size="icon"
            onClick={handleMessage}
          >
            <MessageSquare className="w-4 h-4" />
          </Button>
        </div>
      </div>
    </Card>
  );
}
