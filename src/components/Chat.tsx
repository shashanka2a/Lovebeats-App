"use client";

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader } from './ui/card';
import { ArrowLeft, Send, Shield, Music, Film, MoreHorizontal } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';

export function Chat() {
  const { setCurrentScreen, matchedUser, user } = useApp();
  const [message, setMessage] = useState('');
  const [messages, setMessages] = useState([
    {
      id: 1,
      sender: 'them',
      text: 'Hey! I saw we both love indie music and sci-fi movies! 🎵🎬',
      time: '2:30 PM',
      isEncrypted: true
    },
    {
      id: 2,
      sender: 'me',
      text: 'Amazing! What\'s your favorite sci-fi film?',
      time: '2:32 PM',
      isEncrypted: true
    },
    {
      id: 3,
      sender: 'them',
      text: 'Blade Runner 2049! The soundtrack is incredible too. What about you?',
      time: '2:35 PM',
      isEncrypted: true
    },
    {
      id: 4,
      sender: 'me',
      text: 'Great choice! I love Interstellar - Hans Zimmer\'s score gives me chills every time 🌌',
      time: '2:37 PM',
      isEncrypted: true
    }
  ]);

  const handleSendMessage = () => {
    if (message.trim()) {
      const newMessage = {
        id: messages.length + 1,
        sender: 'me' as const,
        text: message,
        time: new Date().toLocaleTimeString([], { hour: '2-digit', minute: '2-digit' }),
        isEncrypted: true
      };
      setMessages([...messages, newMessage]);
      setMessage('');
    }
  };

  const handleKeyPress = (e: React.KeyboardEvent) => {
    if (e.key === 'Enter') {
      handleSendMessage();
    }
  };

  if (!matchedUser) return null;

  return (
    <div className="min-h-screen bg-white flex flex-col">
      {/* Header */}
      <div className="bg-white shadow-sm border-b border-gray-100 p-4">
        <div className="flex items-center gap-3">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
            onClick={() => setCurrentScreen('swipe')}
          >
            <ArrowLeft className="w-5 h-5 text-[#333333]" />
          </Button>
          
          <div className="w-10 h-10 rounded-full overflow-hidden">
            <ImageWithFallback
              src={matchedUser.image}
              alt={matchedUser.name}
              className="w-full h-full object-cover"
            />
          </div>
          
          <div className="flex-1">
            <h3 className="text-[#333333]">{matchedUser.name}</h3>
            <div className="flex items-center gap-1">
              <Shield className="w-3 h-3 text-green-500" />
              <span className="text-xs text-green-600">End-to-end encrypted</span>
            </div>
          </div>
          
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full"
          >
            <MoreHorizontal className="w-5 h-5 text-[#333333]" />
          </Button>
        </div>
      </div>

      {/* Messages */}
      <div className="flex-1 p-4 space-y-4 overflow-y-auto">
        {messages.map((msg) => (
          <div
            key={msg.id}
            className={`flex ${msg.sender === 'me' ? 'justify-end' : 'justify-start'}`}
          >
            <div
              className={`
                max-w-xs rounded-2xl px-4 py-3 relative
                ${msg.sender === 'me' 
                  ? 'bg-[#E94B61] text-white rounded-br-md' 
                  : 'bg-gray-100 text-[#333333] rounded-bl-md'
                }
              `}
            >
              <p className="text-sm leading-relaxed">{msg.text}</p>
              <div className="flex items-center justify-between mt-1">
                <span className={`text-xs ${msg.sender === 'me' ? 'text-white/70' : 'text-gray-500'}`}>
                  {msg.time}
                </span>
                {msg.isEncrypted && (
                  <Shield className={`w-3 h-3 ml-2 ${msg.sender === 'me' ? 'text-white/70' : 'text-gray-500'}`} />
                )}
              </div>
            </div>
          </div>
        ))}
      </div>

      {/* Conversation starters */}
      <div className="p-4 bg-[#FDE4E8]/50">
        <p className="text-xs text-[#333333]/60 mb-2">💡 Conversation starters based on your shared interests:</p>
        <div className="flex gap-2 overflow-x-auto">
          <Button
            variant="outline"
            size="sm"
            className="rounded-full whitespace-nowrap border-[#E94B61]/30 text-[#333333] hover:bg-[#FDE4E8]"
            onClick={() => setMessage("What's your favorite indie artist right now?")}
          >
            <Music className="w-3 h-3 mr-1" />
            Indie artists?
          </Button>
          <Button
            variant="outline"
            size="sm"
            className="rounded-full whitespace-nowrap border-[#E94B61]/30 text-[#333333] hover:bg-[#FDE4E8]"
            onClick={() => setMessage("Any good movie recommendations lately?")}
          >
            <Film className="w-3 h-3 mr-1" />
            Movie recs?
          </Button>
        </div>
      </div>

      {/* Message input */}
      <div className="p-4 bg-white border-t border-gray-100">
        <div className="flex gap-3 items-end">
          <div className="flex-1 relative">
            <Input
              placeholder="Type a message..."
              value={message}
              onChange={(e) => setMessage(e.target.value)}
              onKeyPress={handleKeyPress}
              className="rounded-2xl border-gray-200 focus:border-[#E94B61] pr-12"
            />
          </div>
          <Button
            onClick={handleSendMessage}
            disabled={!message.trim()}
            size="icon"
            className="rounded-full bg-[#E94B61] hover:bg-[#E94B61]/90 w-12 h-12 shrink-0"
          >
            <Send className="w-5 h-5" />
          </Button>
        </div>
        
        <div className="flex items-center justify-center gap-1 mt-2">
          <Shield className="w-3 h-3 text-green-500" />
          <span className="text-xs text-green-600">Messages are encrypted and secured by Sonic</span>
        </div>
      </div>
    </div>
  );
}