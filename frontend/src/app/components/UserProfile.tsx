import { useState } from 'react';
import { X, Settings, User, Briefcase, Calendar, Shield, Palette, Bell, Lock, EyeOff, Users, Clock, Plus, Trash2 } from 'lucide-react';
import { Button } from './ui/button';
import { Card } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { Badge } from './ui/badge';
import { Separator } from './ui/separator';
import { Input } from './ui/input';
import { Label } from './ui/label';
import { Switch } from './ui/switch';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Textarea } from './ui/textarea';

interface UserProfileProps {
  onClose: () => void;
}

export function UserProfile({ onClose }: UserProfileProps) {
  const [showSettings, setShowSettings] = useState(false);
  const [isEditing, setIsEditing] = useState(false);
  const [darkMode, setDarkMode] = useState(false);

  // Mock user data with editable state
  const [userData, setUserData] = useState({
    name: 'John Doe',
    title: 'Senior Product Manager',
    profession: 'Product Management',
    location: 'San Francisco, CA',
    bio: 'Passionate product manager with 8+ years of experience building user-centric products. Love connecting with fellow professionals and sharing insights.',
    email: 'john.doe@example.com',
    phone: '+1 (555) 123-4567',
    imageUrl: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?w=400',
    connections: 1542,
    networks: 24,
    savedEvents: 12,
    skills: ['Product Strategy', 'Agile', 'User Research', 'Data Analysis', 'Team Leadership'],
  });

  const [newSkill, setNewSkill] = useState('');

  // Mock networks data
  const userNetworks = [
    { id: '1', name: 'Product Managers Network', members: 2845, category: 'Product Management' },
    { id: '2', name: 'Tech Leaders Forum', members: 1523, category: 'Technology' },
    { id: '3', name: 'Agile Practitioners', members: 3201, category: 'Methodologies' },
    { id: '4', name: 'San Francisco Bay Area Professionals', members: 5632, category: 'Location' },
  ];

  const handleAddSkill = () => {
    if (newSkill.trim() && !userData.skills.includes(newSkill.trim())) {
      setUserData({
        ...userData,
        skills: [...userData.skills, newSkill.trim()]
      });
      setNewSkill('');
    }
  };

  const handleRemoveSkill = (skillToRemove: string) => {
    setUserData({
      ...userData,
      skills: userData.skills.filter(skill => skill !== skillToRemove)
    });
  };

  const handleSaveProfile = () => {
    setIsEditing(false);
    // Here you would typically save to a backend
  };

  if (showSettings) {
    return (
      <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
        <Card className="w-full max-w-4xl bg-white max-h-[90vh] flex flex-col">
          <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-white flex-shrink-0">
            <div className="flex items-center gap-3">
              <Button 
                variant="ghost" 
                size="icon" 
                onClick={() => setShowSettings(false)}
              >
                <X className="w-5 h-5" />
              </Button>
              <h2 className="text-slate-900">Settings</h2>
            </div>
          </div>

          <div className="p-6 overflow-y-auto flex-1">
            <Tabs defaultValue="profile" className="w-full">
              <TabsList className="grid w-full grid-cols-3 mb-6">
                <TabsTrigger value="profile">
                  <Palette className="w-4 h-4 mr-2" />
                  Appearance
                </TabsTrigger>
                <TabsTrigger value="privacy">
                  <Shield className="w-4 h-4 mr-2" />
                  Privacy
                </TabsTrigger>
                <TabsTrigger value="credentials">
                  <Lock className="w-4 h-4 mr-2" />
                  Credentials
                </TabsTrigger>
              </TabsList>

              {/* Appearance Tab */}
              <TabsContent value="profile" className="space-y-6">
                <div>
                  <h3 className="text-slate-900 mb-4">App Appearance</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#eaeaea' }}>
                      <div>
                        <p className="text-slate-900">Dark Mode</p>
                        <p className="text-sm text-slate-600">Switch to dark theme</p>
                      </div>
                      <Switch checked={darkMode} onCheckedChange={setDarkMode} />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#eaeaea' }}>
                      <div>
                        <p className="text-slate-900">Compact View</p>
                        <p className="text-sm text-slate-600">Show more content on screen</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#eaeaea' }}>
                      <div>
                        <p className="text-slate-900">High Contrast</p>
                        <p className="text-sm text-slate-600">Increase contrast for better readability</p>
                      </div>
                      <Switch />
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Privacy Tab */}
              <TabsContent value="privacy" className="space-y-6">
                <div>
                  <h3 className="text-slate-900 mb-4">Privacy Settings</h3>
                  
                  <div className="space-y-4">
                    <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#eaeaea' }}>
                      <div>
                        <p className="text-slate-900">Profile Visibility</p>
                        <p className="text-sm text-slate-600">Make your profile visible to all users</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#eaeaea' }}>
                      <div>
                        <p className="text-slate-900">Show Email</p>
                        <p className="text-sm text-slate-600">Allow others to see your email address</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#eaeaea' }}>
                      <div>
                        <p className="text-slate-900">Show Phone Number</p>
                        <p className="text-sm text-slate-600">Allow others to see your phone number</p>
                      </div>
                      <Switch />
                    </div>
                    <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#eaeaea' }}>
                      <div>
                        <p className="text-slate-900">Online Status</p>
                        <p className="text-sm text-slate-600">Show when you are online</p>
                      </div>
                      <Switch defaultChecked />
                    </div>
                    <Separator />
                    <div>
                      <h4 className="text-slate-900 mb-3 flex items-center gap-2">
                        <Shield className="w-5 h-5" />
                        Blocked Accounts
                      </h4>
                      <div className="space-y-2">
                        <p className="text-sm text-slate-600">You haven't blocked any accounts yet.</p>
                        <Button size="sm" variant="outline">Manage Blocked Accounts</Button>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>

              {/* Login Credentials Tab */}
              <TabsContent value="credentials" className="space-y-6">
                <div>
                  <h3 className="text-slate-900 mb-4">Login Credentials</h3>
                  
                  <div className="space-y-6">
                    <div>
                      <h4 className="text-slate-900 mb-3 flex items-center gap-2">
                        <Lock className="w-5 h-5" />
                        Change Password
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="current-password">Current Password</Label>
                          <Input id="current-password" type="password" />
                        </div>
                        <div>
                          <Label htmlFor="new-password">New Password</Label>
                          <Input id="new-password" type="password" />
                        </div>
                        <div>
                          <Label htmlFor="confirm-password">Confirm New Password</Label>
                          <Input id="confirm-password" type="password" />
                        </div>
                        <Button size="sm" style={{ backgroundColor: '#2e4556' }} className="text-white">
                          Update Password
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="text-slate-900 mb-3 flex items-center gap-2">
                        <User className="w-5 h-5" />
                        Email Address
                      </h4>
                      <div className="space-y-4">
                        <div>
                          <Label htmlFor="current-email">Current Email</Label>
                          <Input id="current-email" type="email" defaultValue={userData.email} disabled />
                        </div>
                        <div>
                          <Label htmlFor="new-email">New Email</Label>
                          <Input id="new-email" type="email" placeholder="newemail@example.com" />
                        </div>
                        <Button size="sm" style={{ backgroundColor: '#2e4556' }} className="text-white">
                          Update Email
                        </Button>
                      </div>
                    </div>

                    <Separator />

                    <div>
                      <h4 className="text-slate-900 mb-3 flex items-center gap-2">
                        <Bell className="w-5 h-5" />
                        Two-Factor Authentication
                      </h4>
                      <div className="space-y-4">
                        <div className="flex items-center justify-between p-3 rounded-lg" style={{ backgroundColor: '#eaeaea' }}>
                          <div>
                            <p className="text-slate-900">Enable 2FA</p>
                            <p className="text-sm text-slate-600">Add an extra layer of security to your account</p>
                          </div>
                          <Switch />
                        </div>
                      </div>
                    </div>
                  </div>
                </div>
              </TabsContent>
            </Tabs>
          </div>
        </Card>
      </div>
    );
  }

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <Card className="w-full max-w-3xl bg-white max-h-[90vh] flex flex-col">
        <div className="p-6 border-b border-slate-200 flex justify-between items-center bg-white flex-shrink-0">
          <h2 className="text-slate-900">My Profile</h2>
          <div className="flex items-center gap-2">
            <Button 
              variant="ghost" 
              size="icon" 
              onClick={() => setShowSettings(true)}
              title="Settings"
            >
              <Settings className="w-5 h-5" />
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="p-6 overflow-y-auto flex-1">
          {/* Profile Header */}
          <div className="flex flex-col md:flex-row gap-6 mb-6">
            <Avatar className="w-32 h-32">
              <AvatarImage src={userData.imageUrl} alt={userData.name} />
              <AvatarFallback>{userData.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
            </Avatar>
            <div className="flex-1">
              {isEditing ? (
                <div className="space-y-3">
                  <div>
                    <Label htmlFor="name">Name</Label>
                    <Input 
                      id="name" 
                      value={userData.name}
                      onChange={(e) => setUserData({ ...userData, name: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="title">Title</Label>
                    <Input 
                      id="title" 
                      value={userData.title}
                      onChange={(e) => setUserData({ ...userData, title: e.target.value })}
                    />
                  </div>
                  <div>
                    <Label htmlFor="location">Location</Label>
                    <Input 
                      id="location" 
                      value={userData.location}
                      onChange={(e) => setUserData({ ...userData, location: e.target.value })}
                    />
                  </div>
                </div>
              ) : (
                <>
                  <h3 className="text-slate-900 mb-1">{userData.name}</h3>
                  <p className="text-slate-600 mb-2">{userData.title}</p>
                  <p className="text-slate-500 text-sm mb-4">{userData.location}</p>
                </>
              )}
              <div className="flex gap-4 mb-4 mt-4">
                <div className="text-center">
                  <p className="text-slate-900">{userData.connections}</p>
                  <p className="text-sm text-slate-600">Connections</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-900">{userData.networks}</p>
                  <p className="text-sm text-slate-600">Networks</p>
                </div>
                <div className="text-center">
                  <p className="text-slate-900">{userData.savedEvents}</p>
                  <p className="text-sm text-slate-600">Events</p>
                </div>
              </div>
              {isEditing ? (
                <div className="flex gap-2">
                  <Button 
                    size="sm" 
                    style={{ backgroundColor: '#2e4556' }} 
                    className="text-white"
                    onClick={handleSaveProfile}
                  >
                    Save Changes
                  </Button>
                  <Button 
                    size="sm" 
                    variant="outline"
                    onClick={() => setIsEditing(false)}
                  >
                    Cancel
                  </Button>
                </div>
              ) : (
                <Button 
                  size="sm" 
                  style={{ backgroundColor: '#2e4556' }} 
                  className="text-white"
                  onClick={() => setIsEditing(true)}
                >
                  Edit Profile
                </Button>
              )}
            </div>
          </div>

          <Separator className="my-6" />

          {/* About */}
          <div className="mb-6">
            <h4 className="text-slate-900 mb-3">About</h4>
            {isEditing ? (
              <Textarea 
                value={userData.bio}
                onChange={(e) => setUserData({ ...userData, bio: e.target.value })}
                rows={4}
                placeholder="Tell us about yourself..."
              />
            ) : (
              <p className="text-slate-600">{userData.bio}</p>
            )}
          </div>

          <Separator className="my-6" />

          {/* Skills */}
          <div className="mb-6">
            <h4 className="text-slate-900 mb-3">Skills</h4>
            <div className="flex flex-wrap gap-2 mb-3">
              {userData.skills.map((skill, index) => (
                <Badge key={index} variant="secondary" style={{ backgroundColor: '#eaeaea' }} className="flex items-center gap-1">
                  {skill}
                  {isEditing && (
                    <button 
                      onClick={() => handleRemoveSkill(skill)}
                      className="ml-1 hover:text-red-600"
                    >
                      <X className="w-3 h-3" />
                    </button>
                  )}
                </Badge>
              ))}
            </div>
            {isEditing && (
              <div className="flex gap-2">
                <Input 
                  placeholder="Add a new skill..."
                  value={newSkill}
                  onChange={(e) => setNewSkill(e.target.value)}
                  onKeyPress={(e) => e.key === 'Enter' && handleAddSkill()}
                />
                <Button 
                  size="sm" 
                  onClick={handleAddSkill}
                  style={{ backgroundColor: '#2e4556' }}
                  className="text-white"
                >
                  <Plus className="w-4 h-4" />
                </Button>
              </div>
            )}
          </div>

          <Separator className="my-6" />

          {/* Networks */}
          <div className="mb-6">
            <h4 className="text-slate-900 mb-3 flex items-center gap-2">
              <Users className="w-5 h-5" />
              My Networks
            </h4>
            <div className="space-y-3">
              {userNetworks.map((network) => (
                <div 
                  key={network.id} 
                  className="p-3 rounded-lg flex items-center justify-between hover:bg-slate-50 transition-colors"
                  style={{ backgroundColor: '#eaeaea' }}
                >
                  <div>
                    <p className="text-slate-900">{network.name}</p>
                    <p className="text-sm text-slate-600">{network.category} • {network.members.toLocaleString()} members</p>
                  </div>
                  <Button size="sm" variant="outline">View</Button>
                </div>
              ))}
            </div>
          </div>

          <Separator className="my-6" />

          {/* Contact Information */}
          <div>
            <h4 className="text-slate-900 mb-3">Contact Information</h4>
            {isEditing ? (
              <div className="space-y-3">
                <div>
                  <Label htmlFor="profession">Profession</Label>
                  <Input 
                    id="profession" 
                    value={userData.profession}
                    onChange={(e) => setUserData({ ...userData, profession: e.target.value })}
                  />
                </div>
                <div>
                  <Label htmlFor="phone">Phone</Label>
                  <Input 
                    id="phone" 
                    value={userData.phone}
                    onChange={(e) => setUserData({ ...userData, phone: e.target.value })}
                  />
                </div>
                <p className="text-sm">
                  <span className="text-slate-600">Email:</span> {userData.email}
                  <span className="text-xs text-slate-500 ml-2">(Change in Settings)</span>
                </p>
              </div>
            ) : (
              <div className="space-y-2">
                <p className="text-sm">
                  <span className="text-slate-600">Email:</span> {userData.email}
                </p>
                <p className="text-sm">
                  <span className="text-slate-600">Phone:</span> {userData.phone}
                </p>
                <p className="text-sm">
                  <span className="text-slate-600">Profession:</span> {userData.profession}
                </p>
              </div>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}