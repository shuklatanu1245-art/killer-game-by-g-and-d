import React, { useState, useEffect } from 'react';
import { Download, Gamepad2, Users, Star, Smartphone, Monitor, AlertTriangle, ArrowLeft, Image as ImageIcon, Layout, Code, Video, MessageCircle, Send, ShieldCheck, Mail, Lock, ChevronRight, CheckCircle2, Upload, Loader2, Target, Zap, Award, Trash2, Plus, X, Globe } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const TAB_PATHS = {
  home: '/',
  services: '/services',
  portfolio: '/portfolio',
  games: '/games',
  contact: '/contact',
  admin: '/admin',
  gwalior: '/gwalior-electronics',
  'gwalior-android': '/gwalior-electronics-android',
  'gwalior-pc': '/gwalior-electronics-pc',
};

const getTabFromPath = (pathname) => {
  const clean = (pathname || '/').replace(/\/+$/, '').toLowerCase() || '/';
  if (clean === '/gwalior-electronics-android') return 'gwalior-android';
  if (clean === '/gwalior-electronics-pc') return 'gwalior-pc';
  if (clean === '/gwalior-electronics') return 'gwalior';
  if (clean === '/games') return 'games';
  if (clean === '/services') return 'services';
  if (clean === '/portfolio') return 'portfolio';
  if (clean === '/contact') return 'contact';
  if (clean === '/admin') return 'admin';
  return 'home';
};

const GWALIOR_DOWNLOADS = {
  version: '1.0.0',
  androidUrl: 'https://github.com/shuklatanu1245-art/killer-game-by-g-and-d/releases/download/gwalior-electronics-v1.0.0/GwaliorElectronics-v1.0.0.apk',
  androidFile: 'GwaliorElectronics-v1.0.0.apk',
  androidSize: '61.1 MB',
  windowsUrl: 'https://github.com/shuklatanu1245-art/killer-game-by-g-and-d/releases/download/gwalior-electronics-v1.0.0/GwaliorElectronics-PC.exe',
  windowsFile: 'GwaliorElectronics-PC.exe',
  windowsSize: '114.3 MB',
};

const parseMediaMetadata = (public_id) => {
  const titleMatch = public_id.match(/__TITLE__([a-zA-Z0-9_]+)/);
  const title = titleMatch ? titleMatch[1].replace(/_/g, ' ') : '';
  const urlMatch = public_id.match(/__URL__([a-zA-Z0-9_PCT:/.-]+)/);
  let link = urlMatch ? decodeURIComponent(urlMatch[1].replace(/PCT/g, '%')) : null;
  if (link && !link.startsWith('http://') && !link.startsWith('https://')) {
    link = 'https://' + link;
  }
  const isLinkOnly = public_id.includes('__LINKONLY__');
  return { title, link, isLinkOnly };
};

import { PORTFOLIO_CATEGORIES } from '../portfolioConfig';

export default function WebLanding({ onPlayWeb }) {
  const [activeTab, setActiveTab] = useState(() => {
    if (typeof window !== 'undefined') {
      return getTabFromPath(window.location.pathname);
    }
    return 'home';
  });
  const [dynamicServices, setDynamicServices] = useState([]);
  const [dynamicContacts, setDynamicContacts] = useState([]);
  const [loadingData, setLoadingData] = useState(true);

  const fetchDynamicData = async () => {
    try {
      const res = await fetch('/api/get-pricing');
      if (res.ok) {
        const data = await res.json();
        setDynamicServices(data.services || []);
        setDynamicContacts(data.contacts || []);
      }
    } catch (err) {
      console.error(err);
    }
    setLoadingData(false);
  };

  useEffect(() => {
    fetchDynamicData();
    const handlePopState = () => {
      setActiveTab(getTabFromPath(window.location.pathname));
    };
    window.addEventListener('popstate', handlePopState);
    return () => window.removeEventListener('popstate', handlePopState);
  }, []);

  const handleTabChange = (tab) => {
    setActiveTab(tab);
    if (typeof window !== 'undefined') {
      const targetPath = TAB_PATHS[tab] || '/';
      if (window.location.pathname !== targetPath) {
        window.history.pushState({}, '', targetPath);
      }
      window.scrollTo({ top: 0, behavior: 'smooth' });
    }
  };

  const renderTab = () => {
    switch (activeTab) {
      case 'home':
        return <HomeTab onNavigate={handleTabChange} />;
      case 'services':
        return <ServicesTab services={dynamicServices} loading={loadingData} />;
      case 'portfolio':
        return <PortfolioTab />;
      case 'games':
        return <GamesTab onPlayWeb={onPlayWeb} onNavigate={handleTabChange} />;
      case 'gwalior':
        return <GwaliorElectronicsPage mode="both" onNavigate={handleTabChange} />;
      case 'gwalior-android':
        return <GwaliorElectronicsPage mode="android" onNavigate={handleTabChange} />;
      case 'gwalior-pc':
        return <GwaliorElectronicsPage mode="pc" onNavigate={handleTabChange} />;
      case 'admin':
        return <AdminTab onDataChange={fetchDynamicData} services={dynamicServices} contacts={dynamicContacts} />;
      case 'contact':
        return <ContactTab contacts={dynamicContacts} />;
      default:
        return <HomeTab onNavigate={handleTabChange} />;
    }
  };

  return (
    <div className="min-h-screen bg-[#06070A] text-white flex flex-col font-sans relative overflow-x-hidden">
      
      {/* Top Announcement Ribbon */}
      <div className="bg-gradient-to-r from-[#172554] via-[#1E3A8A] to-[#172554] px-4 py-2 text-center text-xs font-mono font-bold border-b border-[#1E293B] flex items-center justify-center gap-3 text-gray-200">
        <span className="w-2 h-2 rounded-full bg-[#60A5FA] animate-ping"></span>
        <span>NEW RELEASE: GWALIOR ELECTRONICS v1.0.0 OUT NOW ON ANDROID &amp; PC</span>
        <span className="hidden sm:inline text-white/50">|</span>
        <button onClick={() => handleTabChange('gwalior')} className="hidden sm:inline text-[#93C5FD] hover:underline">DOWNLOAD NOW ?</button>
      </div>

      {/* Subtle Dark Cobalt Ambient Glows */}
      <div className="fixed top-[-10%] left-[-10%] w-[500px] h-[500px] bg-[#1D4ED8]/10 rounded-full filter blur-[180px] pointer-events-none z-0"></div>
      <div className="fixed bottom-[-10%] right-[-10%] w-[500px] h-[500px] bg-[#1E3A8A]/10 rounded-full filter blur-[180px] pointer-events-none z-0"></div>

      {/* Navbar */}
      <nav className="w-full border-b border-[#1A2233] bg-[#0C0F17]/95 backdrop-blur-md sticky top-0 z-50">
        <div className="max-w-6xl mx-auto px-6 py-4 flex flex-col md:flex-row items-center justify-between gap-4">
          <div className="flex items-center gap-3 cursor-pointer" onClick={() => handleTabChange('home')}>
            <div className="w-9 h-9 rounded-xl bg-gradient-to-br from-[#1D4ED8] to-[#1E3A8A] border border-[#3B82F6]/50 flex items-center justify-center font-display font-black text-white text-base shadow-md">
              C
            </div>
            <div>
              <h1 className="text-xl font-black tracking-widest uppercase leading-none font-display">Creovate <span className="text-[#3B82F6]">Studio</span></h1>
              <p className="text-[9px] text-gray-400 tracking-[0.2em] uppercase font-mono">Creative Agency</p>
            </div>
          </div>
          
          <div className="flex flex-wrap items-center justify-center gap-2 md:gap-3 text-xs md:text-sm font-bold tracking-widest uppercase">
            {['home', 'services', 'portfolio', 'games', 'contact'].map((tab) => {
              const isActive = activeTab === tab || (tab === 'games' && activeTab.startsWith('gwalior'));
              return (
                <button 
                  key={tab}
                  onClick={() => handleTabChange(tab)}
                  className={`transition-all py-2 px-3.5 rounded-lg font-mono text-xs ${isActive ? 'text-white bg-[#1A2233] border border-[#1D4ED8]/60 shadow-sm' : 'text-gray-400 hover:text-white hover:bg-white/5'}`}
                >
                  {tab === 'games' ? 'our games' : tab}
                </button>
              );
            })}
          </div>

          <button 
            onClick={() => handleTabChange('services')} 
            className="hidden md:flex px-4 py-2 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#1D4ED8] hover:bg-[#2563EB] text-white border border-[#3B82F6]/50 shadow-md transition-all items-center gap-1.5"
          >
            <span>Book Project</span>
            <span>?</span>
          </button>
        </div>
      </nav>

      {/* Main Content Area */}
      <main className="flex-1 w-full max-w-6xl mx-auto px-4 sm:px-6 py-8 relative z-10 flex flex-col">
        <AnimatePresence mode="wait">
          <motion.div 
            key={activeTab}
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -15 }}
            transition={{ duration: 0.25 }}
            className="w-full flex-1 flex flex-col"
          >
            {renderTab()}
          </motion.div>
        </AnimatePresence>
      </main>

      {/* Footer */}
      <footer className="w-full border-t border-[#1A2233] bg-[#07090E] py-10 text-center relative z-10 mt-auto font-mono text-xs text-gray-400">
        <div className="max-w-6xl mx-auto px-6 flex flex-col sm:flex-row items-center justify-between gap-6">
          <div className="flex items-center gap-3">
            <div className="w-7 h-7 rounded-lg bg-[#1D4ED8] flex items-center justify-center text-white font-bold text-xs">C</div>
            <div>
              <span className="text-white font-bold">CREOVATE STUDIO</span> &copy; {new Date().getFullYear()} All Rights Reserved.
            </div>
          </div>
          <div className="flex flex-wrap items-center justify-center gap-6">
            <button 
              onClick={() => handleTabChange('admin')} 
              className="text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
            >
              Admin Portal
            </button>
            <a 
              href="https://instagram.com/creov.atestudio" 
              target="_blank" 
              rel="noreferrer"
              className="text-gray-400 hover:text-[#60A5FA] transition-colors uppercase tracking-wider"
            >
              Instagram (@creov.atestudio)
            </a>
            <button 
              onClick={() => window.scrollTo({ top: 0, behavior: 'smooth' })} 
              className="text-gray-400 hover:text-white transition-colors uppercase tracking-wider"
            >
              Back to Top ?
            </button>
          </div>
        </div>
      </footer>
    </div>
  );
}

// --- TAB COMPONENTS ---

function getIconComponent(iconName) {
  if (iconName && iconName.startsWith('http')) {
    return <img src={iconName} alt="Service" className="w-16 h-16 object-cover rounded-xl shadow-lg border border-white/10" />;
  }
  switch (iconName) {
    case 'ImageIcon': return <ImageIcon size={40} />;
    case 'Layout': return <Layout size={40} />;
    case 'Code': return <Code size={40} />;
    case 'Video': return <video size={40} />;
    default: return <Star size={40} />;
  }
}

