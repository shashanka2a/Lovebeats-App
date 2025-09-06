"use client";

import { useState } from 'react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Switch } from './ui/switch';
import { Slider } from './ui/slider';
import { Badge } from './ui/badge';
import { 
  ArrowLeft, 
  User, 
  Shield, 
  Bell, 
  MapPin, 
  Music, 
  Film, 
  Zap, 
  LogOut, 
  Edit3,
  Eye,
  EyeOff
} from 'lucide-react';
import { useApp } from './AppContext';

export function Settings() {
  const { setCurrentScreen, user, setUser } = useApp();
  const [ageRange, setAgeRange] = useState([22, 35]);
  const [maxDistance, setMaxDistance] = useState([10]);
  const [notifications, setNotifications] = useState({
    matches: true,
    messages: true,
    likes: false,
    marketing: false
  });
  const [privacy, setPrivacy] = useState({
    showAge: true,
    showDistance: true,
    incognito: false
  });

  const handleLogout = () => {
    setUser({});
    setCurrentScreen('landing');
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#FDE4E8] to-white">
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
          <h1 className="text-xl text-[#333333]">Settings</h1>
        </div>
      </div>

      <div className="p-4 space-y-6">
        {/* Profile Section */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-[#333333]">
              <User className="w-5 h-5 text-[#E94B61]" />
              Profile
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div>
                <p className="text-[#333333]">{user.name || 'Your Name'}</p>
                <p className="text-sm text-[#333333]/60">{user.age || 25} years old</p>
              </div>
              <Button variant="outline" size="sm" className="rounded-full">
                <Edit3 className="w-4 h-4 mr-1" />
                Edit
              </Button>
            </div>

            <div>
              <p className="text-sm text-[#333333] mb-2">Music Preferences</p>
              <div className="flex flex-wrap gap-1">
                {(user.musicPrefs || ['Pop', 'Rock', 'Indie']).map((genre) => (
                  <Badge key={genre} variant="secondary" className="rounded-full bg-[#FDE4E8] text-[#E94B61] border-0">
                    <Music className="w-3 h-3 mr-1" />
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>

            <div>
              <p className="text-sm text-[#333333] mb-2">Movie Preferences</p>
              <div className="flex flex-wrap gap-1">
                {(user.moviePrefs || ['Sci-Fi', 'Drama', 'Comedy']).map((genre) => (
                  <Badge key={genre} variant="secondary" className="rounded-full bg-[#FDE4E8] text-[#E94B61] border-0">
                    <Film className="w-3 h-3 mr-1" />
                    {genre}
                  </Badge>
                ))}
              </div>
            </div>
          </CardContent>
        </Card>

        {/* Discovery Settings */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-[#333333]">
              <MapPin className="w-5 h-5 text-[#E94B61]" />
              Discovery Settings
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-6">
            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm text-[#333333]">Age Range</label>
                <span className="text-sm text-[#333333]/60">{ageRange[0]} - {ageRange[1]}</span>
              </div>
              <Slider
                value={ageRange}
                onValueChange={setAgeRange}
                min={18}
                max={50}
                step={1}
                className="w-full"
              />
            </div>

            <div>
              <div className="flex items-center justify-between mb-3">
                <label className="text-sm text-[#333333]">Maximum Distance</label>
                <span className="text-sm text-[#333333]/60">{maxDistance[0]} miles</span>
              </div>
              <Slider
                value={maxDistance}
                onValueChange={setMaxDistance}
                min={1}
                max={50}
                step={1}
                className="w-full"
              />
            </div>
          </CardContent>
        </Card>

        {/* Privacy & Security */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-[#333333]">
              <Shield className="w-5 h-5 text-[#E94B61]" />
              Privacy & Security
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <Eye className="w-4 h-4 text-[#333333]/60" />
                <span className="text-sm text-[#333333]">Show my age</span>
              </div>
              <Switch
                checked={privacy.showAge}
                onCheckedChange={(checked: boolean) => setPrivacy(prev => ({...prev, showAge: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <MapPin className="w-4 h-4 text-[#333333]/60" />
                <span className="text-sm text-[#333333]">Show distance</span>
              </div>
              <Switch
                checked={privacy.showDistance}
                onCheckedChange={(checked: boolean) => setPrivacy(prev => ({...prev, showDistance: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <div className="flex items-center gap-2">
                <EyeOff className="w-4 h-4 text-[#333333]/60" />
                <span className="text-sm text-[#333333]">Incognito mode</span>
              </div>
              <Switch
                checked={privacy.incognito}
                onCheckedChange={(checked: boolean) => setPrivacy(prev => ({...prev, incognito: checked}))}
              />
            </div>

            <div className="bg-[#FDE4E8] rounded-xl p-3">
              <div className="flex items-center gap-2 mb-1">
                <Zap className="w-4 h-4 text-[#E94B61]" />
                <span className="text-sm text-[#333333]">Sonic Privacy Protection</span>
              </div>
              <p className="text-xs text-[#333333]/60">
                Your data is protected with zero-knowledge proofs and end-to-end encryption.
              </p>
            </div>
          </CardContent>
        </Card>

        {/* Notifications */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardHeader className="pb-3">
            <CardTitle className="flex items-center gap-2 text-[#333333]">
              <Bell className="w-5 h-5 text-[#E94B61]" />
              Notifications
            </CardTitle>
          </CardHeader>
          <CardContent className="space-y-4">
            <div className="flex items-center justify-between">
              <span className="text-sm text-[#333333]">New matches</span>
              <Switch
                checked={notifications.matches}
                onCheckedChange={(checked: boolean) => setNotifications(prev => ({...prev, matches: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-[#333333]">Messages</span>
              <Switch
                checked={notifications.messages}
                onCheckedChange={(checked: boolean) => setNotifications(prev => ({...prev, messages: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-[#333333]">Likes received</span>
              <Switch
                checked={notifications.likes}
                onCheckedChange={(checked: boolean) => setNotifications(prev => ({...prev, likes: checked}))}
              />
            </div>

            <div className="flex items-center justify-between">
              <span className="text-sm text-[#333333]">Marketing updates</span>
              <Switch
                checked={notifications.marketing}
                onCheckedChange={(checked: boolean) => setNotifications(prev => ({...prev, marketing: checked}))}
              />
            </div>
          </CardContent>
        </Card>

        {/* Account Actions */}
        <Card className="rounded-2xl border-0 shadow-sm">
          <CardContent className="p-4">
            <Button
              variant="ghost"
              className="w-full justify-start text-red-500 hover:text-red-600 hover:bg-red-50"
              onClick={handleLogout}
            >
              <LogOut className="w-4 h-4 mr-2" />
              Sign Out
            </Button>
          </CardContent>
        </Card>

        {/* Footer */}
        <div className="text-center pb-8">
          <div className="flex items-center justify-center gap-2 mb-2">
            <Zap className="w-4 h-4 text-[#E94B61]" />
            <span className="text-sm text-[#333333]/60">Powered by Sonic</span>
          </div>
          <p className="text-xs text-[#333333]/40">Version 1.0.0</p>
        </div>
      </div>
    </div>
  );
}