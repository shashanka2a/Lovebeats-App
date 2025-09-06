"use client";

import { useState } from 'react';
import { Button } from './ui/button';
import { Badge } from './ui/badge';
import { Card, CardContent } from './ui/card';
import { Heart, X, Settings, MessageCircle, Music, Film, MapPin, Zap } from 'lucide-react';
import { ImageWithFallback } from './figma/ImageWithFallback';
import { useApp } from './AppContext';

export function SwipeCards() {
  const { setCurrentScreen, setMatchedUser, user } = useApp();
  const [currentCardIndex, setCurrentCardIndex] = useState(0);

  const profiles = [
    {
      id: 1,
      name: 'Sarah',
      age: 26,
      image: 'https://images.unsplash.com/photo-1601740581507-68b2097fb749?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHx5b3VuZyUyMHBlcnNvbiUyMHBvcnRyYWl0JTIwZGF0aW5nJTIwcHJvZmlsZXxlbnwxfHx8fDE3NTcxOTEzMjJ8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      distance: '2 miles away',
      compatibility: 94,
      musicPrefs: ['Indie', 'Rock', 'Pop'],
      moviePrefs: ['Sci-Fi', 'Romance', 'Drama'],
      bio: 'Love discovering new music and indie films. Looking for someone to share midnight movie marathons with! 🎬✨'
    },
    {
      id: 2,
      name: 'Alex',
      age: 28,
      image: 'https://images.unsplash.com/photo-1753161023962-665967602405?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxhdHRyYWN0aXZlJTIwcGVyc29uJTIwc21pbGluZyUyMHBvcnRyYWl0fGVufDF8fHx8MTc1NzE5MTMyM3ww&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      distance: '1.5 miles away',
      compatibility: 87,
      musicPrefs: ['Jazz', 'Electronic', 'Hip Hop'],
      moviePrefs: ['Thriller', 'Comedy', 'Action'],
      bio: 'Jazz enthusiast and thriller movie fanatic. Let\'s grab coffee and discuss plot twists! ☕🎵'
    },
    {
      id: 3,
      name: 'Jamie',
      age: 24,
      image: 'https://images.unsplash.com/photo-1688597168943-bc4a1a56469b?crop=entropy&cs=tinysrgb&fit=max&fm=jpg&ixid=M3w3Nzg4Nzd8MHwxfHNlYXJjaHwxfHxwZXJzb24lMjBoZWFkc2hvdCUyMGRhdGluZyUyMGFwcHxlbnwxfHx8fDE3NTcxOTEzMjN8MA&ixlib=rb-4.1.0&q=80&w=1080&utm_source=figma&utm_medium=referral',
      distance: '3 miles away',
      compatibility: 91,
      musicPrefs: ['Pop', 'R&B', 'Folk'],
      moviePrefs: ['Animation', 'Fantasy', 'Comedy'],
      bio: 'Disney movie lover and folk music enthusiast. Seeking someone for cozy movie nights and concerts! 🎭🎶'
    }
  ];

  const currentProfile = profiles[currentCardIndex];

  const handleSwipe = (liked: boolean) => {
    if (liked && currentProfile.compatibility > 90) {
      setMatchedUser({
        name: currentProfile.name,
        age: currentProfile.age,
        compatibility: currentProfile.compatibility,
        image: currentProfile.image
      });
      setCurrentScreen('match');
    } else {
      setCurrentCardIndex((prev) => (prev + 1) % profiles.length);
    }
  };

  if (!currentProfile) return null;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDE4E8] to-white p-4">
      {/* Header */}
      <div className="flex items-center justify-between mb-6 pt-4">
        <div className="flex items-center gap-2">
          <div className="w-10 h-10 bg-[#E94B61] rounded-full flex items-center justify-center">
            <span className="text-white">💕</span>
          </div>
          <span className="text-xl text-[#333333]">LoveBeats</span>
        </div>
        <div className="flex gap-2">
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-white shadow-sm"
            onClick={() => setCurrentScreen('settings')}
          >
            <Settings className="w-5 h-5 text-[#333333]" />
          </Button>
          <Button
            variant="ghost"
            size="icon"
            className="rounded-full bg-white shadow-sm"
            onClick={() => setCurrentScreen('chat')}
          >
            <MessageCircle className="w-5 h-5 text-[#333333]" />
          </Button>
        </div>
      </div>

      {/* Card Stack */}
      <div className="relative max-w-sm mx-auto">
        <Card className="rounded-3xl shadow-2xl border-0 overflow-hidden bg-white">
          <div className="relative">
            <ImageWithFallback
              src={currentProfile.image}
              alt={currentProfile.name}
              className="w-full h-96 object-cover"
            />
            
            {/* Compatibility badge */}
            <div className="absolute top-4 right-4 bg-[#E94B61] text-white rounded-full px-3 py-1 flex items-center gap-1">
              <Zap className="w-4 h-4" />
              <span className="text-sm">{currentProfile.compatibility}%</span>
            </div>

            {/* Gradient overlay */}
            <div className="absolute bottom-0 left-0 right-0 bg-gradient-to-t from-black/60 to-transparent h-32"></div>
            
            {/* Profile info overlay */}
            <div className="absolute bottom-4 left-4 right-4 text-white">
              <div className="flex items-center gap-2 mb-2">
                <h2 className="text-2xl">{currentProfile.name}, {currentProfile.age}</h2>
              </div>
              <div className="flex items-center gap-1 mb-2">
                <MapPin className="w-4 h-4" />
                <span className="text-sm">{currentProfile.distance}</span>
              </div>
            </div>
          </div>

          <CardContent className="p-6 space-y-4">
            <p className="text-[#333333]/80 leading-relaxed">
              {currentProfile.bio}
            </p>

            {/* Music preferences */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Music className="w-4 h-4 text-[#E94B61]" />
                <span className="text-sm text-[#333333]">Music</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {currentProfile.musicPrefs.map((genre) => (
                  <Badge
                    key={genre}
                    variant="secondary"
                    className="rounded-full bg-[#FDE4E8] text-[#E94B61] border-0"
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>

            {/* Movie preferences */}
            <div>
              <div className="flex items-center gap-2 mb-2">
                <Film className="w-4 h-4 text-[#E94B61]" />
                <span className="text-sm text-[#333333]">Movies</span>
              </div>
              <div className="flex flex-wrap gap-1">
                {currentProfile.moviePrefs.map((genre) => (
                  <Badge
                    key={genre}
                    variant="secondary"
                    className="rounded-full bg-[#FDE4E8] text-[#E94B61] border-0"
                  >
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Action Buttons */}
        <div className="flex justify-center gap-6 mt-8">
          <Button
            variant="outline"
            size="icon"
            className="w-16 h-16 rounded-full border-2 border-gray-300 hover:border-gray-400 hover:bg-gray-50"
            onClick={() => handleSwipe(false)}
          >
            <X className="w-8 h-8 text-gray-500" />
          </Button>
          
          <Button
            size="icon"
            className="w-16 h-16 rounded-full bg-[#E94B61] hover:bg-[#E94B61]/90 shadow-lg"
            onClick={() => handleSwipe(true)}
          >
            <Heart className="w-8 h-8 text-white" />
          </Button>
        </div>
      </div>

      {/* Tips */}
      <div className="text-center mt-8">
        <p className="text-sm text-[#333333]/60">
          💡 High compatibility = better entertainment matches!
        </p>
      </div>
    </div>
  );
}