function HomeTab({ onNavigate }) {
  const [openFaq, setOpenFaq] = useState(null);

  const toggleFaq = (index) => {
    setOpenFaq(openFaq === index ? null : index);
  };

  return (
    <div className="flex flex-col flex-1 w-full space-y-16">
      
      {/* 1. HERO SECTION */}
      <div className="flex flex-col lg:flex-row items-center justify-between gap-12 pt-6 pb-4">
        <motion.div 
          initial={{ opacity: 0, x: -30 }}
          animate={{ opacity: 1, x: 0 }}
          transition={{ duration: 0.6 }}
          className="flex-1 text-left"
        >
          {/* Status Badge */}
          <div className="inline-flex items-center gap-2.5 px-3.5 py-1.5 rounded-full bg-[#111624] border border-[#1E2536] text-xs font-mono text-gray-300 mb-6">
            <span className="w-2 h-2 rounded-full bg-[#3B82F6] animate-pulse"></span>
            <span>CREATIVE DESIGN & VIDEO LAB</span>
            <span className="text-gray-600">|</span>
            <span className="text-[#60A5FA]">TOP TIER</span>
          </div>

          <h1 className="font-display text-5xl sm:text-7xl font-black uppercase tracking-tight text-white leading-[1.05] mb-6">
            CREATIVE IDEAS.<br/>
            <span className="text-transparent bg-clip-text bg-gradient-to-r from-[#93C5FD] via-[#3B82F6] to-[#1D4ED8]">
              VISUAL REALITY.
            </span>
          </h1>

          <p className="text-base sm:text-lg text-gray-300 max-w-xl mb-8 leading-relaxed font-normal">
            We help ambitious businesses, creators, and brands dominate their industry with viral video editing, high-converting posters, and modern high-speed websites.
          </p>

          <div className="flex flex-wrap items-center gap-2 text-xs font-mono mb-8">
            <span className="px-3 py-1.5 rounded-lg bg-[#111624] border border-[#1E2536] text-gray-300 flex items-center gap-1.5">
              <span>??</span> Graphic Design
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#111624] border border-[#1E2536] text-gray-300 flex items-center gap-1.5">
              <span>??</span> Viral Video Editing
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#111624] border border-[#1E2536] text-gray-300 flex items-center gap-1.5">
              <span>??</span> Modern Web Dev
            </span>
            <span className="px-3 py-1.5 rounded-lg bg-[#111624] border border-[#1E2536] text-gray-300 flex items-center gap-1.5">
              <span>?</span> Brand Logos
            </span>
          </div>

          <div className="flex flex-wrap items-center gap-3">
            <button 
              onClick={() => onNavigate('services')} 
              className="px-7 py-3.5 rounded-xl font-black text-xs uppercase tracking-widest bg-[#1D4ED8] hover:bg-[#2563EB] text-white border border-[#3B82F6]/50 shadow-lg shadow-[#1D4ED8]/25 transition-all flex items-center gap-2 transform hover:-translate-y-0.5"
            >
              <span>Explore Services</span>
              <span>?</span>
            </button>
            <button 
              onClick={() => onNavigate('portfolio')} 
              className="px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest bg-[#111624] hover:bg-[#181E2E] text-white border border-[#1E2536] transition-all flex items-center gap-2"
            >
              <span>View Portfolio</span>
              <span>??</span>
            </button>
            <button 
              onClick={() => onNavigate('games')} 
              className="px-7 py-3.5 rounded-xl font-bold text-xs uppercase tracking-widest bg-[#111624] hover:bg-[#181E2E] text-[#60A5FA] border border-[#1E2536] transition-all flex items-center gap-2"
            >
              <span>Our In-House Games</span>
              <span>??</span>
            </button>
          </div>
        </motion.div>
        
        {/* Right Hero Poster Showcase */}
        <motion.div 
          initial={{ opacity: 0, scale: 0.95 }}
          animate={{ opacity: 1, scale: 1 }}
          transition={{ duration: 0.6, delay: 0.2 }}
          className="w-full lg:w-[420px] relative"
        >
          <div className="rounded-2xl border-2 border-[#1E2536] bg-[#0E121D] overflow-hidden shadow-2xl p-3 relative group">
            <div className="relative rounded-xl overflow-hidden border border-[#1E2536] bg-[#05060A]">
              <img 
                src="/creovate_poster.png" 
                alt="Creovate Studio" 
                className="w-full h-auto object-cover rounded-lg group-hover:scale-[1.02] transition-transform duration-500" 
                onError={(e) => { e.currentTarget.src = '/logo.jpg'; }}
              />
              <div className="absolute bottom-3 left-3 right-3 bg-[#090C14]/95 border border-[#1E2536] p-3 rounded-xl flex items-center justify-between">
                <div>
                  <div className="text-[10px] font-mono uppercase font-bold text-[#60A5FA]">Creovate Studio</div>
                  <div className="text-xs font-bold text-white">Full-Suite Digital & Creative Lab</div>
                </div>
                <div className="w-7 h-7 rounded-lg bg-[#1D4ED8] flex items-center justify-center text-white text-xs font-bold">?</div>
              </div>
            </div>

            <div className="mt-3 p-2.5 rounded-xl bg-[#111624] border border-[#1E2536] flex items-center justify-between text-xs font-mono">
              <span className="text-gray-400">?? Latest Game:</span>
              <button onClick={() => onNavigate('gwalior')} className="text-[#60A5FA] font-bold hover:underline">Gwalior Electronics v1.0.0 ?</button>
            </div>
          </div>
        </motion.div>
      </div>

      {/* 2. INFINITE MARQUEE TICKER */}
      <div className="border-y border-[#1A2233] bg-[#0A0D15] py-3.5 -mx-4 sm:-mx-6 overflow-hidden">
        <div className="animate-marquee whitespace-nowrap text-xs font-black tracking-[0.25em] uppercase text-gray-400">
          <span className="mx-6 flex items-center gap-2">? STUNNING GRAPHIC DESIGN</span>
          <span className="mx-6 flex items-center gap-2 text-white">? PRO VIDEO & REELS EDITING</span>
          <span className="mx-6 flex items-center gap-2">? FAST & RESPONSIVE WEBSITES</span>
          <span className="mx-6 flex items-center gap-2 text-[#60A5FA]">? REDROLE OFFLINE (PARTY GAME)</span>
          <span className="mx-6 flex items-center gap-2">? BRAND LOGOS & POSTERS</span>
          <span className="mx-6 flex items-center gap-2 text-[#60A5FA]">? MINI MALL TYCOON (3D SIM)</span>
          <span className="mx-6 flex items-center gap-2">? STUNNING GRAPHIC DESIGN</span>
          <span className="mx-6 flex items-center gap-2 text-white">? PRO VIDEO & REELS EDITING</span>
          <span className="mx-6 flex items-center gap-2">? FAST & RESPONSIVE WEBSITES</span>
          <span className="mx-6 flex items-center gap-2 text-[#60A5FA]">? REDROLE OFFLINE (PARTY GAME)</span>
        </div>
      </div>

      {/* 3. STATS & CREDIBILITY GRID */}
      <div className="grid grid-cols-2 md:grid-cols-4 gap-4 text-center">
        <div className="p-5 rounded-2xl bg-[#090C12] border border-[#1A2233] hover:border-[#1D4ED8] transition-colors">
          <h4 className="font-display text-4xl font-black text-[#60A5FA] mb-1">50+</h4>
          <p className="text-xs font-mono text-gray-300 font-bold uppercase">Projects Delivered</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Posters, Videos & Web</p>
        </div>
        <div className="p-5 rounded-2xl bg-[#090C12] border border-[#1A2233] hover:border-[#1D4ED8] transition-colors">
          <h4 className="font-display text-4xl font-black text-white mb-1">100%</h4>
          <p className="text-xs font-mono text-gray-300 font-bold uppercase">Satisfaction Rate</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Direct Collaboration</p>
        </div>
        <div className="p-5 rounded-2xl bg-[#090C12] border border-[#1A2233] hover:border-[#1D4ED8] transition-colors">
          <h4 className="font-display text-4xl font-black text-white mb-1">24h</h4>
          <p className="text-xs font-mono text-gray-300 font-bold uppercase">Express Turnaround</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Fast-track delivery</p>
        </div>
        <div className="p-5 rounded-2xl bg-[#090C12] border border-[#1A2233] hover:border-[#1D4ED8] transition-colors">
          <h4 className="font-display text-4xl font-black text-[#60A5FA] mb-1">100K+</h4>
          <p className="text-xs font-mono text-gray-300 font-bold uppercase">In-House Installs</p>
          <p className="text-[10px] text-gray-500 mt-0.5">Player community</p>
        </div>
      </div>

      {/* 4. THE 3 CORE PILLARS (WHY CHOOSE US) */}
      <div className="w-full bg-[#0E121D] rounded-3xl p-8 sm:p-10 border border-[#1A2233]">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="font-mono text-xs text-[#60A5FA] uppercase font-bold">Why Creovate Studio</span>
          <h2 className="font-display text-3xl font-black uppercase text-white mt-1">Built to Make You Stand Out</h2>
          <p className="text-xs text-gray-400 mt-2">We don't use generic templates. Everything is custom crafted for maximum engagement.</p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="solid-card rounded-2xl border border-[#1A2233] bg-[#090C12] p-6">
            <div className="w-12 h-12 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/40 flex items-center justify-center text-xl mb-4 font-bold text-[#60A5FA]">
              01
            </div>
            <h3 className="font-display text-lg font-bold uppercase text-white mb-2">High-Retention Video Hooks</h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              90% of viewers leave in the first 3 seconds. Our video editing is crafted with sound effects, dynamic subtitles, and motion pacing that hold attention.
            </p>
            <div className="text-[11px] font-mono text-[#60A5FA]">? Hook Rate Optimization</div>
          </div>

          <div className="solid-card rounded-2xl border border-[#1A2233] bg-[#090C12] p-6">
            <div className="w-12 h-12 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/40 flex items-center justify-center text-xl mb-4 font-bold text-[#60A5FA]">
              02
            </div>
            <h3 className="font-display text-lg font-bold uppercase text-white mb-2">Signature Brand Architecture</h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              From crisp modern logo marks to high-conversion product posters, we give your brand an authoritative look that clients trust immediately.
            </p>
            <div className="text-[11px] font-mono text-[#60A5FA]">? Distinct Visual Identity</div>
          </div>

          <div className="solid-card rounded-2xl border border-[#1A2233] bg-[#090C12] p-6">
            <div className="w-12 h-12 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/40 flex items-center justify-center text-xl mb-4 font-bold text-[#60A5FA]">
              03
            </div>
            <h3 className="font-display text-lg font-bold uppercase text-white mb-2">High-Speed Modern Web</h3>
            <p className="text-xs text-gray-400 leading-relaxed mb-4">
              We design and code lightning-fast web experiences built with React and Tailwind that look stunning on mobile and desktop without lag.
            </p>
            <div className="text-[11px] font-mono text-[#60A5FA]">? 100/100 Performance UX</div>
          </div>
        </div>
      </div>

      {/* 5. DETAILED SERVICES BENTO GRID */}
      <div>
        <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4 mb-8">
          <div>
            <span className="font-mono text-xs text-[#60A5FA] uppercase font-bold">Services & Deliverables</span>
            <h2 className="font-display text-3xl font-black uppercase text-white mt-1">Our Core Services</h2>
          </div>
          <button onClick={() => onNavigate('services')} className="text-xs font-mono text-[#60A5FA] hover:underline">
            View All Plans & Pricing ?
          </button>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {/* Service 1 */}
          <div className="solid-card rounded-2xl border border-[#1A2233] bg-[#0E121D] p-7 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="w-12 h-12 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/40 flex items-center justify-center text-2xl">
                  ??
                </span>
                <span className="px-2.5 py-1 rounded bg-[#111624] text-[#60A5FA] font-mono text-[10px] font-bold">FAST DELIVERY</span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-2">Graphic Design & Branding</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Eye-catching visuals tailored to convert viewers into paying clients and loyal followers.
              </p>
              
              <div className="space-y-2 mb-8 text-xs font-mono text-gray-300">
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Brand Logos & Identity Kits</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Promotional Posters & Banners</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Social Media Ad Creatives</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> High CTR YouTube Thumbnails</div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E2536] flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400">Custom Scope</span>
              <button onClick={() => onNavigate('services')} className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-bold text-xs uppercase transition-colors">
                Book Design ?
              </button>
            </div>
          </div>

          {/* Service 2 */}
          <div className="solid-card rounded-2xl border-2 border-[#1D4ED8] bg-[#0E121D] p-7 flex flex-col justify-between relative shadow-xl">
            <div className="absolute -top-3 right-6 bg-[#1D4ED8] text-white text-[9px] font-mono font-black uppercase px-3 py-1 rounded-full shadow-md">
              MOST IN-DEMAND
            </div>

            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="w-12 h-12 rounded-xl bg-[#1D4ED8] text-white flex items-center justify-center text-2xl shadow-md">
                  ??
                </span>
                <span className="px-2.5 py-1 rounded bg-[#111624] text-white font-mono text-[10px] font-bold">4K 60FPS</span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-2">Pro Video & Reels Editing</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                High-retention editing tailored to trigger the Instagram, TikTok, and YouTube algorithms.
              </p>
              
              <div className="space-y-2 mb-8 text-xs font-mono text-gray-300">
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Instagram & TikTok Reels (9:16)</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> YouTube Long-Form & Podcasts</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Sound FX & Dynamic Subtitles</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Color Grading & Motion Graphics</div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E2536] flex items-center justify-between">
              <span className="text-xs font-bold text-[#60A5FA]">Fast 24-48h</span>
              <button onClick={() => onNavigate('services')} className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-bold text-xs uppercase transition-colors">
                Book Video ?
              </button>
            </div>
          </div>

          {/* Service 3 */}
          <div className="solid-card rounded-2xl border border-[#1A2233] bg-[#0E121D] p-7 flex flex-col justify-between">
            <div>
              <div className="flex justify-between items-center mb-6">
                <span className="w-12 h-12 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/40 flex items-center justify-center text-2xl">
                  ??
                </span>
                <span className="px-2.5 py-1 rounded bg-[#111624] text-[#60A5FA] font-mono text-[10px] font-bold">CLEAN CODE</span>
              </div>
              <h3 className="font-display text-2xl font-bold uppercase text-white mb-2">Web Design & Development</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-6">
                Custom responsive websites engineered for speed, conversions, and seamless mobile UX.
              </p>
              
              <div className="space-y-2 mb-8 text-xs font-mono text-gray-300">
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> React + Tailwind Web Architecture</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Agency & Business Landing Pages</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Custom Admin Portals & CMS</div>
                <div className="flex items-center gap-2"><span className="text-[#60A5FA]">?</span> Vercel Deployment & Domain Setup</div>
              </div>
            </div>

            <div className="pt-4 border-t border-[#1E2536] flex items-center justify-between">
              <span className="text-xs font-bold text-gray-400">Full Setup</span>
              <button onClick={() => onNavigate('services')} className="px-4 py-2 rounded-lg bg-[#1D4ED8] hover:bg-[#2563EB] text-white font-bold text-xs uppercase transition-colors">
                Get Website ?
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* 6. HOW WE WORK (4-STEP WORKFLOW) */}
      <div className="w-full bg-[#0B0E16] rounded-3xl p-8 sm:p-10 border border-[#1A2233]">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="font-mono text-xs text-[#60A5FA] uppercase font-bold">Direct Process</span>
          <h2 className="font-display text-3xl font-black uppercase text-white mt-1">How We Work With You</h2>
          <p className="text-xs text-gray-400 mt-2">Fast, direct, and zero unnecessary meetings.</p>
        </div>

        <div className="grid grid-cols-1 sm:grid-cols-2 md:grid-cols-4 gap-6">
          <div className="p-5 rounded-2xl bg-[#090C12] border border-[#1A2233] text-left">
            <div className="w-10 h-10 rounded-xl bg-[#111624] border border-[#1E2536] text-[#60A5FA] font-display font-black text-sm flex items-center justify-center mb-4">
              01
            </div>
            <h4 className="font-display font-bold text-base uppercase text-white mb-1.5">Share Your Vision</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Drop us your raw footage, poster reference, or web brief via Instagram or our contact tab.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#090C12] border border-[#1A2233] text-left">
            <div className="w-10 h-10 rounded-xl bg-[#111624] border border-[#1E2536] text-[#60A5FA] font-display font-black text-sm flex items-center justify-center mb-4">
              02
            </div>
            <h4 className="font-display font-bold text-base uppercase text-white mb-1.5">First Draft in 48h</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Our experts craft the initial video cut or design draft and deliver it for your review.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#090C12] border border-[#1A2233] text-left">
            <div className="w-10 h-10 rounded-xl bg-[#111624] border border-[#1E2536] text-[#60A5FA] font-display font-black text-sm flex items-center justify-center mb-4">
              03
            </div>
            <h4 className="font-display font-bold text-base uppercase text-white mb-1.5">Polish & Refine</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              We fine-tune the colors, sound design, pacing, and graphics based on your feedback.
            </p>
          </div>

          <div className="p-5 rounded-2xl bg-[#090C12] border border-[#1A2233] text-left">
            <div className="w-10 h-10 rounded-xl bg-[#111624] border border-[#1E2536] text-[#60A5FA] font-display font-black text-sm flex items-center justify-center mb-4">
              04
            </div>
            <h4 className="font-display font-bold text-base uppercase text-white mb-1.5">Final Launch</h4>
            <p className="text-xs text-gray-400 leading-relaxed">
              Receive full high-res 4K deliverables, source assets, or live deployed web platforms.
            </p>
          </div>
        </div>
      </div>

      {/* 7. IN-HOUSE GAMES SPOTLIGHT BANNER */}
      <div className="rounded-2xl border border-[#1E2536] bg-[#0E121D] p-8 flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="flex items-center gap-5">
          <div className="w-16 h-16 rounded-2xl bg-[#111624] border border-[#1E2536] flex items-center justify-center text-3xl shadow-inner">
            ??
          </div>
          <div>
            <div className="text-[10px] font-mono uppercase font-bold text-[#60A5FA]">In-House Game Development</div>
            <h3 className="font-display text-2xl font-black uppercase text-white">We Also Build & Publish Games</h3>
            <p className="text-xs text-gray-400 mt-1 max-w-md">Experience our original creations: <strong>Gwalior Electronics</strong>, <strong>RedRole Offline</strong> & <strong>Mini Mall Tycoon</strong>.</p>
          </div>
        </div>
        <div className="flex flex-wrap gap-3">
          <button 
            onClick={() => onNavigate('gwalior')} 
            className="px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#1D4ED8] hover:bg-[#2563EB] text-white border border-[#3B82F6]/50 shadow-md transition-all whitespace-nowrap"
          >
            Download Gwalior Electronics ?
          </button>
          <button 
            onClick={() => onNavigate('games')} 
            className="px-5 py-3.5 rounded-xl font-bold text-xs uppercase tracking-wider bg-[#111624] hover:bg-[#181E2E] text-white border border-[#1E2536] transition-all whitespace-nowrap"
          >
            All Games
          </button>
        </div>
      </div>



      {/* 9. FAQ ACCORDION */}
      <div className="w-full">
        <div className="text-center max-w-xl mx-auto mb-10">
          <span className="font-mono text-xs text-[#60A5FA] uppercase font-bold">Got Questions?</span>
          <h2 className="font-display text-3xl font-black uppercase text-white mt-1">Frequently Asked Questions</h2>
        </div>

        <div className="max-w-3xl mx-auto space-y-3">
          {[
            {
              q: "How fast do you deliver video edits and graphic designs?",
              a: "Standard video edits and promotional posters are delivered within 24 to 48 hours. For urgent projects, express turnaround is also available."
            },
            {
              q: "Can we request revisions if we need changes?",
              a: "Yes, absolutely! We want you to be 100% satisfied with the final asset. Minor revisions, text tweaks, color adjustments, and pacing edits are included."
            },
            {
              q: "Are RedRole and Mini Mall Tycoon free to play?",
              a: "Yes! Both games are developed in-house by Creovate Studio. You can download the Android APK from our 'Our Games' tab or play in your browser instantly."
            },
            {
              q: "How do we start a project?",
              a: "Simply reach out via Instagram DM at @creov.atestudio or submit a service request through our website. We typically reply within minutes!"
            }
          ].map((faq, i) => (
            <div key={i} className="rounded-xl border border-[#1A2233] bg-[#0E121D] overflow-hidden">
              <button 
                onClick={() => toggleFaq(i)}
                className="w-full p-5 text-left font-display font-bold text-sm uppercase text-white flex justify-between items-center hover:bg-white/[0.02] transition-colors"
              >
                <span>{faq.q}</span>
                <span className="text-lg text-[#60A5FA] font-mono">{openFaq === i ? '?' : '+'}</span>
              </button>
              {openFaq === i && (
                <div className="px-5 pb-5 text-xs text-gray-400 leading-relaxed border-t border-[#1A2233] pt-3">
                  {faq.a}
                </div>
              )}
            </div>
          ))}
        </div>
      </div>

      {/* 10. FINAL CTA BANNER */}
      <div className="max-w-3xl mx-auto w-full text-center rounded-3xl border-2 border-[#1D4ED8] bg-[#090C12] p-8 sm:p-12 shadow-2xl relative overflow-hidden">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#172554] text-[#93C5FD] text-[10px] font-mono font-bold uppercase mb-4">
          <span>READY TO ELEVATE YOUR BRAND?</span>
        </div>
        <h2 className="font-display text-3xl sm:text-4xl font-black uppercase text-white mb-4">
          Let's Build Something <span className="text-[#3B82F6]">Extraordinary</span>
        </h2>
        <p className="text-xs sm:text-sm text-gray-300 leading-relaxed max-w-lg mx-auto mb-8">
          Whether you need viral reels that explode your reach, posters that captivate, or a high-converting website, Creovate Studio is ready.
        </p>

        <div className="flex flex-wrap items-center justify-center gap-3">
          <a 
            href="https://instagram.com/creov.atestudio" 
            target="_blank" 
            rel="noreferrer" 
            className="px-8 py-4 rounded-xl font-black text-xs uppercase tracking-widest bg-[#1D4ED8] hover:bg-[#2563EB] text-white border border-[#3B82F6]/50 shadow-xl shadow-[#1D4ED8]/30 transition-all flex items-center gap-2"
          >
            <span>Chat on Instagram (@creov.atestudio)</span>
            <span>?</span>
          </a>
          <button 
            onClick={() => onNavigate('services')} 
            className="px-7 py-4 rounded-xl font-bold text-xs uppercase tracking-widest bg-[#111624] hover:bg-[#181E2E] text-white border border-[#1E2536] transition-all"
          >
            Book a Service Now
          </button>
        </div>
      </div>

    </div>
  );
}

