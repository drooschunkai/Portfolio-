import { Sparkles, Terminal, Settings, Home, LayoutGrid, Award, BookOpen, User } from 'lucide-react';
import { Profile } from '../types';

interface HeaderProps {
  profile: Profile;
  isAdminView: boolean;
  onToggleAdminView: () => void;
  isLoggedIn: boolean;
}

export default function Header({ profile, isAdminView, onToggleAdminView, isLoggedIn }: HeaderProps) {
  // Smooth scroll handler for landing anchors
  const scrollToSection = (id: string) => {
    if (isAdminView) {
      // Return first to public view, then scroll
      onToggleAdminView();
      setTimeout(() => {
        const el = document.getElementById(id);
        if (el) el.scrollIntoView({ behavior: 'smooth' });
      }, 100);
    } else {
      const el = document.getElementById(id);
      if (el) el.scrollIntoView({ behavior: 'smooth' });
    }
  };

  return (
    <header className="bg-white/90 backdrop-blur-md sticky top-0 left-0 right-0 z-40 border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6 h-20 flex items-center justify-between">
        
        {/* Brand logo details block */}
        <div 
          onClick={() => {
            if (isAdminView) onToggleAdminView();
            window.scrollTo({ top: 0, behavior: 'smooth' });
          }}
          className="flex items-center gap-3 cursor-pointer group select-none"
        >
          <div className="w-8 h-8 bg-blue-600 rounded-lg flex items-center justify-center text-white font-black text-xs group-hover:bg-blue-700 transition-colors">
            {profile.name.charAt(0).toUpperCase()}
          </div>
          <div>
            <h1 className="text-sm font-extrabold tracking-tight text-slate-900 uppercase font-sans">{profile.name}</h1>
            <span className="text-[9px] font-bold text-slate-400 uppercase tracking-widest block -mt-0.5">{profile.title}</span>
          </div>
        </div>

        {/* Links Navigation Row */}
        <nav className="hidden md:flex items-center gap-8">
          <button
            onClick={() => { if (isAdminView) onToggleAdminView(); window.scrollTo({ top: 0, behavior: 'smooth' }); }}
            className={`text-[11px] font-bold uppercase tracking-[0.2em] transition-colors cursor-pointer ${
              !isAdminView ? 'text-blue-600' : 'text-slate-500 hover:text-slate-900'
            }`}
          >
            Overview
          </button>
          <button
            onClick={() => scrollToSection('about')}
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            About
          </button>
          <button
            onClick={() => scrollToSection('skills')}
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Skills
          </button>
          <button
            onClick={() => scrollToSection('projects')}
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Projects
          </button>
          <button
            onClick={() => scrollToSection('blogs')}
            className="text-[11px] font-bold uppercase tracking-[0.2em] text-slate-500 hover:text-slate-900 transition-colors cursor-pointer"
          >
            Articles
          </button>
        </nav>

        {/* Action Button Row */}
        <div className="flex items-center gap-3">
          <button
            onClick={onToggleAdminView}
            className={`inline-flex items-center gap-2 px-5 py-2.5 rounded-full text-[10px] font-bold uppercase tracking-wider transition-all border cursor-pointer ${
              isAdminView
                ? 'bg-blue-50 text-blue-600 border-blue-200 hover:bg-blue-100'
                : 'bg-slate-900 hover:bg-slate-800 text-white border-transparent'
            }`}
          >
            <Settings className={`w-3.5 h-3.5 ${isAdminView ? 'animate-spin' : ''}`} />
            <span>{isAdminView ? 'Exit CMS' : 'Admin Console'}</span>
            
            {/* Optional blue dot indicator to show login state right in navbar */}
            {isLoggedIn && (
              <span className="relative flex h-1.5 w-1.5 shrink-0">
                <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                <span className="relative inline-flex rounded-full h-1.5 w-1.5 bg-blue-500"></span>
              </span>
            )}
          </button>
        </div>

      </div>
    </header>
  );
}
