import React, { useState } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { StatsCounter } from './components/StatsCounter';
import { ClientLogos } from './components/ClientLogos';
import { CoreSolutions } from './components/CoreSolutions';
import { MarketplaceSimulator } from './components/MarketplaceSimulator';
import { EprCalculator } from './components/EprCalculator';
import { DrsInteractiveDemo } from './components/DrsInteractiveDemo';
import { StakeholdersSection } from './components/StakeholdersSection';
import { ImpactAndCharDham } from './components/ImpactAndCharDham';
import { SocialImpact } from './components/SocialImpact';
import { AwardsAndPartners } from './components/AwardsAndPartners';
import { Testimonials } from './components/Testimonials';
import { ArticlesSection } from './components/ArticlesSection';
import { AboutRecykal } from './components/AboutRecykal';
import { DemoBookingSection } from './components/DemoBookingSection';
import { Footer } from './components/Footer';
import { LoginModal } from './components/LoginModal';
import { DemoModal } from './components/DemoModal';
import { FloatingHelpDesk } from './components/FloatingHelpDesk';

export default function App() {
  const [loginModalOpen, setLoginModalOpen] = useState(false);
  const [demoModalOpen, setDemoModalOpen] = useState(false);
  const [demoModalRole, setDemoModalRole] = useState('Brand / PIBO');
  const [demoModalNotes, setDemoModalNotes] = useState('');

  const handleOpenDemo = (roleOrNotes?: string) => {
    if (roleOrNotes) {
      if (
        roleOrNotes.includes('Brand') ||
        roleOrNotes.includes('Recycler') ||
        roleOrNotes.includes('Aggregator') ||
        roleOrNotes.includes('Govt')
      ) {
        setDemoModalRole(roleOrNotes);
      } else {
        setDemoModalNotes(roleOrNotes);
      }
    }
    setDemoModalOpen(true);
  };

  const handleExploreMarketplace = () => {
    const el = document.getElementById('marketplace');
    if (el) {
      el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <div className="min-h-screen bg-white text-slate-800 flex flex-col font-sans selection:bg-emerald-500 selection:text-white antialiased">
      {/* 1. Header & Navigation */}
      <Navbar
        onOpenDemo={() => handleOpenDemo()}
        onOpenLogin={() => setLoginModalOpen(true)}
      />

      {/* 2. Hero Section */}
      <main className="flex-1">
        <Hero
          onOpenDemo={() => handleOpenDemo()}
          onExploreMarketplace={handleExploreMarketplace}
        />

        {/* 3. Live Stats Counter Banner */}
        <StatsCounter />

        {/* 4. Enterprise Client Brands */}
        <ClientLogos />

        {/* 5. Core Platform Solutions (Marketplace, Sustainability Suite, DRS, ReTrace) */}
        <CoreSolutions
          onOpenDemo={handleOpenDemo}
          onExploreMarketplace={handleExploreMarketplace}
        />

        {/* 6. Interactive Live Marketplace B2B Explorer */}
        <MarketplaceSimulator onOpenDemo={handleOpenDemo} />

        {/* 7. Interactive CPCB EPR Compliance Calculator */}
        <EprCalculator onOpenDemo={handleOpenDemo} />

        {/* 8. Interactive Deposit Refund System (DRS) Simulator */}
        <DrsInteractiveDemo />

        {/* 9. Who We Serve: Stakeholder Ecosystem */}
        <StakeholdersSection onOpenDemo={handleOpenDemo} />

        {/* 10. Flagship Himalayan Mission: Char Dham & Kedarnath Plastic Diversion */}
        <ImpactAndCharDham onOpenDemo={() => handleOpenDemo('DRS Municipal Inquiry')} />

        {/* 11. Social Inclusion & Safai Mitras Formalization */}
        <SocialImpact />

        {/* 12. Global Recognition & Accolades (WEF, Google, Digital India) */}
        <AwardsAndPartners />

        {/* 13. Customer Testimonials */}
        <Testimonials />

        {/* 14. Knowledge Hub & Insights */}
        <ArticlesSection />

        {/* 15. About Recykal: Mission & Backers */}
        <AboutRecykal onOpenDemo={() => handleOpenDemo('Enterprise Partnership')} />

        {/* 16. Comprehensive Consultation & Demo Request Form */}
        <DemoBookingSection
          prefilledRole={demoModalRole}
          prefilledNotes={demoModalNotes}
        />
      </main>

      {/* 17. Enterprise Footer */}
      <Footer />

      {/* 18. Modals & Interactive Float Components */}
      <LoginModal
        isOpen={loginModalOpen}
        onClose={() => setLoginModalOpen(false)}
      />

      <DemoModal
        isOpen={demoModalOpen}
        onClose={() => setDemoModalOpen(false)}
        initialRole={demoModalRole}
        initialNotes={demoModalNotes}
      />

      <FloatingHelpDesk />
    </div>
  );
}
