import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { 
  BookOpen, Database, RefreshCw, Scissors, ShieldAlert, TrendingUp, 
  Target, ShieldCheck, Zap, Menu, X, Clock, User, 
  HelpCircle, ChevronRight, GraduationCap, CheckCircle, FolderGit
} from 'lucide-react';
import { continuousStudySections } from './data';
import ReportViewer from './components/ReportViewer';
import MemorySimulator from './components/MemorySimulator';
import ImplementationChecklist from './components/ImplementationChecklist';
import MonorepoGenerator from './components/MonorepoGenerator';

export default function App() {
  const [activeTab, setActiveTab] = useState<string>('summary');
  const [mobileMenuOpen, setMobileMenuOpen] = useState(false);
  const [currentTime, setCurrentTime] = useState<string>('');

  useEffect(() => {
    // Setting formatted date-time string on load
    const updateTime = () => {
      const now = new Date();
      setCurrentTime(now.toLocaleString('en-US', { 
        timeZone: 'America/Los_Angeles',
        weekday: 'short',
        month: 'short',
        day: 'numeric',
        hour: '2-digit',
        minute: '2-digit',
        second: '2-digit',
        hour12: true
      }));
    };
    updateTime();
    const interval = setInterval(updateTime, 1000);
    return () => clearInterval(interval);
  }, []);

  const handleNavigateToSection = (sectionId: string) => {
    setActiveTab(sectionId);
    setMobileMenuOpen(false);
    // Smooth scroll to top of component view
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const activeSection = continuousStudySections.find(s => s.id === activeTab);

  // Helper dictionary matching menu items to icons
  const getIcon = (id: string, size = 16) => {
    switch (id) {
      case 'summary': return <Target size={size} />;
      case 'monorepo': return <FolderGit size={size} />;
      case 'memory': return <Database size={size} />;
      case 'failures': return <RefreshCw size={size} />;
      case 'pruning': return <Scissors size={size} />;
      case 'retrospection': return <ShieldAlert size={size} />;
      case 'evaluation': return <TrendingUp size={size} />;
      case 'directory': return <BookOpen size={size} />;
      case 'risks': return <ShieldCheck size={size} />;
      default: return <BookOpen size={size} />;
    }
  };

  return (
    <div id="app-root" className="min-h-screen bg-[#FBFBFC] text-[#1E2022] font-sans antialiased flex flex-col">
      {/* Interactive Global Header Banner */}
      <header id="global-header" className="sticky top-0 z-50 bg-white border-b border-gray-100 flex items-center justify-between px-4 lg:px-8 py-3.5 backdrop-blur-md bg-white/95">
        <div className="flex items-center gap-3">
          <div className="bg-indigo-600 text-white p-2 rounded-xl flex items-center justify-center shadow-md shadow-indigo-150">
            <GraduationCap className="h-5 w-5" />
          </div>
          <div>
            <h1 className="text-sm font-bold text-gray-900 tracking-tight lg:text-base leading-tight">
              Agent Self-Improvement Hub
            </h1>
            <p className="text-[10px] text-gray-400 font-semibold uppercase tracking-wider hidden sm:block">
              State-of-the-Art Research Dashboard & Simulator (2024–2026)
            </p>
          </div>
        </div>

        {/* Header Metadata */}
        <div className="flex items-center gap-4 text-xs font-medium text-gray-500">
          <div className="hidden md:flex items-center gap-1.5 bg-gray-50 border border-gray-100 px-3 py-1.5 rounded-lg text-[11px]">
            <Clock className="h-3.5 w-3.5 text-indigo-500" />
            <span className="font-mono text-gray-600 leading-none">{currentTime || 'Loading Live Clock...'}</span>
          </div>

          <div className="flex items-center gap-2 bg-indigo-50/60 border border-indigo-100/40 text-indigo-950 px-3 py-1.5 rounded-lg text-[11px]">
            <User className="h-3.5 w-3.5 text-indigo-600" />
            <span className="font-semibold hidden lg:inline">Researcher:</span>
            <span className="font-mono text-[10px] sm:text-xs text-indigo-850 font-medium">Bfreshwater@vibe-tech.org</span>
          </div>

          {/* Mobile menu toggle */}
          <button 
            onClick={() => setMobileMenuOpen(!mobileMenuOpen)}
            className="p-1.5 rounded-lg border border-gray-200 text-gray-600 hover:bg-gray-50 hover:text-gray-900 lg:hidden"
            aria-label="Toggle navigation parameters"
          >
            {mobileMenuOpen ? <X className="h-5 w-5" /> : <Menu className="h-5 w-5" />}
          </button>
        </div>
      </header>

      {/* Main Structural Body */}
      <div className="flex-1 max-w-[1500px] w-full mx-auto flex flex-col lg:flex-row relative">
        
        {/* Navigation Sidebar Drawer */}
        <aside 
          id="side-nav-rail" 
          className={`shrink-0 lg:w-72 bg-white lg:bg-transparent border-r lg:border-r-0 border-gray-150 lg:border-none p-4 lg:p-6 flex flex-col gap-5 lg:sticky lg:top-[70px] lg:h-[calc(100vh-70px)] overflow-y-auto select-none transition-all z-40 fixed inset-y-[64px] left-0 right-1/4 lg:static lg:block ${
            mobileMenuOpen ? 'translate-x-0' : '-translate-x-full lg:translate-x-0'
          }`}
        >
          {/* Main sections block */}
          <div>
            <h3 className="text-[10px] font-extrabold text-gray-400 tracking-wider uppercase mb-2.5 px-3">
              Research Chapters
            </h3>
            <nav className="flex flex-col gap-1">
              {continuousStudySections.map((sec) => {
                const isActive = activeTab === sec.id;
                return (
                  <button
                    key={sec.id}
                    onClick={() => handleNavigateToSection(sec.id)}
                    className={`w-full text-left px-3.5 py-2 rounded-lg text-xs font-semibold leading-relaxed transition-all flex items-center justify-between group ${
                      isActive 
                        ? 'bg-indigo-600 text-white shadow-sm shadow-indigo-100' 
                        : 'text-gray-600 hover:text-gray-900 hover:bg-gray-100/60'
                    }`}
                  >
                    <div className="flex items-center gap-2.5">
                      <span className={isActive ? 'text-indigo-100' : 'text-gray-400 group-hover:text-gray-600'}>
                        {getIcon(sec.id, 15)}
                      </span>
                      <span className="truncate">{sec.title}</span>
                    </div>
                    <ChevronRight size={12} className={`opacity-0 group-hover:opacity-100 transition-all ${isActive ? 'text-white' : 'text-gray-400'}`} />
                  </button>
                );
              })}
            </nav>
          </div>

          {/* Interactive features block */}
          <div className="pt-4 border-t border-gray-150/50">
            <h3 className="text-[10px] font-extrabold text-gray-400 tracking-wider uppercase mb-2.5 px-3">
              Interactive Engines
            </h3>
            <nav className="flex flex-col gap-1">
              <button
                onClick={() => handleNavigateToSection('playground')}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold leading-relaxed transition-all flex items-center gap-2.5 ${
                  activeTab === 'playground'
                    ? 'bg-rose-600 text-white shadow-sm shadow-rose-100'
                    : 'text-gray-600 hover:text-rose-600 hover:bg-rose-50/40'
                }`}
              >
                <Zap size={15} className={activeTab === 'playground' ? 'text-white animate-pulse' : 'text-rose-500'} />
                <span>Memory Simulator</span>
              </button>

              <button
                onClick={() => handleNavigateToSection('monorepo-sync')}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold leading-relaxed transition-all flex items-center gap-2.5 ${
                  activeTab === 'monorepo-sync'
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-105'
                    : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/40'
                }`}
              >
                <FolderGit size={15} className={activeTab === 'monorepo-sync' ? 'text-white' : 'text-emerald-500'} />
                <span>Monorepo Sync Creator</span>
              </button>

              <button
                onClick={() => handleNavigateToSection('assessor')}
                className={`w-full text-left px-3.5 py-2.5 rounded-lg text-xs font-bold leading-relaxed transition-all flex items-center gap-2.5 ${
                  activeTab === 'assessor'
                    ? 'bg-emerald-600 text-white shadow-sm shadow-emerald-100'
                    : 'text-gray-600 hover:text-emerald-700 hover:bg-emerald-50/40'
                }`}
              >
                <CheckCircle size={15} className={activeTab === 'assessor' ? 'text-white' : 'text-emerald-500'} />
                <span>Readiness Assessor</span>
              </button>
            </nav>
          </div>

          {/* Background card information */}
          <div className="mt-auto hidden lg:block bg-indigo-50/40 rounded-xl border border-indigo-100/30 p-3.5 text-[11px] leading-relaxed text-indigo-950">
            <h4 className="font-bold flex items-center gap-1.5 text-indigo-900">
              <HelpCircle size={13} className="text-indigo-600" />
              Developer Prompt Note
            </h4>
            <p className="mt-1 text-gray-500 font-medium">
              This interactive dashboard parses academic papers to prove that self-contained memory files prevent repeated LLM failure traces.
            </p>
          </div>
        </aside>

        {/* Content body wrapper */}
        <main id="main-content-window" className="flex-1 p-4 lg:p-6 min-w-0 flex flex-col gap-6">
          <AnimatePresence mode="wait">
            <motion.div
              key={activeTab}
              initial={{ opacity: 0, y: 15 }}
              animate={{ opacity: 1, y: 0 }}
              exit={{ opacity: 0, y: -15 }}
              transition={{ duration: 0.18, ease: 'easeOut' }}
              className="flex flex-col gap-6"
            >
              {/* Show the selected chapter block */}
              {activeSection && (
                <ReportViewer 
                  section={activeSection} 
                  onNavigateToSection={handleNavigateToSection} 
                />
              )}

              {/* Show playground simulator block */}
              {activeTab === 'playground' && (
                <MemorySimulator />
              )}

              {/* Show monorepo sync creator block */}
              {activeTab === 'monorepo-sync' && (
                <MonorepoGenerator />
              )}

              {/* Show assessor block */}
              {activeTab === 'assessor' && (
                <ImplementationChecklist 
                  onNavigateToSection={handleNavigateToSection} 
                />
              )}
            </motion.div>
          </AnimatePresence>
        </main>
      </div>

      {/* Humble Aesthetic Footer */}
      <footer className="mt-auto border-t border-gray-100 bg-white/70 py-4 px-6 text-center text-[10px] text-gray-400 font-mono tracking-widest flex flex-col sm:flex-row items-center justify-between gap-2 max-w-[1500px] w-full mx-auto">
        <span>ESTABLISHED PROTOCOLS © 2026</span>
        <span>ACADEMIC REVIEW MODULE • ARXIV & ICML SECURED</span>
      </footer>
    </div>
  );
}