function ServicesTab({ services, loading }) {
  const [orderModal, setOrderModal] = useState({ isOpen: false, serviceTitle: null });
  const [orderForm, setOrderForm] = useState({ name: "", email: "", phone: "", details: "" });
  const [submitting, setSubmitting] = useState(false);

  const handleOrderSubmit = async (e) => {
    e.preventDefault();
    setSubmitting(true);
    
    try {
      const fullDetails = orderForm.phone ? `Phone: ${orderForm.phone}\n\n${orderForm.details}` : orderForm.details;
      
      const res = await fetch("/api/create-order", {
        method: "POST",
        headers: { "Content-Type": "application/json" },
        body: JSON.stringify({
          name: orderForm.name,
          email: orderForm.email,
          plan_title: orderModal.serviceTitle,
          plan_name: 'Standard Service',
          price: 'N/A',
          details: fullDetails
        })
      });
      
      if (res.ok) {
        alert("Booking request sent successfully! We will contact you soon.");
        setOrderModal({ isOpen: false, serviceTitle: null });
        setOrderForm({ name: "", email: "", phone: "", details: "" });
      } else {
        alert("Failed to send booking request.");
      }
    } catch (err) {
      alert("Error sending request.");
    }
    setSubmitting(false);
  };

  if (loading) return <div className="text-center py-20"><Loader2 className="animate-spin mx-auto text-[#3B82F6]" size={40} /></div>;
  if (!services || services.length === 0) return <div className="text-center py-20 text-gray-500">No services available. Init DB from Admin Panel.</div>;

  return (
    <div className="flex flex-col items-center justify-center flex-1 w-full">
      <h2 className="text-4xl font-black uppercase tracking-widest mb-4 text-center font-display">
        Our <span className="text-[#3B82F6]">Services</span>
      </h2>
      <p className="text-gray-400 font-bold tracking-widest text-sm uppercase mb-12 text-center max-w-lg font-mono">
        Premium designs and edits for your brand.
      </p>
      
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6 w-full">
        {services.map((s, i) => (
          <motion.div 
            key={i} 
            whileHover={{ scale: 1.05, y: -5 }}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.4, delay: i * 0.1 }}
            className={`p-8 rounded-2xl border ${s.border_color}/50 bg-[#0A0D14] flex flex-col items-center text-center shadow-xl relative overflow-hidden group`}
          >
            <div className={`absolute inset-0 ${s.bg} ${s.image_url ? 'opacity-90' : 'opacity-0'} group-hover:opacity-100 transition-opacity duration-300`}></div>
              {s.image_url && <div className="absolute inset-0 bg-cover bg-center opacity-30 group-hover:opacity-60 transition-opacity duration-300" style={{ backgroundImage: `url(${s.image_url})` }}></div>}
            <div className={`${s.color} mb-6 relative z-10 drop-shadow-lg`}>{getIconComponent(s.icon)}</div>
            <h3 className="text-xl font-black uppercase tracking-wider mb-4 relative z-10">{s.title}</h3>
            <p className="text-gray-400 text-sm relative z-10 flex-1">{s.description}</p>
            
            <div className="mt-8 relative z-10 w-full">
              <button onClick={() => setOrderModal({ isOpen: true, serviceTitle: s.title })} className={`w-full py-3 rounded-xl border border-white/10 group-hover:border-white/30 text-xs font-black uppercase tracking-widest ${s.color} bg-black/50 transition-all`}>
                Book Now &rarr;
              </button>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Booking Modal */}
      {orderModal.isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#0A0D14] border border-white/10 p-8 rounded-3xl w-full max-w-md shadow-2xl relative animate-in zoom-in-95 duration-200">
            <button 
              onClick={() => setOrderModal({ isOpen: false, serviceTitle: null })} 
              className="absolute top-4 right-4 text-gray-500 hover:text-white"
            >?</button>
            <h3 className="text-2xl font-black uppercase tracking-widest mb-2">Book Service</h3>
            <p className="text-[#00E5FF] font-bold text-xs uppercase tracking-widest mb-6">
              {orderModal.serviceTitle}
            </p>
            
            <form className="space-y-4" onSubmit={handleOrderSubmit}>
              <div><label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Your Name</label><input required type="text" value={orderForm.name} onChange={e => setOrderForm({...orderForm, name: e.target.value})} className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white focus:border-[#00E5FF] outline-none" /></div>
              <div><label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Email / Instagram</label><input required type="text" value={orderForm.email} onChange={e => setOrderForm({...orderForm, email: e.target.value})} className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white focus:border-[#00E5FF] outline-none" /></div>
              <div><label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Phone Number (Optional)</label><input type="tel" value={orderForm.phone} onChange={e => setOrderForm({...orderForm, phone: e.target.value})} className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white focus:border-[#00E5FF] outline-none" /></div>
              <div><label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Project Details</label><textarea required rows="3" value={orderForm.details} onChange={e => setOrderForm({...orderForm, details: e.target.value})} className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white focus:border-[#00E5FF] outline-none resize-none"></textarea></div>
              <button type="submit" disabled={submitting} className="w-full bg-[#00E5FF] text-black font-black uppercase tracking-widest py-4 rounded-xl mt-4 hover:bg-[#00E5FF]/80 transition-colors">
                {submitting ? "Sending..." : "Confirm Booking"}
              </button>
            </form>
          </div>
        </div>
      )}
    </div>
  );
}

function PortfolioTab() {
  const [activeCat, setActiveCat] = useState("All");
  const [activeSubcat, setActiveSubcat] = useState("All");
  const [activeNiche, setActiveNiche] = useState("All");

  const [images, setImages] = useState([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    Promise.all([
      fetch('https://res.cloudinary.com/kcfjib2f/image/list/creovate_portfolio.json').then(res => res.ok ? res.json() : {}),
      fetch('https://res.cloudinary.com/kcfjib2f/video/list/creovate_portfolio.json').then(res => res.ok ? res.json() : {})
    ])
    .then(([imgData, vidData]) => {
      const imgs = (imgData.resources || []).map(r => ({...r, resource_type: 'image'}));
      const vids = (vidData.resources || []).map(r => ({...r, resource_type: 'video'}));
      let allMedia = [...imgs, ...vids].sort((a,b) => b.version - a.version);
      setImages(allMedia);
      setLoading(false);
    })
    .catch(err => {
      console.error("Cloudinary fetch error:", err);
      setLoading(false);
    });
  }, []);

  return (
    <div className="flex flex-col items-center flex-1 w-full">
      <h2 className="text-4xl font-black uppercase tracking-widest mb-4 text-center font-display">
        Our <span className="text-[#3B82F6]">Portfolio</span>
      </h2>
      <p className="text-gray-400 font-bold tracking-widest text-sm uppercase mb-12 text-center max-w-lg font-mono">
        Explore our recent work.
        </p>
        
        <div className="w-full max-w-6xl mb-8 flex flex-col items-center space-y-4">
          <div className="flex flex-wrap justify-center gap-2">
            <button onClick={() => { setActiveCat("All"); setActiveSubcat("All"); setActiveNiche("All"); }} className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${activeCat === "All" ? 'bg-[#1D4ED8] text-white shadow-md' : 'bg-[#111624] text-gray-400 hover:text-white border border-[#1E2536]'}`}>All</button>
            {PORTFOLIO_CATEGORIES.map(c => (
              <button key={c.name} onClick={() => { setActiveCat(c.name); setActiveSubcat("All"); setActiveNiche("All"); }} className={`px-4 py-2 rounded-full text-xs font-bold uppercase tracking-wider ${activeCat === c.name ? 'bg-[#1D4ED8] text-white shadow-md' : 'bg-[#111624] text-gray-400 hover:text-white border border-[#1E2536]'}`}>{c.name}</button>
            ))}
          </div>
          
          {activeCat !== "All" && PORTFOLIO_CATEGORIES.find(c => c.name === activeCat)?.subcategories.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2">
              <button onClick={() => { setActiveSubcat("All"); setActiveNiche("All"); }} className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider ${activeSubcat === "All" ? 'bg-[#2563EB] text-white' : 'bg-[#111624] text-gray-400 hover:text-white border border-[#1E2536]'}`}>All {activeCat}</button>
              {PORTFOLIO_CATEGORIES.find(c => c.name === activeCat).subcategories.map(s => (
                <button key={s.name} onClick={() => { setActiveSubcat(s.name); setActiveNiche("All"); }} className={`px-4 py-2 rounded-full text-[10px] font-bold uppercase tracking-wider ${activeSubcat === s.name ? 'bg-[#2563EB] text-white' : 'bg-[#111624] text-gray-400 hover:text-white border border-[#1E2536]'}`}>{s.name}</button>
              ))}
            </div>
          )}
          
          {activeSubcat !== "All" && PORTFOLIO_CATEGORIES.find(c => c.name === activeCat)?.subcategories.find(s => s.name === activeSubcat)?.niches.length > 0 && (
            <div className="flex flex-wrap justify-center gap-2 max-w-4xl">
              <button onClick={() => setActiveNiche("All")} className={`px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${activeNiche === "All" ? 'border-white text-white bg-white/10' : 'border-white/10 text-gray-500 hover:bg-white/5'}`}>All Niches</button>
              {PORTFOLIO_CATEGORIES.find(c => c.name === activeCat).subcategories.find(s => s.name === activeSubcat).niches.map(n => (
                <button key={n} onClick={() => setActiveNiche(n)} className={`px-3 py-1.5 rounded-full text-[9px] font-bold uppercase tracking-wider border ${activeNiche === n ? 'border-white text-white bg-white/10' : 'border-white/10 text-gray-500 hover:bg-white/5'}`}>{n}</button>
              ))}
            </div>
          )}
        </div>
      
      {loading ? (
        <div className="flex items-center gap-3 text-[#3B82F6] mt-10 font-mono">
          <Loader2 className="animate-spin" size={32} />
          <span className="font-bold tracking-widest uppercase">Loading Portfolio...</span>
        </div>
      ) : images.length > 0 ? (
        <div className="columns-1 sm:columns-2 md:columns-3 gap-6 w-full space-y-6">
          {(images.filter(m => {
              if(activeCat === "All") return true;
              const catSafe = activeCat.replace(/[^a-zA-Z0-9 ]/g, "").replace(/ /g, "_");
              if(!m.public_id.includes("__CAT__" + catSafe)) return false;
              
              if(activeSubcat !== "All") {
                const subSafe = activeSubcat.replace(/[^a-zA-Z0-9 ]/g, "").replace(/ /g, "_");
                if(!m.public_id.includes("__SUBCAT__" + subSafe)) return false;
              }
              
              if(activeNiche !== "All") {
                const nicheSafe = activeNiche.replace(/[^a-zA-Z0-9 ]/g, "").replace(/ /g, "_");
                if(!m.public_id.includes("__NICHE__" + nicheSafe)) return false;
              }
              return true;
            })).map((media, idx) => (
            <motion.div 
              key={media.public_id}
              initial={{ opacity: 0, scale: 0.9 }}
              animate={{ opacity: 1, scale: 1 }}
              transition={{ duration: 0.4, delay: idx * 0.05 }}
              whileHover={{ scale: 1.02 }}
              className="relative rounded-2xl overflow-hidden border border-white/10 group bg-[#0A0D14] break-inside-avoid"
            >
              {(() => {
                const { title, link, isLinkOnly } = parseMediaMetadata(media.public_id);
                const InnerContent = () => (
                  <>
                    {isLinkOnly ? (
                      <div className="w-full aspect-video flex flex-col items-center justify-center p-6 bg-[#0E121D] group-hover:bg-[#111624] transition-colors border border-[#1A2233] rounded-xl">
                        <Globe className="text-[#3B82F6] mb-4 group-hover:scale-110 transition-transform" size={48} />
                        <h4 className="text-white font-bold">{title || "Visit Website"}</h4>
                        <p className="text-[#60A5FA] text-xs font-bold uppercase mt-2 opacity-0 group-hover:opacity-100 transition-opacity">Click to Open</p>
                      </div>
                    ) : media.resource_type === 'video' ? (
                      <video 
                        src={`https://res.cloudinary.com/kcfjib2f/video/upload/q_auto:eco,f_auto,w_600,c_limit,vc_auto/v${media.version}/${media.public_id}.${media.format}`}
                        controls preload="metadata" playsInline
                        className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    ) : (
                      <img 
                        src={`https://res.cloudinary.com/kcfjib2f/image/upload/q_auto,f_auto,w_800,c_limit/v${media.version}/${media.public_id}.${media.format}`}
                        alt="Portfolio Item" loading="lazy"
                        className="w-full h-auto object-contain transition-transform duration-500 group-hover:scale-105"
                      />
                    )}
                    {title && !isLinkOnly && (
                      <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-3 backdrop-blur-sm transform translate-y-full group-hover:translate-y-0 transition-transform duration-300 pointer-events-none">
                        <p className="text-white font-bold tracking-widest text-sm uppercase text-center">{title}</p>
                      </div>
                    )}
                  </>
                );

                return link ? (
                  <a href={link} target="_blank" rel="noreferrer" className="block w-full h-full">
                    <InnerContent />
                  </a>
                ) : (
                  <InnerContent />
                );
              })()}
            </motion.div>
          ))}
        </div>
      ) : (
        <div className="text-center mt-10 p-10 border border-white/10 rounded-3xl bg-[#0A0D14] w-full max-w-md">
          <ImageIcon size={48} className="mx-auto text-gray-500 mb-4" />
          <h3 className="text-xl font-bold text-white mb-2 tracking-widest uppercase">Portfolio is Empty</h3>
          <p className="text-gray-400 text-sm mb-4">Upload media from the Admin Panel.</p>
          <p className="text-red-400 text-[10px] uppercase font-bold tracking-widest">Note: 'Resource list' must be enabled in Cloudinary Security settings!</p>
        </div>
      )}
    </div>
  );
}

