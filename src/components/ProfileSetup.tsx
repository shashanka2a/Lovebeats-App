"use client";

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Badge } from './ui/badge';
import { Music, Film, Search, Plus, X } from 'lucide-react';
import { useApp } from './AppContext';

export function ProfileSetup() {
  const { setCurrentScreen, setUser, user } = useApp();
  const [step, setStep] = useState(1);
  const [name, setName] = useState('');
  const [age, setAge] = useState('');
  const [musicPrefs, setMusicPrefs] = useState<string[]>([]);
  const [moviePrefs, setMoviePrefs] = useState<string[]>([]);
  const [searchTerm, setSearchTerm] = useState('');

  const musicGenres = ['Pop', 'Rock', 'Hip Hop', 'Jazz', 'Classical', 'Electronic', 'Country', 'R&B', 'Indie', 'Folk', 'Reggae', 'Blues'];
  const movieGenres = ['Action', 'Comedy', 'Drama', 'Horror', 'Romance', 'Sci-Fi', 'Thriller', 'Fantasy', 'Documentary', 'Animation', 'Mystery', 'Adventure'];

  const handleBasicInfo = () => {
    if (name && age) {
      setStep(2);
    }
  };

  const toggleMusicPref = (genre: string) => {
    setMusicPrefs(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const toggleMoviePref = (genre: string) => {
    setMoviePrefs(prev => 
      prev.includes(genre) 
        ? prev.filter(g => g !== genre)
        : [...prev, genre]
    );
  };

  const handleMusicNext = () => {
    if (musicPrefs.length >= 3) {
      setStep(3);
    }
  };

  const handleComplete = () => {
    if (moviePrefs.length >= 3) {
      setUser({
        ...user,
        name,
        age: parseInt(age),
        musicPrefs,
        moviePrefs,
        isOnboarded: true
      });
      setCurrentScreen('swipe');
    }
  };

  const currentGenres = step === 2 ? musicGenres : movieGenres;
  const currentPrefs = step === 2 ? musicPrefs : moviePrefs;
  const togglePref = step === 2 ? toggleMusicPref : toggleMoviePref;

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDE4E8] to-white p-4 flex items-center justify-center">
      <Card className="w-full max-w-md rounded-3xl shadow-xl border-0">
        <CardHeader className="text-center pb-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-[#E94B61] rounded-full flex items-center justify-center">
              <span className="text-white text-xl">💕</span>
            </div>
          </div>
          <CardTitle className="text-[#333333]">
            {step === 1 ? 'Tell us about yourself' : 
             step === 2 ? 'Your music taste 🎵' : 
             'Your movie preferences 🎬'}
          </CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div>
                <label className="text-sm text-[#333333] mb-2 block">What's your name?</label>
                <Input
                  placeholder="Enter your name"
                  value={name}
                  onChange={(e) => setName(e.target.value)}
                  className="rounded-2xl border-[#E94B61]/20 focus:border-[#E94B61]"
                />
              </div>
              
              <div>
                <label className="text-sm text-[#333333] mb-2 block">Your age</label>
                <Input
                  type="number"
                  placeholder="25"
                  value={age}
                  onChange={(e) => setAge(e.target.value)}
                  className="rounded-2xl border-[#E94B61]/20 focus:border-[#E94B61]"
                />
              </div>
              
              <Button 
                onClick={handleBasicInfo}
                disabled={!name || !age}
                className="w-full bg-[#E94B61] hover:bg-[#E94B61]/90 rounded-2xl py-6"
              >
                Continue
              </Button>
            </div>
          )}

          {(step === 2 || step === 3) && (
            <div className="space-y-4">
              <div className="text-center">
                {step === 2 ? (
                  <Music className="w-16 h-16 text-[#E94B61] mx-auto mb-4" />
                ) : (
                  <Film className="w-16 h-16 text-[#E94B61] mx-auto mb-4" />
                )}
                <p className="text-sm text-[#333333]/70">
                  Select at least 3 {step === 2 ? 'music genres' : 'movie genres'} you love
                </p>
              </div>

              <div className="relative">
                <Search className="w-4 h-4 text-[#333333]/50 absolute left-3 top-1/2 transform -translate-y-1/2" />
                <Input
                  placeholder={`Search ${step === 2 ? 'music' : 'movie'} genres...`}
                  value={searchTerm}
                  onChange={(e) => setSearchTerm(e.target.value)}
                  className="pl-10 rounded-2xl border-[#E94B61]/20 focus:border-[#E94B61]"
                />
              </div>

              <div className="grid grid-cols-2 gap-2 max-h-64 overflow-y-auto">
                {currentGenres
                  .filter(genre => genre.toLowerCase().includes(searchTerm.toLowerCase()))
                  .map((genre) => (
                  <Badge
                    key={genre}
                    variant={currentPrefs.includes(genre) ? "default" : "outline"}
                    className={`
                      cursor-pointer rounded-full py-2 px-4 text-center justify-center
                      ${currentPrefs.includes(genre) 
                        ? 'bg-[#E94B61] text-white hover:bg-[#E94B61]/90' 
                        : 'border-[#E94B61]/30 text-[#333333] hover:bg-[#FDE4E8]'
                      }
                    `}
                    onClick={() => togglePref(genre)}
                  >
                    {currentPrefs.includes(genre) && <X className="w-3 h-3 mr-1" />}
                    {!currentPrefs.includes(genre) && <Plus className="w-3 h-3 mr-1" />}
                    {genre}
                  </Badge>
                ))}
              </div>

              <div className="text-center">
                <p className="text-sm text-[#333333]/70">
                  Selected: {currentPrefs.length}/3+ genres
                </p>
              </div>

              <Button 
                onClick={step === 2 ? handleMusicNext : handleComplete}
                disabled={currentPrefs.length < 3}
                className="w-full bg-[#E94B61] hover:bg-[#E94B61]/90 rounded-2xl py-6"
              >
                {step === 2 ? 'Next: Movies' : 'Start Matching! 💕'}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}