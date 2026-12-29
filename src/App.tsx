import React from 'react';
import { BrowserRouter, Routes, Route } from 'react-router-dom';
import { Header } from './components/Header';
import { Breadcrumbs } from './components/Breadcrumbs';
import { Footer } from './components/Footer';
import { Home } from './pages/Home';
import { About } from './pages/About';
import { History } from './pages/History';
import { SrilaPrabhupada } from './pages/SrilaPrabhupada';
import { Architecture } from './pages/Architecture';
import { Deities } from './pages/Deities';
import { Philosophy } from './pages/Philosophy';
import { DailyWorship } from './pages/DailyWorship';
import { Festivals } from './pages/Festivals';
import { SocialContributions } from './pages/SocialContributions';
import { WaveCityProject } from './pages/WaveCityProject';
import { Gallery } from './pages/Gallery';
import { Visit } from './pages/Visit';
import { Contact } from './pages/Contact';
import { NotFound } from './pages/NotFound';

export function App() {
  return (
    <BrowserRouter basename={import.meta.env.BASE_URL}>
      <div className="min-h-screen flex flex-col bg-[#FFF9EF] text-[#38271F]">
        <Header />
        <Breadcrumbs />
        <main className="flex-1">
          <Routes>
            <Route path="/" element={<Home />} />
            <Route path="/about" element={<About />} />
            <Route path="/history" element={<History />} />
            <Route path="/srila-prabhupada" element={<SrilaPrabhupada />} />
            <Route path="/architecture" element={<Architecture />} />
            <Route path="/deities" element={<Deities />} />
            <Route path="/philosophy" element={<Philosophy />} />
            <Route path="/daily-worship" element={<DailyWorship />} />
            <Route path="/festivals" element={<Festivals />} />
            <Route path="/social-contributions" element={<SocialContributions />} />
            <Route path="/wave-city-project" element={<WaveCityProject />} />
            <Route path="/gallery" element={<Gallery />} />
            <Route path="/visit" element={<Visit />} />
            <Route path="/contact" element={<Contact />} />
            <Route path="*" element={<NotFound />} />
          </Routes>
        </main>
        <Footer />
      </div>
    </BrowserRouter>
  );
}

export default App;
