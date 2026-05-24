import { useState, useEffect } from 'react';
import {
  Profile, Project, BlogPost, Skill, Experience, Education
} from './types';
import {
  getProfile,
  getProjects,
  getBlogs,
  getSkills,
  getExperiences,
  getEducations,
  getCurrentUser,
  isSupabaseAvailable
} from './lib/supabase';
import Header from './components/Header';
import AboutSection from './components/AboutSection';
import SkillsGallery from './components/SkillsGallery';
import FeaturedProjects from './components/FeaturedProjects';
import BlogSection from './components/BlogSection';
import Footer from './components/Footer';
import AdminPanel from './components/AdminPanel';
import { motion } from 'motion/react';
import { Sparkles, ArrowDown, FolderGit, Star, Award, Briefcase, RefreshCw, AlertCircle } from 'lucide-react';

export default function App() {
  // Global Collections State
  const [profile, setProfile] = useState<Profile | null>(null);
  const [projects, setProjects] = useState<Project[]>([]);
  const [blogs, setBlogs] = useState<BlogPost[]>([]);
  const [skills, setSkills] = useState<Skill[]>([]);
  const [experiences, setExperiences] = useState<Experience[]>([]);
  const [educations, setEducations] = useState<Education[]>([]);

  // Orchestrators state
  const [loading, setLoading] = useState(true);
  const [error, setError] = useState<string | null>(null);
  const [isAdminView, setIsAdminView] = useState(false);
  const [isLoggedIn, setIsLoggedIn] = useState(false);

  // Fetch all collections in parallel securely on mount/refresh
  const fetchAllData = async () => {
    try {
      const p = await getProfile();
      const proj = await getProjects();
      const b = await getBlogs();
      const s = await getSkills();
      const exp = await getExperiences();
      const edu = await getEducations();
      const user = await getCurrentUser();

      setProfile(p);
      setProjects(proj);
      setBlogs(b);
      setSkills(s);
      setExperiences(exp);
      setEducations(edu);
      setIsLoggedIn(!!user);
      setError(null);
    } catch (err: any) {
      console.error('Fetch collections error:', err);
      setError('Failed to loading development database schemas.');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchAllData();
  }, []);

  // Handler for closing/switching Admin Gate
  const toggleAdminView = () => {
    setIsAdminView((prev) => !prev);
    // Smooth transition returns us to viewport tops
    window.scrollTo({ top: 0, behavior: 'instant' });
  };

  // Trigger loading screen
  if (loading) {
    return (
      <div className="fixed inset-0 bg-[#fcfbf9] flex flex-col items-center justify-center gap-4 z-50">
        <div className="relative">
          <div className="w-12 h-12 border-4 border-amber-500/10 border-t-amber-500 rounded-full animate-spin" />
          <span className="absolute inset-0 flex items-center justify-center text-xs font-mono font-bold text-amber-500">M</span>
        </div>
        <p className="text-xs font-mono text-zinc-400 animate-pulse">Initializing Dynamic Portfolio Workspace...</p>
      </div>
    );
  }

  // Fallback error renderer
  if (error || !profile) {
    return (
      <div className="fixed inset-0 bg-[#fcfbf9] flex flex-col items-center justify-center p-6 text-center">
        <div className="p-3 bg-red-50 rounded-2xl mb-4 text-red-600 border border-red-100/50">
          <AlertCircle className="w-8 h-8" />
        </div>
        <h2 className="text-lg font-display font-medium text-zinc-900 mb-2">Workspace Offline</h2>
        <p className="text-xs text-zinc-500 max-w-sm mb-6 leading-relaxed">
          The app encountered an exception loading constants. Please ensure storage buffers are clean.
        </p>
        <button
          onClick={fetchAllData}
          className="inline-flex items-center gap-1.5 bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-4.5 py-2.5 rounded-xl cursor-pointer"
        >
          <RefreshCw className="w-3.5 h-3.5" />
          <span>Reload Environment</span>
        </button>
      </div>
    );
  }

  return (
    <div className="flex flex-col min-h-screen bg-[#FCFBF9] selection:bg-amber-100 selection:text-amber-900">
      
      {/* Universal Header with Navigation & Admin Trigger */}
      <Header
        profile={profile}
        isAdminView={isAdminView}
        onToggleAdminView={toggleAdminView}
        isLoggedIn={isLoggedIn}
      />

      <main className="flex-1">
        {isAdminView ? (
          // ==========================================
          // SECURE ADMIN CMS PANEL VIEW
          // ==========================================
          <motion.div
            initial={{ opacity: 0, y: 15 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.35 }}
          >
            <AdminPanel
              onDataRefresh={fetchAllData}
              profile={profile}
              projects={projects}
              blogs={blogs}
              skills={skills}
              experiences={experiences}
              educations={educations}
            />
          </motion.div>
        ) : (
          // ==========================================
          // LANDING PUBLIC PORTFOLIO VIEW
          // ==========================================
          <div className="relative">
            
            {/* 1. VISUALLY SPLENDID INTRO HERO SECTION */}
            <section className="relative py-24 sm:py-32 border-b border-slate-200 overflow-hidden bg-white">
              {/* Soft decorative visual background accents */}
              <div className="absolute top-[-25%] right-[-10%] w-[500px] h-[500px] rounded-full bg-blue-500/[0.04] blur-3xl pointer-events-none" />
              <div className="absolute bottom-[-15%] left-[-5%] w-[400px] h-[400px] rounded-full bg-[#3b82f6]/[0.03] blur-3xl pointer-events-none" />

              <div className="max-w-6xl mx-auto px-6">
                
                {/* Active contract status badge */}
                <motion.div
                  initial={{ opacity: 0, y: 10 }}
                  animate={{ opacity: 1, y: 0 }}
                  className="inline-flex items-center gap-2 bg-blue-50 border border-blue-100 text-blue-600 px-3 py-1 rounded-full mb-6 text-[10px] font-bold uppercase tracking-wider"
                >
                  <span className="relative flex h-2 w-2 shrink-0">
                    <span className="animate-ping absolute inline-flex h-full w-full rounded-full bg-blue-400 opacity-75"></span>
                    <span className="relative inline-flex rounded-full h-2 w-2 bg-blue-600"></span>
                  </span>
                  <span>Available for freelance & contract roles</span>
                </motion.div>

                {/* Main Headline Display grid */}
                <div className="max-w-4xl space-y-6">
                  <motion.h1
                    initial={{ opacity: 0, y: 20 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.1, duration: 0.45 }}
                    className="text-5xl sm:text-6xl font-extrabold tracking-tight text-slate-900 leading-[1.1] pr-4 font-sans"
                  >
                    Designing digital systems <br className="hidden sm:inline" />
                    <span className="text-slate-400">with precision and stellar execution.</span>
                  </motion.h1>

                  <motion.p
                    initial={{ opacity: 0, y: 15 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: 0.2, duration: 0.45 }}
                    className="text-slate-500 text-base sm:text-lg max-w-2xl leading-relaxed font-sans"
                  >
                    {profile.bio}
                  </motion.p>
                </div>

                {/* Dynamic Metrics Board Grid (Asymmetric) */}
                <motion.div
                  initial={{ opacity: 0 }}
                  animate={{ opacity: 1 }}
                  transition={{ delay: 0.3, duration: 0.5 }}
                  className="grid grid-cols-2 sm:grid-cols-4 gap-6 pt-12 mt-12 border-t border-slate-200 max-w-4xl"
                >
                  <div className="space-y-1 bg-white p-4.5 rounded-2xl border border-slate-100 shadow-xs">
                    <div className="flex items-center gap-1.5 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                      <Briefcase className="w-3.5 h-3.5" />
                      <span>Experience</span>
                    </div>
                    <p className="text-3xl font-extrabold text-slate-900 tracking-tight">6+ Years</p>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block font-mono">FINTECH & CLUSTER LABS</span>
                  </div>

                  <div className="space-y-1 bg-white p-4.5 rounded-2xl border border-slate-100 shadow-xs">
                    <div className="flex items-center gap-1.5 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                      <FolderGit className="w-3.5 h-3.5" />
                      <span>Shipped</span>
                    </div>
                    <p className="text-3xl font-extrabold text-slate-900 tracking-tight">24+ Apps</p>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block font-mono">ROBUST CORE UTILS</span>
                  </div>

                  <div className="space-y-1 bg-white p-4.5 rounded-2xl border border-slate-100 shadow-xs">
                    <div className="flex items-center gap-1.5 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                      <Star className="w-3.5 h-3.5" />
                      <span>Lighthouse</span>
                    </div>
                    <p className="text-3xl font-extrabold text-slate-900 tracking-tight">100/100</p>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block font-mono">SCORES ACROSS VIEWS</span>
                  </div>

                  <div className="space-y-1 bg-white p-4.5 rounded-2xl border border-slate-100 shadow-xs">
                    <div className="flex items-center gap-1.5 text-blue-600 text-[10px] font-bold uppercase tracking-wider">
                      <Award className="w-3.5 h-3.5" />
                      <span>Coverage</span>
                    </div>
                    <p className="text-3xl font-extrabold text-slate-900 tracking-tight">92% Core</p>
                    <span className="text-[9px] text-slate-400 font-bold uppercase tracking-widest block font-mono">STRICT UNIT STANDARDS</span>
                  </div>
                </motion.div>

                {/* Hero CTAs */}
                <motion.div
                  initial={{ opacity: 0, y: 15 }}
                  animate={{ opacity: 1, y: 0 }}
                  transition={{ delay: 0.4 }}
                  className="flex items-center gap-4 mt-12"
                >
                  <button
                    onClick={() => {
                      const el = document.getElementById('projects');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white font-bold text-xs py-3.5 px-6 rounded-full transition-all shadow-sm cursor-pointer uppercase tracking-wider border border-transparent"
                  >
                    <span>View Projects Gallery</span>
                    <FolderGit className="w-4 h-4" />
                  </button>
                  
                  <button
                    onClick={() => {
                      const el = document.getElementById('about');
                      if (el) el.scrollIntoView({ behavior: 'smooth' });
                    }}
                    className="inline-flex items-center gap-2 text-slate-800 bg-white border border-slate-200 hover:bg-slate-50 font-bold text-xs py-3.5 px-6 rounded-full transition-colors cursor-pointer uppercase tracking-wider"
                  >
                    <span>Read Professional Story</span>
                    <ArrowDown className="w-3.5 h-3.5 animate-bounce" />
                  </button>
                </motion.div>

              </div>
            </section>

            {/* 2. TIMELINES & PROFILE NARRATIVE STORIES */}
            <AboutSection
              profile={profile}
              experiences={experiences}
              educations={educations}
            />

            {/* 3. TECHNICAL PROGRESS STACK GRAPH GALLERY */}
            <SkillsGallery skills={skills} />

            {/* 4. CASE STUDIES & REPOSITORIES SLIDING DECKS */}
            <FeaturedProjects projects={projects} />

            {/* 5. EDITORIAL ARTICLES OVERLAYS & SUMMARIES */}
            {blogs.length > 0 && <BlogSection blogs={blogs} />}

          </div>
        )}
      </main>

      {/* Dynamic Social Connection Footer */}
      <Footer profile={profile} />
    </div>
  );
}
