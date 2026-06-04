import { useEffect, useState } from 'react';
import { apiGet, apiPost } from '../lib/api';
import { toast } from 'sonner@2.0.3';
import { X, Send, Search, MoreVertical, Users } from 'lucide-react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card } from './ui/card';
import { Avatar, AvatarImage, AvatarFallback } from './ui/avatar';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsContent, TabsList, TabsTrigger } from './ui/tabs';
import { Professional } from '../App';

interface MessagingPanelProps {
  professional: Professional | null;
  onClose: () => void;
}

interface Conversation {
  id: string;
  name: string;
  lastMessage: string;
  timestamp: string;
  imageUrl: string;
  unread: boolean;
  isGroup?: boolean;
  memberCount?: number;
}

const mockPrivateConversations: Conversation[] = [
  {
    id: '1',
    name: 'Michael Rodriguez',
    lastMessage: 'Thanks for connecting! Would love to discuss marketing strategies.',
    timestamp: '2m ago',
    imageUrl: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=400',
    unread: true,
  },
  {
    id: '2',
    name: 'Jessica Thompson',
    lastMessage: 'The financial report looks great!',
    timestamp: '1h ago',
    imageUrl: 'https://images.unsplash.com/photo-1551836022-d5d88e9218df?w=400',
    unread: true,
  },
  {
    id: '3',
    name: 'David Kim',
    lastMessage: 'I sent over the design files',
    timestamp: '3h ago',
    imageUrl: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=400',
    unread: false,
  },
  {
    id: '4',
    name: 'Sarah Chen',
    lastMessage: 'Let me know if you need help with the project',
    timestamp: '5h ago',
    imageUrl: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=400',
    unread: false,
  },
];

const mockGroupConversations: Conversation[] = [
  {
    id: 'g1',
    name: 'Product Managers Network',
    lastMessage: 'Sarah: Great discussion today about user research!',
    timestamp: '15m ago',
    imageUrl: 'https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=400',
    unread: true,
    isGroup: true,
    memberCount: 24,
  },
  {
    id: 'g2',
    name: 'Tech Startup Founders',
    lastMessage: 'John: Anyone interested in a networking event next week?',
    timestamp: '2h ago',
    imageUrl: 'https://images.unsplash.com/photo-1519389950473-47ba0277781c?w=400',
    unread: false,
    isGroup: true,
    memberCount: 15,
  },
  {
    id: 'g3',
    name: 'UX/UI Designers',
    lastMessage: 'Emily: Check out this new design system',
    timestamp: '1d ago',
    imageUrl: 'https://images.unsplash.com/photo-1561070791-2526d30994b5?w=400',
    unread: false,
    isGroup: true,
    memberCount: 42,
  },
  {
    id: 'g4',
    name: 'Software Engineers Hub',
    lastMessage: 'Mike: Discussion about the latest React updates',
    timestamp: '2d ago',
    imageUrl: 'https://images.unsplash.com/photo-1517245386807-bb43f82c33c4?w=400',
    unread: false,
    isGroup: true,
    memberCount: 67,
  },
];

