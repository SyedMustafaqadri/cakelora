import React from 'react';
import MainLayout from './components/layouts/MainLayout';
import Hero from './components/widgets/Hero';
import Features from './components/widgets/Features';
import HowItWorks from './components/widgets/HowItWorks';
import Testimonials from './components/widgets/Testimonials';
import PricingEstimator from './components/widgets/PricingEstimator';
import FAQ from './components/widgets/FAQ';
import FinalCTA from './components/widgets/FinalCTA';

function App() {
  return (
    <MainLayout>
      <Hero />
      <Features />
      <HowItWorks />
      <Testimonials />
      <PricingEstimator />
      <FAQ />
      <FinalCTA />
    </MainLayout>
  );
}

export default App;
