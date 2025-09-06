"use client";

import { Button } from './ui/button';
import { Card, CardContent } from './ui/card';
import { Heart, MessageCircle, Zap, Music, Film, Sparkles } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';

export function MatchScreen() {
  const { setCurrentScreen, matchedUser, user } = useApp();

  if (!matchedUser) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E94B61] via-[#FDE4E8] to-white p-4 flex items-center justify-center relative overflow-hidden">
      {/* Animated background elements */}
      <div className="absolute inset-0 overflow-hidden">
        <div className="absolute top-10 left-10 w-20 h-20 bg-white/10 rounded-full animate-pulse"></div>
        <div className="absolute top-32 right-20 w-16 h-16 bg-white/5 rounded-full animate-pulse delay-300"></div>
        <div className="absolute bottom-20 left-20 w-24 h-24 bg-white/8 rounded-full animate-pulse delay-700"></div>
        <div className="absolute bottom-32 right-10 w-12 h-12 bg-white/6 rounded-full animate-pulse delay-500"></div>
        
        {/* Floating hearts */}
        <div className="absolute top-1/4 left-1/4 text-white/20 animate-bounce delay-1000">💕</div>
        <div className="absolute top-1/3 right-1/3 text-white/20 animate-bounce delay-1500">💖</div>
        <div className="absolute bottom-1/3 left-1/3 text-white/20 animate-bounce delay-2000">💗</div>
      </div>
      
      <Card className="w-full max-w-md rounded-3xl shadow-2xl border-0 bg-white relative z-10">
        <CardContent className="p-8 text-center">
          {/* Match celebration */}
          <div className="mb-6">
            <div className="flex items-center justify-center gap-4 mb-4">
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#E94B61] shadow-lg">
                <ImageWithFallback
                  src="https://images.unsplash.com/photo-1601740581507-68b2097fb749?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHBlcnNvbiUyMHBvcnRyYWl0JTIwZGF0aW5nJTIwcHJvZmlsZXxlbnwxfHx8fDE3NTcxOTEzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral"
                  alt="Your avatar"
                  className="w-full h-full object-cover"
                />
              </div>
              
              <div className="relative">
                <Heart className="w-8 h-8 text-[#E94B61] animate-pulse" />
                <Sparkles className="w-4 h-4 text-yellow-400 absolute -top-1 -right-1 animate-spin" />
              </div>
              
              <div className="w-20 h-20 rounded-full overflow-hidden border-4 border-[#E94B61] shadow-lg">
                <ImageWithFallback
                  src={matchedUser.image}
                  alt={matchedUser.name}
                  className="w-full h-full object-cover"
                />
              </div>
            </div>
            
            <h1 className="text-3xl text-[#333333] mb-2">It's a Match! 🎉</h1>
            <p className="text-[#333333]/70">
              You and {matchedUser.name} both liked each other!
            </p>
          </div>

          {/* Compatibility info */}
          <div className="bg-gradient-to-r from-[#FDE4E8] to-[#E94B61]/10 rounded-2xl p-4 mb-6">
            <div className="flex items-center justify-center gap-2 mb-2">
              <Zap className="w-5 h-5 text-[#E94B61]" />
              <span className="text-lg text-[#333333]">{matchedUser.compatibility}% Compatibility</span>
            </div>
            <p className="text-sm text-[#333333]/70">
              Powered by Sonic's entertainment matching algorithm
            </p>
          </div>

          {/* Shared interests preview */}
          <div className="space-y-3 mb-8">
            <div className="flex items-center justify-center gap-2">
              <Music className="w-4 h-4 text-[#E94B61]" />
              <span className="text-sm text-[#333333]">You both love Indie music</span>
            </div>
            <div className="flex items-center justify-center gap-2">
              <Film className="w-4 h-4 text-[#E94B61]" />
              <span className="text-sm text-[#333333]">Shared passion for Sci-Fi movies</span>
            </div>
          </div>

          {/* Sonic badge */}
          <div className="flex items-center justify-center gap-2 mb-6 bg-[#333333] text-white rounded-full px-4 py-2 mx-auto w-fit">
            <Zap className="w-4 h-4" />
            <span className="text-sm">Secured by Sonic</span>
          </div>

          {/* Action buttons */}
          <div className="space-y-3">
            <Button 
              onClick={() => setCurrentScreen('chat')}
              className="w-full bg-[#E94B61] hover:bg-[#E94B61]/90 rounded-2xl py-6 text-lg"
            >
              <MessageCircle className="w-5 h-5 mr-2" />
              Start Chatting
            </Button>
            
            <Button 
              variant="outline"
              onClick={() => setCurrentScreen('swipe')}
              className="w-full border-[#E94B61] text-[#E94B61] hover:bg-[#FDE4E8] rounded-2xl py-6"
            >
              Keep Swiping
            </Button>
          </div>

          {/* Fun fact */}
          <div className="mt-6 text-center">
            <p className="text-xs text-[#333333]/50">
              💡 Matches with 90%+ compatibility have 5x higher conversation rates!
            </p>
          </div>
        </CardContent>
      </Card>
    </div>
  );
}