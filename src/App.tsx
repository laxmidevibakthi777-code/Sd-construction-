/**
 * @license
 * SPDX-License-Identifier: Apache-2.0
 */

import { useState } from 'react';
import { Header } from './components/Header';
import { Hero } from './components/Hero';
import { Services } from './components/Services';
import { CostEstimator } from './components/CostEstimator';
import { Highlights } from './components/Highlights';
import { Projects } from './components/Projects';
import { Reviews } from './components/Reviews';
import { Contact } from './components/Contact';
import { Footer } from './components/Footer';
import { WhatsAppWidget } from './components/WhatsAppWidget';
import type { ServiceKey } from './data/business';
import { buildEstimateWhatsAppMessage, type CostEstimateResult } from './utils/estimator';

function scrollToSection(id: string) {
  const el = document.getElementById(id);
  if (el) {
    el.scrollIntoView({ behavior: 'smooth', block: 'start' });
  }
}

export default function App() {
  const [preferredService, setPreferredService] = useState<ServiceKey>('Building Construction');
  const [prefillDetails, setPrefillDetails] = useState<{ text: string; key: number } | null>(null);
  const [whatsappMessage, setWhatsappMessage] = useState<string | undefined>(undefined);

  const handleNavigateQuote = () => {
    scrollToSection('quote-form');
  };

  const handleSelectService = (service: ServiceKey) => {
    setPreferredService(service);
    scrollToSection('quote-form');
  };

  const handleRequestFormalQuote = (service: ServiceKey, prefillText: string) => {
    setPreferredService(service);
    setPrefillDetails({ text: prefillText, key: Date.now() });
    scrollToSection('quote-form');
  };

  const handleEstimateChange = (result: CostEstimateResult) => {
    if (result.isValid) {
      setWhatsappMessage(buildEstimateWhatsAppMessage(result));
    } else {
      setWhatsappMessage(undefined);
    }
  };

  const handleRequestSimilar = (serviceLabel: string) => {
    const matched: ServiceKey =
      serviceLabel === 'Basement Waterproofing' ||
      serviceLabel === 'Bathroom Remodelling' ||
      serviceLabel === 'Building Construction'
        ? serviceLabel
        : 'Other';
    setPreferredService(matched);
    scrollToSection('quote-form');
  };

  return (
    <div className="min-h-screen bg-[#0B0F19] text-[#F9FAFB]">
      <Header onNavigateQuote={handleNavigateQuote} />
      <main>
        <Hero onRequestQuote={handleNavigateQuote} />
        <Services onSelectService={handleSelectService} />
        <CostEstimator
          onRequestFormalQuote={handleRequestFormalQuote}
          onEstimateChange={handleEstimateChange}
        />
        <Highlights />
        <Projects onRequestSimilar={handleRequestSimilar} />
        <Reviews />
        <Contact preferredService={preferredService} prefillDetails={prefillDetails} />
      </main>
      <Footer />
      <WhatsAppWidget message={whatsappMessage} />
    </div>
  );
}