function GamesTab({ onPlayWeb, onNavigate }) {
  return (
    <div className="flex flex-col items-center justify-center flex-1 w-full max-w-5xl mx-auto px-4 py-6">
      <div className="text-center max-w-xl mx-auto mb-12">
        <span className="font-mono text-xs text-[#60A5FA] uppercase font-bold">Creovate Games Studio</span>
        <h2 className="font-display text-4xl font-black uppercase tracking-tight text-white mt-1">
          Our In-House <span className="text-[#3B82F6]">Games</span>
        </h2>
        <p className="text-gray-400 font-mono text-xs uppercase mt-2">
          Official PC &amp; Android builds created and published by Creovate Studio.
        </p>
      </div>

      {/* FEATURED NEW RELEASE: GWALIOR ELECTRONICS */}
      <motion.div
        initial={{ opacity: 0, y: 15 }}
        animate={{ opacity: 1, y: 0 }}
        transition={{ duration: 0.4 }}
        className="w-full max-w-4xl mb-8 rounded-2xl border-2 border-[#1D4ED8] bg-[#0E121D] p-7 sm:p-8 shadow-2xl relative overflow-hidden"
      >
        <div className="flex flex-col md:flex-row items-start md:items-center justify-between gap-6">
          <div className="flex items-start gap-5">
            <div className="w-20 h-20 rounded-2xl bg-[#111624] border-2 border-[#1D4ED8]/60 flex items-center justify-center shrink-0 shadow-lg">
              <Gamepad2 size={36} className="text-[#60A5FA]" />
            </div>
            <div>
              <div className="flex flex-wrap items-center gap-2 mb-2">
                <span className="px-2.5 py-0.5 rounded bg-[#1D4ED8] text-white font-mono text-[10px] font-bold uppercase">New Release . v{GWALIOR_DOWNLOADS.version}</span>
                <span className="px-2.5 py-0.5 rounded bg-[#111624] text-[#60A5FA] border border-[#1E2536] font-mono text-[10px] font-bold uppercase">Windows PC &amp; Android</span>
              </div>
              <h3 className="font-display text-2xl sm:text-3xl font-black uppercase text-white tracking-wide">Gwalior Electronics</h3>
              <p className="text-gray-300 text-xs sm:text-sm mt-1 max-w-xl">
                By Creovate Studio - Experience Gwalior City traffic, real sounds, and authentic electronics shop gameplay on PC and Android.
              </p>
            </div>
          </div>
          <button
            onClick={() => onNavigate('gwalior')}
            className="px-5 py-3 rounded-xl bg-[#111624] hover:bg-[#181E2E] border border-[#1E2536] text-[#60A5FA] font-mono font-bold text-xs uppercase tracking-wider whitespace-nowrap transition-all"
          >
            Download Page ?
          </button>
        </div>

        {/* Direct PC & Android Download Buttons */}
        <div className="grid grid-cols-1 sm:grid-cols-2 gap-3 mt-6">
          <a
            href={GWALIOR_DOWNLOADS.androidUrl}
            download={GWALIOR_DOWNLOADS.androidFile}
            className="w-full bg-[#1D4ED8] hover:bg-[#2563EB] border border-[#3B82F6]/50 text-white py-3.5 px-4 rounded-xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-md group"
          >
            <Smartphone size={18} className="group-hover:animate-bounce" />
            <span>Android APK ({GWALIOR_DOWNLOADS.androidSize})</span>
          </a>
          <a
            href={GWALIOR_DOWNLOADS.windowsUrl}
            download={GWALIOR_DOWNLOADS.windowsFile}
            className="w-full bg-[#111624] hover:bg-[#181E2E] border border-[#1D4ED8]/60 text-white py-3.5 px-4 rounded-xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all group"
          >
            <Monitor size={18} className="text-[#60A5FA] group-hover:animate-bounce" />
            <span>Windows PC .EXE ({GWALIOR_DOWNLOADS.windowsSize})</span>
          </a>
        </div>

        {/* Android Save Data Note */}
        <div className="mt-4 rounded-xl border border-amber-500/40 bg-amber-500/10 px-4 py-3 flex items-start gap-3 text-left">
          <AlertTriangle size={18} className="text-amber-400 shrink-0 mt-0.5" />
          <p className="text-xs text-amber-200 leading-relaxed">
            <strong className="text-amber-300 uppercase font-mono">Android Update Note:</strong> Update karne par purana app <strong>uninstall na karein</strong> - seedha naya APK install (update) karein taaki aapka save data safe rahe.
          </p>
        </div>
      </motion.div>

      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 w-full max-w-4xl">
        {/* REDROLE GAME CARD */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5 }}
          className="solid-card rounded-2xl border border-[#1A2233] bg-[#0E121D] p-8 text-center flex flex-col items-center shadow-xl"
        >
          <div className="w-24 h-24 mb-6 rounded-2xl bg-[#111624] border-2 border-[#1E2536] p-2 overflow-hidden shadow-lg">
            <img src="/logo.jpg" alt="RedRole" className="w-full h-full object-cover rounded-xl"/>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded bg-[#1D4ED8] text-white font-mono text-[10px] font-bold uppercase">Party Game</span>
            <span className="px-2.5 py-0.5 rounded bg-[#111624] text-gray-300 border border-[#1E2536] font-mono text-[10px]">Offline Multi</span>
          </div>
          <h3 className="font-display text-2xl font-black uppercase text-white tracking-wide">RedRole</h3>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-8">The Ultimate Offline Party Hub</p>
          
          <div className="w-full flex flex-col gap-3 mt-auto">
            <a href="/CreovateGames.apk" download="CreovateGames.apk" className="w-full bg-[#1D4ED8] hover:bg-[#2563EB] border border-[#3B82F6]/50 text-white py-4 rounded-xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-md group">
              <Download size={18} className="group-hover:animate-bounce" /> Download Android APK
            </a>
            <button onClick={onPlayWeb} className="w-full bg-[#111624] hover:bg-[#181E2E] border border-[#1E2536] text-gray-300 py-3.5 rounded-xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all">
              <Smartphone size={18} className="text-[#60A5FA]" /> Play in Browser (iOS)
            </button>
          </div>
        </motion.div>

        {/* MINI MALL TYCOON GAME CARD */}
        <motion.div 
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ duration: 0.5, delay: 0.2 }}
          className="solid-card rounded-2xl border border-[#1A2233] bg-[#0E121D] p-8 text-center flex flex-col items-center shadow-xl"
        >
          <div className="w-24 h-24 mb-6 rounded-2xl bg-[#111624] border-2 border-[#1E2536] flex items-center justify-center text-4xl shadow-lg">
            <Gamepad2 size={40} className="text-[#60A5FA]"/>
          </div>
          <div className="flex items-center gap-2 mb-2">
            <span className="px-2.5 py-0.5 rounded bg-[#1D4ED8] text-white font-mono text-[10px] font-bold uppercase">Simulation</span>
            <span className="px-2.5 py-0.5 rounded bg-[#111624] text-gray-300 border border-[#1E2536] font-mono text-[10px]">277 MB APK</span>
          </div>
          <h3 className="font-display text-2xl font-black uppercase text-white tracking-wide">Mini Mall Tycoon</h3>
          <p className="text-gray-400 text-xs font-bold uppercase tracking-wider mb-8">Build &amp; Manage Your Empire</p>
          
          <div className="w-full flex flex-col gap-3 mt-auto">
            <a href="https://www.mediafire.com/file/nt7icoxcejutlkv/MiniMallTycoon_v1.1.apk/file" target="_blank" rel="noreferrer" className="w-full bg-[#1D4ED8] hover:bg-[#2563EB] border border-[#3B82F6]/50 text-white py-4 rounded-xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-md group">
              <Download size={18} className="group-hover:animate-bounce" /> Download APK (277 MB)
            </a>
          </div>
        </motion.div>
      </div>
    </div>
  );
}

