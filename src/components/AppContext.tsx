"use client";

import { createContext, useContext, useState, ReactNode } from 'react';

type Screen = 'landing' | 'onboarding' | 'profile-setup' | 'swipe' | 'match' | 'chat' | 'settings';

interface AppContextType {
  currentScreen: Screen;
  setCurrentScreen: (screen: Screen) => void;
  user: {
    name?: string;
    age?: number;
    musicPrefs?: string[];
    moviePrefs?: string[];
    isOnboarded?: boolean;
  };
  setUser: (user: any) => void;
  matchedUser?: {
    name: string;
    age: number;
    compatibility: number;
    image: string;
  };
  setMatchedUser: (user: any) => void;
}

const AppContext = createContext<AppContextType | undefined>(undefined);

export function AppProvider({ children }: { children: ReactNode }) {
  const [currentScreen, setCurrentScreen] = useState<Screen>('landing');
  const [user, setUser] = useState({});
  const [matchedUser, setMatchedUser] = useState();

  return (
    <AppContext.Provider value={{
      currentScreen,
      setCurrentScreen,
      user,
      setUser,
      matchedUser,
      setMatchedUser
    }}>
      {children}
    </AppContext.Provider>
  );
}

export function useApp() {
  const context = useContext(AppContext);
  if (context === undefined) {
    throw new Error('useApp must be used within an AppProvider');
  }
  return context;
}