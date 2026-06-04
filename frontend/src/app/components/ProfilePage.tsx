import { useEffect, useRef, useState } from 'react';
import { Card } from './ui/card';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Textarea } from './ui/textarea';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Avatar, AvatarFallback, AvatarImage } from './ui/avatar';
import { Badge } from './ui/badge';
import { apiGet, apiPut } from '../lib/api';
import { resolveAvatarUrl } from '../lib/avatar';
import { toast } from 'sonner@2.0.3';
import { Upload } from 'lucide-react';

type UserProfile = {
  id: number;
  full_name: string;
  email: string | null;
  phone: string | null;
  title: string | null;
  profession: string | null;
  location: string | null;
  bio: string | null;
  avatar_url: string | null;
  open_to: string | null;
};

export function ProfilePage() {
  const [profile, setProfile] = useState<UserProfile | null>(null);
  const [isSaving, setIsSaving] = useState(false);
  const [photoPreview, setPhotoPreview] = useState<string | null>(null);
  const [pendingPhotoData, setPendingPhotoData] = useState<string | null>(null);
  const fileInputRef = useRef<HTMLInputElement>(null);

  const loadProfile = async () => {
    const res = await apiGet<UserProfile>('/api/profile.php');
    if (!res.ok) {
      toast.error(res.error || 'Could not load profile');
      return;
    }
    setProfile(res.data);
    setPhotoPreview(null);
    setPendingPhotoData(null);
  };

  useEffect(() => {
    void loadProfile();
  }, []);

  const handlePhotoSelect = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;
    if (!file.type.startsWith('image/')) {
      toast.error('Please choose an image file (JPEG, PNG, or WebP)');
      return;
    }
    if (file.size > 2 * 1024 * 1024) {
      toast.error('Image must be 2MB or smaller');
      return;
    }
    const reader = new FileReader();
    reader.onload = () => {
      const dataUrl = reader.result as string;
      setPhotoPreview(dataUrl);
      setPendingPhotoData(dataUrl);
    };
    reader.readAsDataURL(file);
    e.target.value = '';
  };

  const saveProfile = async () => {
    if (!profile) return;
    setIsSaving(true);
    const payload: Record<string, string> = {
      fullName: profile.full_name,
      title: profile.title || '',
      profession: profile.profession || '',
      location: profile.location || '',
      bio: profile.bio || '',
      openTo: profile.open_to || '',
      phone: profile.phone || '',
    };
    if (pendingPhotoData) {
      payload.avatarData = pendingPhotoData;
    }
    const res = await apiPut<UserProfile>('/api/profile.php', payload);
    setIsSaving(false);
    if (!res.ok) {
      toast.error(res.error || 'Could not save profile');
      return;
    }
    setProfile(res.data);
    setPhotoPreview(null);
    setPendingPhotoData(null);
    toast.success('Profile saved');
  };

  if (!profile) {
    return <div className="text-center py-12 text-muted-foreground">Loading profile...</div>;
  }

  const displayAvatar =
    photoPreview || resolveAvatarUrl(profile.avatar_url) || undefined;

  return (
    <div className="max-w-4xl mx-auto px-4 py-8">
      <Card className="p-6">
        <Tabs defaultValue="profile">
          <TabsList className="grid w-full grid-cols-5 mb-6">
            <TabsTrigger value="profile">Profile</TabsTrigger>
            <TabsTrigger value="network">Network</TabsTrigger>
            <TabsTrigger value="posts">Posts</TabsTrigger>
            <TabsTrigger value="about">About me</TabsTrigger>
            <TabsTrigger value="open">Open to</TabsTrigger>
          </TabsList>

          <TabsContent value="profile" className="space-y-6">
            <div className="flex flex-col md:flex-row gap-6 items-start">
              <div className="flex flex-col items-center gap-3">
                <Avatar className="w-28 h-28">
                  <AvatarImage src={displayAvatar} alt={profile.full_name} />
                  <AvatarFallback>
                    {profile.full_name
                      .split(' ')
                      .map((n) => n[0])
                      .join('')}
                  </AvatarFallback>
                </Avatar>
                <input
                  ref={fileInputRef}
                  type="file"
                  accept="image/jpeg,image/png,image/webp"
                  className="hidden"
                  onChange={handlePhotoSelect}
                />
                <Button
                  type="button"
                  variant="outline"
                  size="sm"
                  onClick={() => fileInputRef.current?.click()}
                >
                  <Upload className="w-4 h-4 mr-2" />
                  Upload photo
                </Button>
                <p className="text-xs text-muted-foreground text-center max-w-[140px]">
                  JPEG, PNG, or WebP · max 2MB
                </p>
              </div>
              <div className="flex-1 space-y-3 w-full">
                <div>
                  <Label>Full name</Label>
                  <Input
                    value={profile.full_name}
                    onChange={(e) => setProfile({ ...profile, full_name: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Title</Label>
                  <Input
                    value={profile.title || ''}
                    onChange={(e) => setProfile({ ...profile, title: e.target.value })}
                  />
                </div>
                <div>
                  <Label>Location</Label>
                  <Input
                    value={profile.location || ''}
                    onChange={(e) => setProfile({ ...profile, location: e.target.value })}
                  />
                </div>
              </div>
            </div>
            <Button
              onClick={() => void saveProfile()}
              disabled={isSaving}
              style={{ backgroundColor: '#2e4556' }}
              className="text-white"
            >
              {isSaving ? 'Saving...' : 'Save profile'}
            </Button>
          </TabsContent>

          <TabsContent value="network">
            <p className="text-muted-foreground mb-4">Your professional network overview.</p>
            <div className="grid gap-3">
              <Badge variant="secondary">Product Managers Network</Badge>
              <Badge variant="secondary">Tech Leaders Forum</Badge>
              <Badge variant="secondary">Agile Practitioners</Badge>
            </div>
          </TabsContent>

          <TabsContent value="posts">
            <p className="text-muted-foreground">
              Share updates with your network. Your recent posts will appear here.
            </p>
            <Card className="p-4 mt-4 bg-muted">
              <p className="text-sm text-muted-foreground">
                No posts yet. Start sharing your professional journey.
              </p>
            </Card>
          </TabsContent>

          <TabsContent value="about" className="space-y-4">
            <div>
              <Label>About me</Label>
              <Textarea
                rows={5}
                value={profile.bio || ''}
                onChange={(e) => setProfile({ ...profile, bio: e.target.value })}
              />
            </div>
            <div>
              <Label>Profession</Label>
              <Input
                value={profile.profession || ''}
                onChange={(e) => setProfile({ ...profile, profession: e.target.value })}
              />
            </div>
            <Button
              onClick={() => void saveProfile()}
              style={{ backgroundColor: '#2e4556' }}
              className="text-white"
            >
              Save about me
            </Button>
          </TabsContent>

          <TabsContent value="open" className="space-y-4">
            <div>
              <Label>Open to</Label>
              <Textarea
                rows={4}
                placeholder="e.g. Mentoring, collaborations, full-time roles..."
                value={profile.open_to || ''}
                onChange={(e) => setProfile({ ...profile, open_to: e.target.value })}
              />
            </div>
            <Button
              onClick={() => void saveProfile()}
              style={{ backgroundColor: '#2e4556' }}
              className="text-white"
            >
              Save preferences
            </Button>
          </TabsContent>
        </Tabs>
      </Card>
    </div>
  );
}