function GwaliorElectronicsPage({ mode = 'both', onNavigate }) {
  const showPc = mode === 'pc' || mode === 'both';
  const showAndroid = mode === 'android' || mode === 'both';

  return (
    <div className="flex flex-col items-center flex-1 w-full max-w-4xl mx-auto px-4 py-6">
      <div className="w-full flex items-center justify-between mb-8">
        <button
          onClick={() => onNavigate('games')}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-[#111624] hover:bg-[#181E2E] border border-[#1E2536] text-gray-300 text-xs font-mono uppercase tracking-wider transition-all"
        >
          <ArrowLeft size={16} />
          <span>Back to Games</span>
        </button>

        <div className="flex items-center gap-1.5 bg-[#0C0F17] p-1 rounded-xl border border-[#1A2233] font-mono text-[11px]">
          <button
            onClick={() => onNavigate('gwalior')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${mode === 'both' ? 'bg-[#1D4ED8] text-white' : 'text-gray-400 hover:text-white'}`}
          >
            All Builds
          </button>
          <button
            onClick={() => onNavigate('gwalior-android')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${mode === 'android' ? 'bg-[#1D4ED8] text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Android
          </button>
          <button
            onClick={() => onNavigate('gwalior-pc')}
            className={`px-3 py-1.5 rounded-lg font-bold transition-all ${mode === 'pc' ? 'bg-[#1D4ED8] text-white' : 'text-gray-400 hover:text-white'}`}
          >
            Windows PC
          </button>
        </div>
      </div>

      {/* Header */}
      <div className="w-full rounded-3xl border border-[#1E2536] bg-[#0E121D] p-8 sm:p-10 text-center mb-8 shadow-2xl">
        <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-[#172554] text-[#93C5FD] text-[10px] font-mono font-bold uppercase mb-4">
          <span>Creovate Studio . Official Release v{GWALIOR_DOWNLOADS.version}</span>
        </div>
        <h2 className="font-display text-4xl sm:text-5xl font-black uppercase tracking-tight text-white mb-3">
          Gwalior <span className="text-[#3B82F6]">Electronics</span>
        </h2>
        <p className="text-gray-300 text-sm max-w-xl mx-auto leading-relaxed">
          Naye features, Gwalior City traffic, aur real sounds ke saath official build download karein. Direct official installer by Creovate Studio.
        </p>
      </div>

      {/* Important Android Save Data Note (shown prominently on Android & All view) */}
      {showAndroid && (
        <div className="w-full rounded-2xl border-2 border-amber-500/50 bg-amber-500/10 p-5 mb-8 flex items-start gap-4 text-left shadow-lg">
          <AlertTriangle size={24} className="text-amber-400 shrink-0 mt-0.5" />
          <div>
            <h4 className="font-display text-sm font-black uppercase text-amber-300 tracking-wider mb-1">
              Important Note for Android Users (Save Data Safe Rakhein)
            </h4>
            <p className="text-xs sm:text-sm text-amber-100 leading-relaxed">
              Game ko update karne par <strong>purana app uninstall na karein</strong>! Seedha naya APK file install (Update) karein taaki aapka purana save data aur progress bilkul safe rahe.
            </p>
          </div>
        </div>
      )}

      {/* Download Cards */}
      <div className={`grid grid-cols-1 ${mode === 'both' ? 'md:grid-cols-2' : 'max-w-xl mx-auto'} gap-6 w-full`}>
        {showAndroid && (
          <div className={`solid-card rounded-2xl border ${mode === 'android' ? 'border-2 border-[#1D4ED8]' : 'border-[#1A2233]'} bg-[#0E121D] p-7 flex flex-col justify-between shadow-xl`}>
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/40 flex items-center justify-center">
                  <Smartphone size={24} className="text-[#60A5FA]" />
                </div>
                <span className="px-2.5 py-1 rounded bg-[#111624] border border-[#1E2536] font-mono text-[10px] font-bold text-[#60A5FA]">
                  ANDROID APK . v{GWALIOR_DOWNLOADS.version}
                </span>
              </div>
              <h3 className="font-display text-2xl font-black uppercase text-white mb-2">Android Mobile</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-5">
                Official signed APK build for Android smartphones &amp; tablets. Install directly over existing app to keep save data.
              </p>
              <div className="space-y-2 mb-6 text-xs font-mono text-gray-300 bg-[#090C12] p-4 rounded-xl border border-[#1A2233]">
                <div className="flex justify-between"><span className="text-gray-500">File Name:</span><span className="text-white">{GWALIOR_DOWNLOADS.androidFile}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">File Size:</span><span className="text-[#60A5FA]">{GWALIOR_DOWNLOADS.androidSize}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Version:</span><span className="text-white">v{GWALIOR_DOWNLOADS.version}</span></div>
              </div>
            </div>
            <a
              href={GWALIOR_DOWNLOADS.androidUrl}
              download={GWALIOR_DOWNLOADS.androidFile}
              className="w-full bg-[#1D4ED8] hover:bg-[#2563EB] border border-[#3B82F6]/50 text-white py-4 rounded-xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-lg group"
            >
              <Download size={18} className="group-hover:animate-bounce" />
              <span>Download Android APK ({GWALIOR_DOWNLOADS.androidSize})</span>
            </a>
          </div>
        )}

        {showPc && (
          <div className={`solid-card rounded-2xl border ${mode === 'pc' ? 'border-2 border-[#1D4ED8]' : 'border-[#1A2233]'} bg-[#0E121D] p-7 flex flex-col justify-between shadow-xl`}>
            <div>
              <div className="flex items-center justify-between mb-5">
                <div className="w-12 h-12 rounded-xl bg-[#1D4ED8]/20 border border-[#3B82F6]/40 flex items-center justify-center">
                  <Monitor size={24} className="text-[#60A5FA]" />
                </div>
                <span className="px-2.5 py-1 rounded bg-[#111624] border border-[#1E2536] font-mono text-[10px] font-bold text-[#60A5FA]">
                  WINDOWS PC .EXE . v{GWALIOR_DOWNLOADS.version}
                </span>
              </div>
              <h3 className="font-display text-2xl font-black uppercase text-white mb-2">Windows PC Edition</h3>
              <p className="text-xs text-gray-400 leading-relaxed mb-5">
                Standalone Windows 64-bit executable. Download and double-click to launch Gwalior Electronics directly on PC.
              </p>
              <div className="space-y-2 mb-6 text-xs font-mono text-gray-300 bg-[#090C12] p-4 rounded-xl border border-[#1A2233]">
                <div className="flex justify-between"><span className="text-gray-500">File Name:</span><span className="text-white">{GWALIOR_DOWNLOADS.windowsFile}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">File Size:</span><span className="text-[#60A5FA]">{GWALIOR_DOWNLOADS.windowsSize}</span></div>
                <div className="flex justify-between"><span className="text-gray-500">Platform:</span><span className="text-white">Windows 10 / 11</span></div>
              </div>
            </div>
            <a
              href={GWALIOR_DOWNLOADS.windowsUrl}
              download={GWALIOR_DOWNLOADS.windowsFile}
              className="w-full bg-[#1D4ED8] hover:bg-[#2563EB] border border-[#3B82F6]/50 text-white py-4 rounded-xl font-bold tracking-wider text-xs uppercase flex items-center justify-center gap-2 transition-all shadow-lg group"
            >
              <Download size={18} className="group-hover:animate-bounce" />
              <span>Download Windows .EXE ({GWALIOR_DOWNLOADS.windowsSize})</span>
            </a>
          </div>
        )}
      </div>

      {/* Auto-update JSON endpoint badge for transparency/debug */}
      <div className="w-full mt-8 p-4 rounded-xl border border-[#1A2233] bg-[#090C12] flex flex-col sm:flex-row items-center justify-between gap-3 text-xs font-mono text-gray-400">
        <div className="flex items-center gap-2">
          <ShieldCheck size={16} className="text-[#60A5FA]" />
          <span>Auto-Update Feed Active: <strong className="text-white">v{GWALIOR_DOWNLOADS.version}</strong></span>
        </div>
        <a
          href="/gwalior-electronics-version.json"
          target="_blank"
          rel="noreferrer"
          className="text-[#60A5FA] hover:underline"
        >
          /gwalior-electronics-version.json ?
        </a>
      </div>
    </div>
  );
}

function AdminTab({ services, contacts, onDataChange }) {
  const [isLoggedIn, setIsLoggedIn] = useState(false);
  const [orders, setOrders] = useState([]);
  const [loadingOrders, setLoadingOrders] = useState(false);
  const [portfolioImages, setPortfolioImages] = useState([]);
  const [deletingImage, setDeletingImage] = useState(null);
  const [uploadingPortfolio, setUploadingPortfolio] = useState(false);
  const [portfolioTitle, setPortfolioTitle] = useState("");
  const [portfolioUrl, setPortfolioUrl] = useState("");
  const [portfolioCat, setPortfolioCat] = useState(PORTFOLIO_CATEGORIES[0].name);
  const [portfolioSubcat, setPortfolioSubcat] = useState(PORTFOLIO_CATEGORIES[0].subcategories[0]?.name || "");
  const [portfolioNiche, setPortfolioNiche] = useState(PORTFOLIO_CATEGORIES[0].subcategories[0]?.niches[0] || "");


  // Modals state
  const [serviceModal, setServiceModal] = useState({ isOpen: false, mode: 'ADD', data: { id: null, title: '', description: '', icon: '', image_url: '' } });
    const [uploadingServiceBg, setUploadingServiceBg] = useState(false);
    const [contactModal, setContactModal] = useState({ isOpen: false, mode: 'ADD', data: { id: null, platform: '', handle: '', url: '' } });
  const [uploadingServiceImg, setUploadingServiceImg] = useState(false);
  
    const [isSavingContact, setIsSavingContact] = useState(false);

  const submitContact = async (e) => {
    e.preventDefault();
    setIsSavingContact(true);
    const payload = contactModal.data;
    const action = contactModal.mode === 'ADD' ? 'ADD_CONTACT' : 'EDIT_CONTACT';
    try {
      const res = await fetch('/api/manage-pricing', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload })
      });
      if (!res.ok) throw new Error("Server error");
      onDataChange();
      setContactModal({ isOpen: false, mode: 'ADD', data: { id: null, platform: '', handle: '', url: '' } });
    } catch(err) { alert("Error saving contact."); }
    setIsSavingContact(false);
  };

  const handleDeleteContact = async (id) => {
    if(!confirm("Delete this contact method?")) return;
    try {
      await fetch('/api/manage-pricing', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'DELETE_CONTACT', payload: { id } })
      });
      onDataChange();
    } catch(err) {}
  };

  const handleLogin = (e) => {
      e.preventDefault();
      if (e.target.email.value === "admin@creovate.in" && e.target.password.value === "Creovate@123") {
        setIsLoggedIn(true);
        localStorage.setItem('creovate_admin_logged_in', 'true');
        fetchOrders();
        fetchPortfolio();
      } else { alert("Invalid Email or Password!"); }
    };

    useEffect(() => {
      if (localStorage.getItem('creovate_admin_logged_in') === 'true') {
        setIsLoggedIn(true);
        fetchOrders();
        fetchPortfolio();
      }
    }, []);

  const fetchOrders = async () => {
    setLoadingOrders(true);
    try {
      const res = await fetch('/api/get-orders');
      if (res.ok) {
        const data = await res.json();
        setOrders(data.orders || []);
      }
    } catch (err) {}
    setLoadingOrders(false);
  };

  const handleDeleteOrder = async (id) => {
    if(!confirm("Mark this order as DONE and delete it?")) return;
    try {
      await fetch('/api/delete-order', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ id })
      });
      fetchOrders();
    } catch(err) {
      alert("Error deleting order");
    }
  };

  // --- Portfolio Managers ---
  const fetchPortfolio = () => {
    Promise.all([
      fetch(`https://res.cloudinary.com/kcfjib2f/image/list/creovate_portfolio.json?v=${Date.now()}`).then(r => r.ok ? r.json() : {}),
      fetch(`https://res.cloudinary.com/kcfjib2f/video/list/creovate_portfolio.json?v=${Date.now()}`).then(r => r.ok ? r.json() : {})
    ])
    .then(([imgData, vidData]) => {
      const imgs = (imgData.resources || []).map(r => ({...r, resource_type: 'image'}));
      const vids = (vidData.resources || []).map(r => ({...r, resource_type: 'video'}));
      setPortfolioImages([...imgs, ...vids].sort((a,b) => b.version - a.version));
    })
    .catch(err => console.error(err));
  };

  const handleDeletePortfolioImage = async (public_id, resource_type) => {
    if (!confirm("Delete this portfolio media?")) return;
    setDeletingImage(public_id);
    try {
      const res = await fetch('/api/delete-portfolio', {
        method: 'POST',
        headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ public_id, resource_type })
      });
      if (res.ok) fetchPortfolio();
      else alert("Failed to delete.");
    } catch(err) { alert("Error deleting"); }
    setDeletingImage(null);
  };

  const handlePortfolioUpload = async (e, isLinkOnly = false) => {
    let file;
    if (!isLinkOnly) {
      file = e?.target?.files[0];
      if (!file) return;
    } else {
      if (!portfolioUrl) { alert("Please enter a URL first!"); return; }
      file = "data:image/png;base64,iVBORw0KGgoAAAANSUhEUgAAAAEAAAABCAQAAAC1HAwCAAAAC0lEQVR42mNkYAAAAAYAAjCB0C8AAAAASUVORK5CYII=";
    }
    setUploadingPortfolio(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "ml_default");
    formData.append("tags", "creovate_portfolio");
    const safeTitle = portfolioTitle.trim() ? "__TITLE__" + portfolioTitle.trim().replace(/[^a-zA-Z0-9 ]/g, "").replace(/ /g, "_") : "";
    const catStr = portfolioCat ? "__CAT__" + portfolioCat.replace(/[^a-zA-Z0-9 ]/g, "").replace(/ /g, "_") : "";
    const subcatStr = portfolioSubcat ? "__SUBCAT__" + portfolioSubcat.replace(/[^a-zA-Z0-9 ]/g, "").replace(/ /g, "_") : "";
    const nicheStr = portfolioNiche ? "__NICHE__" + portfolioNiche.replace(/[^a-zA-Z0-9 ]/g, "").replace(/ /g, "_") : "";
    const urlStr = portfolioUrl.trim() ? "__URL__" + encodeURIComponent(portfolioUrl.trim()).replace(/%/g, "PCT") : "";
    const linkOnlyStr = isLinkOnly ? "__LINKONLY__" : "";
    formData.append("public_id", "portfolio_" + Date.now() + safeTitle + catStr + subcatStr + nicheStr + urlStr + linkOnlyStr);
    try {
      const res = await fetch("https://api.cloudinary.com/v1_1/kcfjib2f//upload", { method: "POST", body: formData });
        const data = await res.json();
        if (data.secure_url) {
          alert("Uploaded Successfully!");
          fetchPortfolio();
        } else {
          alert("Cloudinary Error: " + (data.error?.message || "Unknown error"));
        }
      } catch (err) { alert("Error uploading to Cloudinary: " + err.message); }
    setUploadingPortfolio(false);
    setPortfolioTitle("");
      e.target.value = "";
    };

  // --- Service Modal Handlers ---
  const handleServiceImageUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingServiceImg(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "ml_default");
    formData.append("tags", "creovate_services");
    formData.append("public_id", "service_icon_" + Date.now());
    try {
      const res = await fetch("https://api.cloudinary.com/v1_1/kcfjib2f/image/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.secure_url) {
        setServiceModal(prev => ({ ...prev, data: { ...prev.data, icon: data.secure_url } }));
      }
    } catch (err) { alert("Error uploading icon"); }
    setUploadingServiceImg(false);
  };

  const handleServiceBgUpload = async (e) => {
    const file = e.target.files[0];
    if (!file) return;
    setUploadingServiceBg(true);
    const formData = new FormData();
    formData.append("file", file);
    formData.append("upload_preset", "ml_default");
    formData.append("tags", "creovate_services_bg");
    formData.append("public_id", "service_bg_" + Date.now());
    try {
      const res = await fetch("https://api.cloudinary.com/v1_1/kcfjib2f/image/upload", { method: "POST", body: formData });
      const data = await res.json();
      if (data.secure_url) {
        setServiceModal(prev => ({ ...prev, data: { ...prev.data, image_url: data.secure_url } }));
      }
    } catch (err) { alert("Error uploading background"); }
    setUploadingServiceBg(false);
  };

  const submitService = async (e) => {
    e.preventDefault();
    const { id, title, description, icon } = serviceModal.data;
    const payload = { id, title, description, icon: icon || 'Star', image_url: serviceModal.data.image_url || '', color: 'text-white', bg: 'bg-white/10', border_color: 'border-white' };
    const action = serviceModal.mode === 'ADD' ? 'ADD_SERVICE' : 'EDIT_SERVICE';
    try {
      await fetch('/api/manage-pricing', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action, payload })
      });
      onDataChange();
      setServiceModal({ isOpen: false, mode: 'ADD', data: { id: null, title: '', description: '', icon: '' } });
    } catch(err) { alert("Error saving service"); }
  };

  const handleDeleteService = async (id) => {
    if(!confirm("Delete this service and ALL its plans?")) return;
    try {
      await fetch('/api/manage-pricing', {
        method: 'POST', headers: { 'Content-Type': 'application/json' },
        body: JSON.stringify({ action: 'DELETE_SERVICE', payload: { id } })
      });
      onDataChange();
    } catch(err) {}
  };

  if (!isLoggedIn) {
    return (
      <div className="flex flex-col items-center justify-center flex-1">
        <div className="w-full max-w-md p-8 rounded-3xl border border-white/10 bg-[#0A0D14] shadow-2xl relative">
          <h2 className="text-2xl font-black uppercase tracking-widest text-white mb-2 text-center">Admin Portal</h2>
          <form className="space-y-6 mt-6" onSubmit={handleLogin}>
            <input type="email" name="email" required placeholder="Email" className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white" />
            <input type="password" name="password" required placeholder="Password" className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white" />
            <button type="submit" className="w-full bg-gradient-to-r from-[#8A2BE2] to-[#00E5FF] text-white font-black tracking-widest uppercase py-4 rounded-xl">Login</button>
          </form>
        </div>
      </div>
    );
  }

  return (
    <div className="flex flex-col flex-1 w-full max-w-5xl mx-auto space-y-12">
      <div className="flex justify-between items-center">
        <h2 className="text-3xl font-black uppercase tracking-widest">Admin Dashboard</h2>
      </div>

      {/* Orders */}
      <div className="bg-[#0A0D14] border border-white/10 p-8 rounded-3xl">
        <h3 className="text-xl font-black uppercase tracking-widest mb-4">Customer Orders</h3>
        <div className="space-y-4">
          {orders.map(o => (
             <div key={o.id} className="border border-white/5 bg-black/50 p-4 rounded-xl flex flex-col sm:flex-row justify-between items-start sm:items-center gap-4">
               <div><p className="font-bold text-[#00E5FF]">{o.name}</p><p className="text-xs text-gray-400">{o.email}</p></div>
               <div className="sm:text-right flex-1"><p className="font-bold text-[#8A2BE2]">{o.plan_title}</p><p className="text-xs text-gray-400">Service Request</p></div>
               <button onClick={() => handleDeleteOrder(o.id)} className="bg-green-500/20 text-green-400 border border-green-500/30 px-4 py-2 rounded-lg text-xs font-bold uppercase tracking-widest hover:bg-green-500 hover:text-black transition-colors whitespace-nowrap">
                 Mark as Done
               </button>
             </div>
          ))}
        </div>
      </div>

      {/* Dynamic Services & Pricing Manager */}
      <div className="bg-[#0A0D14] border border-white/10 p-8 rounded-3xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black uppercase tracking-widest">Manage Services & Pricing</h3>
          <button 
            onClick={() => setServiceModal({ isOpen: true, mode: 'ADD', data: { id: null, title: '', description: '', icon: '' } })} 
            className="flex items-center gap-2 text-xs bg-[#00E5FF] text-black font-bold px-4 py-2 rounded-lg hover:bg-[#00E5FF]/80"
          >
            <Plus size={16}/> Add Service
          </button>
        </div>
        
        <div className="space-y-8">
          {services.map(s => (
            <div key={s.id} className="border border-white/10 p-6 rounded-2xl bg-black/30">
              <div className="flex justify-between items-center mb-4 pb-4 border-b border-white/10">
                <div className="flex items-center gap-4">
                  {s.icon && s.icon.startsWith('http') ? (
                    <img src={s.icon} className="w-12 h-12 object-cover rounded-md border border-white/10" />
                  ) : (
                    <div className="w-12 h-12 bg-white/10 rounded-md flex items-center justify-center"><Star size={20}/></div>
                  )}
                  <h4 className="text-lg font-bold text-[#00E5FF] uppercase tracking-widest">{s.title}</h4>
                </div>
                <div className="flex gap-2">
                  
                  <button onClick={() => setServiceModal({ isOpen: true, mode: 'EDIT', data: { id: s.id, title: s.title, description: s.description, icon: s.icon, image_url: s.image_url } })} className="text-xs font-bold bg-blue-500/20 text-blue-400 px-3 py-1 rounded-md">Edit</button>
                  <button onClick={() => handleDeleteService(s.id)} className="text-xs font-bold bg-red-500/20 text-red-400 px-3 py-1 rounded-md">Delete</button>
                </div>
              </div>

            </div>
          ))}
        </div>
      </div>

      {/* Manage Contacts */}
      <div className="bg-[#0A0D14] border border-white/10 p-8 rounded-3xl">
        <div className="flex justify-between items-center mb-6">
          <h3 className="text-xl font-black uppercase tracking-widest">Manage Contacts</h3>
          <button 
            onClick={() => setContactModal({ isOpen: true, mode: 'ADD', data: { id: null, platform: '', handle: '', url: '', is_clickable: true } })} 
            className="flex items-center gap-2 text-xs bg-[#00E5FF] text-black font-bold px-4 py-2 rounded-lg hover:bg-[#00E5FF]/80"
          >
            <Plus size={16}/> Add Contact
          </button>
        </div>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
          {contacts && contacts.map(c => (
             <div key={c.id} className="border border-white/5 bg-black/30 p-4 rounded-xl flex justify-between items-center group">
               <div>
                 <p className="font-bold text-[#00E5FF]">{c.platform}</p>
                 <p className="text-xs text-gray-400">{c.handle}</p>
               </div>
               <div className="flex gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                 <button onClick={() => setContactModal({ isOpen: true, mode: 'EDIT', data: { id: c.id, platform: c.platform, handle: c.handle, url: c.url, is_clickable: c.is_clickable } })} className="text-blue-400 text-xs font-bold bg-blue-500/20 px-3 py-1 rounded">EDIT</button>
                 <button onClick={() => handleDeleteContact(c.id)} className="text-red-400 bg-red-500/20 px-3 py-1 rounded">DELETE</button>
               </div>
             </div>
          ))}
        </div>
      </div>

      {/* Portfolio Uploader / Manager */}
      <div className="bg-[#0A0D14] border border-white/10 p-8 rounded-3xl">
        <h3 className="text-xl font-black uppercase tracking-widest mb-6">Manage Portfolio</h3>
        <div className="flex flex-col gap-4 mb-8">
            <div className="flex flex-col md:flex-row gap-4">
              <select value={portfolioCat} onChange={(e) => {
                setPortfolioCat(e.target.value);
                const catObj = PORTFOLIO_CATEGORIES.find(c => c.name === e.target.value);
                if (catObj && catObj.subcategories.length > 0) {
                  setPortfolioSubcat(catObj.subcategories[0].name);
                  setPortfolioNiche(catObj.subcategories[0].niches[0] || "");
                } else {
                  setPortfolioSubcat("");
                  setPortfolioNiche("");
                }
              }} className="flex-1 bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white font-bold">
                {PORTFOLIO_CATEGORIES.map(c => <option key={c.name} value={c.name}>{c.name}</option>)}
              </select>

              {PORTFOLIO_CATEGORIES.find(c => c.name === portfolioCat)?.subcategories.length > 0 && (
                <select value={portfolioSubcat} onChange={(e) => {
                  setPortfolioSubcat(e.target.value);
                  const catObj = PORTFOLIO_CATEGORIES.find(c => c.name === portfolioCat);
                  const subObj = catObj.subcategories.find(s => s.name === e.target.value);
                  setPortfolioNiche(subObj?.niches[0] || "");
                }} className="flex-1 bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white font-bold">
                  {PORTFOLIO_CATEGORIES.find(c => c.name === portfolioCat).subcategories.map(s => <option key={s.name} value={s.name}>{s.name}</option>)}
                </select>
              )}
              
              {PORTFOLIO_CATEGORIES.find(c => c.name === portfolioCat)?.subcategories.find(s => s.name === portfolioSubcat)?.niches.length > 0 && (
                <select value={portfolioNiche} onChange={e => setPortfolioNiche(e.target.value)} className="flex-1 bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white font-bold">
                  {PORTFOLIO_CATEGORIES.find(c => c.name === portfolioCat).subcategories.find(s => s.name === portfolioSubcat).niches.map(n => <option key={n} value={n}>{n}</option>)}
                </select>
              )}
            </div>
            
            <div className="flex flex-col md:flex-row gap-4">
              <div className="flex flex-col gap-4 w-full">
              <div className="flex flex-col md:flex-row gap-4 w-full">
                <input 
                  type="text" 
                  placeholder="Enter Title (Optional)" 
                  value={portfolioTitle}
                  onChange={e => setPortfolioTitle(e.target.value)}
                  className="flex-1 bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white font-bold"
                />
                <input 
                  type="text" 
                  placeholder="Website URL / Link (Optional)" 
                  value={portfolioUrl}
                  onChange={e => setPortfolioUrl(e.target.value)}
                  className="flex-1 bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white font-bold"
                />
              </div>
              <div className="flex flex-col md:flex-row gap-4 w-full justify-end">
                <button 
                  onClick={() => handlePortfolioUpload(null, true)}
                  disabled={uploadingPortfolio}
                  className="bg-white/10 text-white font-black px-6 py-3 rounded-xl hover:bg-white/20 transition-colors whitespace-nowrap"
                >
                  {uploadingPortfolio ? "SAVING..." : "SAVE LINK ONLY"}
                </button>
                <label className="bg-gradient-to-r from-[#8A2BE2] to-[#00E5FF] text-white font-black px-6 py-3 rounded-xl cursor-pointer flex items-center justify-center gap-2 hover:opacity-80 transition-opacity whitespace-nowrap">
                  {uploadingPortfolio ? <Loader2 className="animate-spin" size={20} /> : <Upload size={20} />}
                  {uploadingPortfolio ? "UPLOADING..." : "UPLOAD MEDIA"}
                  <input type="file" className="hidden" accept="image/*,video/*" onChange={e => handlePortfolioUpload(e, false)} disabled={uploadingPortfolio} />
                </label>
              </div>
            </div>
            </div>
          </div>

        <div className="grid grid-cols-2 md:grid-cols-4 gap-4">
          {portfolioImages.map(media => (
            <div key={media.public_id} className="relative aspect-video rounded-xl overflow-hidden group">
              {media.resource_type === 'video' ? (
                <video controls preload="metadata" src={`https://res.cloudinary.com/kcfjib2f/video/upload/q_auto:eco,f_auto,w_600,c_limit,vc_auto/v${media.version}/${media.public_id}.${media.format}`} className="w-full h-full object-cover" />
              ) : (
                <img src={`https://res.cloudinary.com/kcfjib2f/image/upload/q_auto,f_auto,w_800,c_limit/v${media.version}/${media.public_id}.${media.format}`} loading="lazy" className="w-full h-full object-cover" />
                )}
                {media.public_id.includes("__TITLE__") && (
                  <div className="absolute bottom-0 left-0 right-0 bg-black/70 p-1 text-center pointer-events-none">
                    <p className="text-white font-bold text-[10px] uppercase truncate">{media.public_id.split("__TITLE__")[1].replace(/_/g, " ")}</p>
                  </div>
                )}
              <button 
                onClick={() => handleDeletePortfolioImage(media.public_id, media.resource_type)}
                disabled={deletingImage === media.public_id}
                className="absolute inset-0 bg-red-600/80 flex items-center justify-center opacity-0 group-hover:opacity-100 transition-opacity"
              >
                {deletingImage === media.public_id ? <Loader2 className="animate-spin" /> : <Trash2 size={24} />}
              </button>
            </div>
          ))}
        </div>
      </div>

      {/* --- Service Modal --- */}
      {serviceModal.isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#0A0D14] border border-white/10 p-8 rounded-3xl w-full max-w-md shadow-2xl relative">
            <button onClick={() => setServiceModal({isOpen: false})} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X size={20}/></button>
            <h3 className="text-xl font-black uppercase tracking-widest mb-6">{serviceModal.mode === 'ADD' ? 'Add New Service' : 'Edit Service'}</h3>
            
            <form onSubmit={submitService} className="space-y-4">
              <div className="flex gap-4 mb-4 justify-center">
                <div className="flex flex-col items-center">
                  {serviceModal.data.icon && serviceModal.data.icon.startsWith('http') ? (
                    <img src={serviceModal.data.icon} className="w-20 h-20 object-cover rounded-xl border border-white/20 mb-2" />
                  ) : (
                    <div className="w-20 h-20 bg-white/5 border border-white/20 rounded-xl flex items-center justify-center mb-2">
                      <ImageIcon size={24} className="text-gray-500"/>
                    </div>
                  )}
                  <label className="text-[10px] font-bold text-[#00E5FF] cursor-pointer bg-[#00E5FF]/10 px-3 py-1.5 rounded-lg whitespace-nowrap">
                    {uploadingServiceImg ? 'Uploading...' : 'Upload Icon'}
                    <input type="file" className="hidden" accept="image/*" onChange={handleServiceImageUpload} disabled={uploadingServiceImg || uploadingServiceBg} />
                  </label>
                </div>
                
                <div className="flex flex-col items-center">
                  {serviceModal.data.image_url ? (
                    <img src={serviceModal.data.image_url} className="w-32 h-20 object-cover rounded-xl border border-white/20 mb-2" />
                  ) : (
                    <div className="w-32 h-20 bg-white/5 border border-white/20 rounded-xl flex items-center justify-center mb-2">
                      <ImageIcon size={24} className="text-gray-500"/>
                    </div>
                  )}
                  <label className="text-[10px] font-bold text-[#8A2BE2] cursor-pointer bg-[#8A2BE2]/10 px-3 py-1.5 rounded-lg whitespace-nowrap">
                    {uploadingServiceBg ? 'Uploading...' : 'Upload Background'}
                    <input type="file" className="hidden" accept="image/*" onChange={handleServiceBgUpload} disabled={uploadingServiceImg || uploadingServiceBg} />
                  </label>
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Service Title</label>
                <input required type="text" value={serviceModal.data.title} onChange={e=>setServiceModal(p=>({...p, data:{...p.data, title: e.target.value}}))} className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">Description</label>
                <textarea required rows="3" value={serviceModal.data.description} onChange={e=>setServiceModal(p=>({...p, data:{...p.data, description: e.target.value}}))} className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white resize-none"></textarea>
              </div>
              <button type="submit" disabled={uploadingServiceImg || uploadingServiceBg} className="w-full bg-[#8A2BE2] text-white font-black uppercase tracking-widest py-3 rounded-xl mt-4">Save Service</button>
            </form>
          </div>
        </div>
      )}

      {contactModal.isOpen && (
        <div className="fixed inset-0 z-[100] bg-black/80 flex items-center justify-center p-4 backdrop-blur-sm">
          <div className="bg-[#0A0D14] border border-white/10 p-8 rounded-3xl w-full max-w-md shadow-2xl relative">
            <button onClick={() => setContactModal({isOpen: false})} className="absolute top-4 right-4 text-gray-500 hover:text-white"><X size={20}/></button>
            <h3 className="text-xl font-black uppercase tracking-widest mb-6">{contactModal.mode === 'ADD' ? 'Add Contact' : 'Edit Contact'}</h3>
            
            <form onSubmit={submitContact} className="space-y-4">
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">1. URL / Email / Phone Number (Link)</label>
                <input required type="text" value={contactModal.data.url} onChange={e=>setContactModal(p=>({...p, data:{...p.data, url: e.target.value}}))} placeholder="e.g. https://wa.me/91987654321" className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">2. Heading (e.g. Instagram, WhatsApp)</label>
                <input required type="text" value={contactModal.data.platform} onChange={e=>setContactModal(p=>({...p, data:{...p.data, platform: e.target.value}}))} placeholder="e.g. WhatsApp" className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white" />
              </div>
              <div>
                <label className="block text-[10px] font-black uppercase tracking-widest text-gray-400 mb-1">3. Display Text (Optional Handle)</label>
                <input required type="text" value={contactModal.data.handle} onChange={e=>setContactModal(p=>({...p, data:{...p.data, handle: e.target.value}}))} placeholder="e.g. +91 98765 43210" className="w-full bg-[#05070A] border border-white/10 rounded-xl py-3 px-4 text-white" />
              </div>

              <div className="flex items-center gap-2 mt-2">
                <input type="checkbox" id="clickable" checked={contactModal.data.is_clickable !== false} onChange={e=>setContactModal(p=>({...p, data:{...p.data, is_clickable: e.target.checked}}))} className="w-4 h-4 rounded border-white/10" />
                <label htmlFor="clickable" className="text-xs font-bold text-[#00E5FF] uppercase tracking-widest">Make this clickable?</label>
              </div>

              <button type="submit" disabled={isSavingContact} className="w-full bg-[#00E5FF] text-black font-black uppercase tracking-widest py-3 rounded-xl mt-6">
                {isSavingContact ? "Saving..." : "Save Contact"}
              </button>
            </form>
          </div>
        </div>
      )}

    </div>
  );
}

