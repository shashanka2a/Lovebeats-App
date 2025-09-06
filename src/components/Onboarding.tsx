"use client";

import { useState } from 'react';
import { Button } from './ui/button';
import { Input } from './ui/input';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { Zap, Shield, Mail, Wallet, CheckCircle } from 'lucide-react';
import { useApp } from './AppContext';

export function Onboarding() {
  const { setCurrentScreen, setUser } = useApp();
  const [step, setStep] = useState(1);
  const [email, setEmail] = useState('');
  const [isConnectingSonic, setIsConnectingSonic] = useState(false);
  const [isVerifyingAge, setIsVerifyingAge] = useState(false);
  const [sonicConnected, setSonicConnected] = useState(false);
  const [ageVerified, setAgeVerified] = useState(false);

  const handleEmailSubmit = () => {
    if (email) {
      setStep(2);
    }
  };

  const handleSonicConnect = () => {
    setIsConnectingSonic(true);
    setTimeout(() => {
      setIsConnectingSonic(false);
      setSonicConnected(true);
      setStep(3);
    }, 2000);
  };

  const handleAgeVerification = () => {
    setIsVerifyingAge(true);
    setTimeout(() => {
      setIsVerifyingAge(false);
      setAgeVerified(true);
      setUser({ email, sonicConnected: true, ageVerified: true });
      setTimeout(() => {
        setCurrentScreen('profile-setup');
      }, 1000);
    }, 2000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-[#E94B61] via-[#FDE4E8] to-white p-4 flex items-center justify-center">
      <Card className="w-full max-w-md rounded-3xl shadow-xl border-0">
        <CardHeader className="text-center pb-2">
          <div className="flex items-center justify-center gap-2 mb-4">
            <div className="w-12 h-12 bg-[#E94B61] rounded-full flex items-center justify-center">
              <span className="text-white text-xl">💕</span>
            </div>
            <span className="text-2xl text-[#333333]">LoveBeats</span>
          </div>
          <CardTitle className="text-[#333333]">Welcome to Love!</CardTitle>
        </CardHeader>
        
        <CardContent className="space-y-6">
          {step === 1 && (
            <div className="space-y-4">
              <div className="text-center">
                <Mail className="w-16 h-16 text-[#E94B61] mx-auto mb-4" />
                <h3 className="text-lg text-[#333333] mb-2">Let's start with your email</h3>
                <p className="text-sm text-[#333333]/70">We'll keep your data private and secure</p>
              </div>
              
              <Input
                type="email"
                placeholder="Enter your email"
                value={email}
                onChange={(e) => setEmail(e.target.value)}
                className="rounded-2xl border-[#E94B61]/20 focus:border-[#E94B61]"
              />
              
              <Button 
                onClick={handleEmailSubmit}
                disabled={!email}
                className="w-full bg-[#E94B61] hover:bg-[#E94B61]/90 rounded-2xl py-6"
              >
                Continue
              </Button>
            </div>
          )}

          {step === 2 && (
            <div className="space-y-4">
              <div className="text-center">
                <Wallet className="w-16 h-16 text-[#E94B61] mx-auto mb-4" />
                <h3 className="text-lg text-[#333333] mb-2">Connect your Sonic wallet</h3>
                <p className="text-sm text-[#333333]/70">Secure, fast, and private connections</p>
              </div>
              
              <div className="bg-[#FDE4E8] rounded-2xl p-4">
                <div className="flex items-center gap-3 mb-2">
                  <Zap className="w-5 h-5 text-[#E94B61]" />
                  <span className="text-sm text-[#333333]">Lightning-fast transactions</span>
                </div>
                <div className="flex items-center gap-3">
                  <Shield className="w-5 h-5 text-[#E94B61]" />
                  <span className="text-sm text-[#333333]">Zero-knowledge privacy</span>
                </div>
              </div>
              
              <Button 
                onClick={handleSonicConnect}
                disabled={isConnectingSonic || sonicConnected}
                className="w-full bg-[#E94B61] hover:bg-[#E94B61]/90 rounded-2xl py-6"
              >
                {isConnectingSonic ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Connecting...
                  </div>
                ) : sonicConnected ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Connected!
                  </div>
                ) : (
                  'Connect Sonic Wallet'
                )}
              </Button>
            </div>
          )}

          {step === 3 && (
            <div className="space-y-4">
              <div className="text-center">
                <Shield className="w-16 h-16 text-[#E94B61] mx-auto mb-4" />
                <h3 className="text-lg text-[#333333] mb-2">Age verification</h3>
                <p className="text-sm text-[#333333]/70">Zero-knowledge proof of age (18+)</p>
              </div>
              
              <div className="bg-[#FDE4E8] rounded-2xl p-4 text-center">
                <p className="text-sm text-[#333333]/70 mb-2">Your age data stays private</p>
                <p className="text-xs text-[#333333]/50">We only verify you're 18+ without storing your birth date</p>
              </div>
              
              <Button 
                onClick={handleAgeVerification}
                disabled={isVerifyingAge || ageVerified}
                className="w-full bg-[#E94B61] hover:bg-[#E94B61]/90 rounded-2xl py-6"
              >
                {isVerifyingAge ? (
                  <div className="flex items-center gap-2">
                    <div className="w-4 h-4 border-2 border-white border-t-transparent rounded-full animate-spin"></div>
                    Verifying...
                  </div>
                ) : ageVerified ? (
                  <div className="flex items-center gap-2">
                    <CheckCircle className="w-5 h-5" />
                    Verified! Starting your journey...
                  </div>
                ) : (
                  'Verify Age with ZK Proof'
                )}
              </Button>
            </div>
          )}
        </CardContent>
      </Card>
    </div>
  );
}