import Head from 'next/head'
import { AppProvider, useApp } from '@/components/AppContext'
import { Hero } from '@/components/Hero'
import { Features } from '@/components/Features'
import { PhoneMockup } from '@/components/PhoneMockup'
import { Testimonials } from '@/components/Testimonials'
import { Footer } from '@/components/Footer'
import { Onboarding } from '@/components/Onboarding'
import { ProfileSetup } from '@/components/ProfileSetup'
import { SwipeCards } from '@/components/SwipeCards'
import { MatchScreen } from '@/components/MatchScreen'
import { Chat } from '@/components/Chat'
import { Settings } from '@/components/Settings'

function AppContent() {
  const { currentScreen } = useApp()

  const renderScreen = () => {
    switch (currentScreen) {
      case 'landing':
        return (
          <div className="min-h-screen">
            <Hero />
            <Features />
            <PhoneMockup />
            <Testimonials />
            <Footer />
          </div>
        )
      case 'onboarding':
        return <Onboarding />
      case 'profile-setup':
        return <ProfileSetup />
      case 'swipe':
        return <SwipeCards />
      case 'match':
        return <MatchScreen />
      case 'chat':
        return <Chat />
      case 'settings':
        return <Settings />
      default:
        return (
          <div className="min-h-screen">
            <Hero />
            <Features />
            <PhoneMockup />
            <Testimonials />
            <Footer />
          </div>
        )
    }
  }

  return renderScreen()
}

export default function Home() {
  return (
    <>
      <Head>
        <title>LoveBeats Landing Page</title>
        <meta name="viewport" content="width=device-width, initial-scale=1.0" />
      </Head>
      <AppProvider>
        <AppContent />
      </AppProvider>
    </>
  )
}