function ContactTab({ contacts }) {
  const getIcon = (platform) => {
    const p = platform.toLowerCase();
    if (p.includes('insta')) return <MessageCircle size={24} className="text-purple-500" />;
    if (p.includes('mail') || p.includes('email')) return <Mail size={24} className="text-red-400" />;
    if (p.includes('whatsapp') || p.includes('phone') || p.includes('call')) return <Smartphone size={24} className="text-green-400" />;
    return <MessageCircle size={24} className="text-[#3B82F6]" />;
  };

  const formatLink = (url) => {
    if (!url) return "#";
    const u = url.trim();
    if (u.startsWith('http://') || u.startsWith('https://') || u.startsWith('mailto:') || u.startsWith('tel:')) return u;
    
    // Check if it's an email
    if (u.includes('@') && !u.includes('/')) return `mailto:${u}`;
    
    // Check if it's a phone number (mostly digits, spaces, plus, hyphens)
    if (/^[\d\s\+\-]+$/.test(u)) return `tel:${u.replace(/\s+/g, '')}`;
    
    // Default to https
    return `https://${u}`;
  };

  return (
    <div className="flex flex-col items-center justify-center flex-1 w-full">
      <div className="w-full max-w-4xl grid grid-cols-1 md:grid-cols-2 gap-12">
        <div>
          <h2 className="text-4xl font-black uppercase tracking-widest mb-6 font-display">Let's build<br/><span className="text-[#3B82F6]">Something Great.</span></h2>
          <div className="space-y-4">
            {contacts && contacts.map(c => {
              const content = (
                <>
                  {getIcon(c.platform)} 
                  <div>
                    <p className="text-[10px] font-bold text-gray-400 uppercase tracking-widest">Connect on {c.platform}</p>
                    <p className="text-lg font-black text-white">{c.handle}</p>
                  </div>
                </>
              );
              
              if (c.is_clickable === false) {
                return (
                  <div key={c.id} className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 opacity-80">
                    {content}
                  </div>
                );
              }
              
              const formattedUrl = formatLink(c.url);
              const isExternal = formattedUrl.startsWith('http');
              
              return (
                <a key={c.id} href={formattedUrl} target={isExternal ? "_blank" : "_self"} rel="noreferrer" className="flex items-center gap-4 p-4 rounded-2xl bg-white/5 border border-white/10 hover:bg-white/10 transition-colors">
                  {content}
                </a>
              );
            })}
            {(!contacts || contacts.length === 0) && (
              <p className="text-gray-500 text-sm italic">Contact info will appear here.</p>
            )}
          </div>
        </div>
      </div>
    </div>
  );
}