export function MessagingPanel({ professional, onClose }: MessagingPanelProps) {
  const [selectedConversation, setSelectedConversation] = useState<Conversation | null>(
    professional ? {
      id: professional.id,
      name: professional.name,
      lastMessage: '',
      timestamp: 'Now',
      imageUrl: professional.imageUrl,
      unread: false,
    } : mockPrivateConversations[0]
  );
  const [messageInput, setMessageInput] = useState('');
  const [searchQuery, setSearchQuery] = useState('');
  const [activeTab, setActiveTab] = useState<'private' | 'group'>('private');
  const [threadMessages, setThreadMessages] = useState<
    { id: string; body: string; isFromUser: boolean; createdAt: string }[]
  >([]);

  const professionalId = selectedConversation?.id && !selectedConversation.isGroup
    ? Number(selectedConversation.id)
    : professional
      ? Number(professional.id)
      : 0;

  const loadMessages = async (profId: number) => {
    if (profId <= 0) return;
    const res = await apiGet<{ id: string; body: string; isFromUser: boolean; createdAt: string }[]>(
      `/api/messages.php?professionalId=${profId}`
    );
    if (res.ok) setThreadMessages(res.data);
  };

  useEffect(() => {
    if (professionalId > 0) void loadMessages(professionalId);
  }, [professionalId]);

  const handleSendMessage = async () => {
    const text = messageInput.trim();
    if (!text || professionalId <= 0) return;

    const res = await apiPost<{ id: string; body: string; isFromUser: boolean; createdAt: string }>(
      '/api/messages.php',
      { professionalId, body: text }
    );
    if (!res.ok) {
      toast.error(res.error || 'Could not send message');
      return;
    }
    setThreadMessages((prev) => [...prev, res.data]);
    setMessageInput('');
  };

  // Filter conversations based on search query
  const filteredPrivateConversations = mockPrivateConversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const filteredGroupConversations = mockGroupConversations.filter(conv =>
    conv.name.toLowerCase().includes(searchQuery.toLowerCase())
  );

  const currentConversations = activeTab === 'private' 
    ? filteredPrivateConversations 
    : filteredGroupConversations;

  return (
    <div className="fixed inset-0 z-50 bg-black/50 flex items-center justify-center p-4">
      <Card className="w-full max-w-5xl h-[600px] flex flex-col overflow-hidden">
        <div className="p-4 border-b border-slate-200 flex justify-between items-center bg-white">
          <h3 className="text-slate-900">Messages</h3>
          <div className="flex items-center gap-2">
            <Button 
              size="sm" 
              style={{ backgroundColor: '#2e4556' }} 
              className="text-white"
            >
              + New Chat
            </Button>
            <Button variant="ghost" size="icon" onClick={onClose}>
              <X className="w-5 h-5" />
            </Button>
          </div>
        </div>

        <div className="flex flex-1 overflow-hidden">
          {/* Conversations List */}
          <div className="w-80 border-r border-slate-200 flex flex-col bg-white">
            {/* Search */}
            <div className="p-4 border-b border-slate-200">
              <div className="relative">
                <Search className="absolute left-3 top-1/2 -translate-y-1/2 w-4 h-4 text-slate-400" />
                <Input 
                  placeholder="Search chats..." 
                  className="pl-10" 
                  value={searchQuery}
                  onChange={(e) => setSearchQuery(e.target.value)}
                />
              </div>
            </div>

            {/* Tabs for Private and Group */}
            <Tabs defaultValue="private" className="flex-1 flex flex-col" onValueChange={(value) => setActiveTab(value as 'private' | 'group')}>
              <TabsList className="grid w-full grid-cols-2 rounded-none border-b">
                <TabsTrigger value="private">Private</TabsTrigger>
                <TabsTrigger value="group">
                  <Users className="w-4 h-4 mr-1" />
                  Groups
                </TabsTrigger>
              </TabsList>

              <TabsContent value="private" className="flex-1 mt-0">
                <ScrollArea className="h-full">
                  {filteredPrivateConversations.map((conversation) => (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation)}
                      className={`w-full p-4 flex gap-3 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left ${
                        selectedConversation?.id === conversation.id ? 'bg-slate-50' : ''
                      }`}
                    >
                      <Avatar className="w-12 h-12 flex-shrink-0">
                        <AvatarImage src={conversation.imageUrl} alt={conversation.name} />
                        <AvatarFallback>{conversation.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                      </Avatar>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-slate-900 text-sm truncate">{conversation.name}</p>
                          <span className="text-xs text-slate-500 flex-shrink-0 ml-2">
                            {conversation.timestamp}
                          </span>
                        </div>
                        <p className={`text-sm truncate ${
                          conversation.unread ? 'text-slate-900' : 'text-slate-500'
                        }`}>
                          {conversation.lastMessage}
                        </p>
                      </div>
                      {conversation.unread && (
                        <div className="w-2 h-2 rounded-full flex-shrink-0 mt-2" style={{ backgroundColor: '#2e4556' }} />
                      )}
                    </button>
                  ))}
                </ScrollArea>
              </TabsContent>

              <TabsContent value="group" className="flex-1 mt-0">
                <ScrollArea className="h-full">
                  {filteredGroupConversations.map((conversation) => (
                    <button
                      key={conversation.id}
                      onClick={() => setSelectedConversation(conversation)}
                      className={`w-full p-4 flex gap-3 hover:bg-slate-50 transition-colors border-b border-slate-100 text-left ${
                        selectedConversation?.id === conversation.id ? 'bg-slate-50' : ''
                      }`}
                    >
                      <div className="relative w-12 h-12 flex-shrink-0">
                        <Avatar className="w-12 h-12">
                          <AvatarImage src={conversation.imageUrl} alt={conversation.name} />
                          <AvatarFallback>{conversation.name.split(' ').map(n => n[0]).join('')}</AvatarFallback>
                        </Avatar>
                        <div className="absolute -bottom-1 -right-1 w-5 h-5 rounded-full flex items-center justify-center text-xs text-white" style={{ backgroundColor: '#2e4556' }}>
                          <Users className="w-3 h-3" />
                        </div>
                      </div>
                      <div className="flex-1 min-w-0">
                        <div className="flex justify-between items-start mb-1">
                          <p className="text-slate-900 text-sm truncate">{conversation.name}</p>
                          <span className="text-xs text-slate-500 flex-shrink-0 ml-2">
                            {conversation.timestamp}
                          </span>
                        </div>
                        <p className={`text-sm truncate ${
                          conversation.unread ? 'text-slate-900' : 'text-slate-500'
                        }`}>
                          {conversation.lastMessage}
                        </p>
                        <p className="text-xs text-slate-400 mt-1">
                          {conversation.memberCount} members
                        </p>
                      </div>
                      {conversation.unread && (
                        <div className="w-2 h-2 rounded-full flex-shrink-0 mt-2" style={{ backgroundColor: '#2e4556' }} />
                      )}
                    </button>
                  ))}
                </ScrollArea>
              </TabsContent>
            </Tabs>
          </div>

          {/* Chat Area */}
          <div className="flex-1 flex flex-col bg-white">
            {selectedConversation && (
              <>
                <div className="p-4 border-b border-slate-200 flex items-center justify-between">
                  <div className="flex items-center gap-3">
                    <Avatar className="w-10 h-10">
                      <AvatarImage src={selectedConversation.imageUrl} alt={selectedConversation.name} />
                      <AvatarFallback>
                        {selectedConversation.name.split(' ').map(n => n[0]).join('')}
                      </AvatarFallback>
                    </Avatar>
                    <div>
                      <p className="text-slate-900 flex items-center gap-2">
                        {selectedConversation.name}
                        {selectedConversation.isGroup && (
                          <span className="text-xs text-slate-500">
                            ({selectedConversation.memberCount} members)
                          </span>
                        )}
                      </p>
                      <p className="text-xs text-slate-500">
                        {selectedConversation.isGroup ? 'Group chat' : 'Active now'}
                      </p>
                    </div>
                  </div>
                  <Button variant="ghost" size="icon">
                    <MoreVertical className="w-5 h-5" />
                  </Button>
                </div>

                <ScrollArea className="flex-1 p-4">
                  <div className="space-y-4">
                    {threadMessages.length === 0 && (
                      <p className="text-sm text-slate-500 text-center py-8">
                        No messages yet. Say hello!
                      </p>
                    )}
                    {threadMessages.map((msg) => (
                      <div
                        key={msg.id}
                        className={`flex gap-3 ${msg.isFromUser ? 'justify-end' : ''}`}
                      >
                        {!msg.isFromUser && (
                          <Avatar className="w-8 h-8 flex-shrink-0">
                            <AvatarImage src={selectedConversation.imageUrl} alt={selectedConversation.name} />
                            <AvatarFallback>
                              {selectedConversation.name.split(' ').map((n) => n[0]).join('')}
                            </AvatarFallback>
                          </Avatar>
                        )}
                        <div className={msg.isFromUser ? 'flex flex-col items-end' : 'flex-1'}>
                          <div
                            className="rounded-lg p-3 inline-block max-w-md text-sm"
                            style={{
                              backgroundColor: msg.isFromUser ? '#2e4556' : '#eaeaea',
                              color: msg.isFromUser ? '#fff' : '#0f172a',
                            }}
                          >
                            {msg.body}
                          </div>
                          <p className="text-xs text-slate-500 mt-1">{msg.createdAt}</p>
                        </div>
                      </div>
                    ))}
                  </div>
                </ScrollArea>

                <div className="p-4 border-t border-slate-200">
                  <div className="flex gap-2">
                    <Input
                      placeholder="Type a message..."
                      value={messageInput}
                      onChange={(e) => setMessageInput(e.target.value)}
                      onKeyDown={(e) => {
                        if (e.key === 'Enter' && !e.shiftKey) {
                          e.preventDefault();
                          void handleSendMessage();
                        }
                      }}
                      className="flex-1"
                    />
                    <Button 
                      onClick={() => void handleSendMessage()} 
                      disabled={!messageInput.trim()}
                      style={{ backgroundColor: '#2e4556' }}
                      className="text-white"
                    >
                      <Send className="w-4 h-4" />
                    </Button>
                  </div>
                </div>
              </>
            )}
          </div>
        </div>
      </Card>
    </div>
  );
}