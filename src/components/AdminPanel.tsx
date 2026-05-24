import React, { useState, useEffect } from 'react';
import {
  Profile, Project, BlogPost, Skill, Experience, Education
} from '../types';
import {
  isSupabaseAvailable,
  login,
  logout,
  getCurrentUser,
  saveProfile,
  saveProject,
  deleteProject,
  saveBlog,
  deleteBlog,
  saveSkill,
  deleteSkill,
  saveExperience,
  deleteExperience,
  saveEducation,
  deleteEducation,
  seedDatabase
} from '../lib/supabase';
import {
  Lock, Unlock, Settings, Database, Plus, Trash2, Edit3, Save, X, Eye, EyeOff, CheckCircle2, AlertTriangle, RefreshCw, LayoutGrid, FileText, Sparkles, Sliders, LogOut, BookOpen
} from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';


interface AdminPanelProps {
  onDataRefresh: () => void;
  profile: Profile;
  projects: Project[];
  blogs: BlogPost[];
  skills: Skill[];
  experiences: Experience[];
  educations: Education[];
}

export default function AdminPanel({
  onDataRefresh,
  profile,
  projects,
  blogs,
  skills,
  experiences,
  educations
}: AdminPanelProps) {
  // Auth state
  const [isAuthenticated, setIsAuthenticated] = useState(false);
  const [authEmail, setAuthEmail] = useState('');
  const [authPassword, setAuthPassword] = useState('');
  const [authError, setAuthError] = useState<string | null>(null);
  const [isLoggingIn, setIsLoggingIn] = useState(false);

  // Active Admin View Tab
  const [activeTab, setActiveTab] = useState<'profile' | 'projects' | 'blogs' | 'skills_timelines' | 'database'>('profile');

  // Generic Operations States
  const [successMsg, setSuccessMsg] = useState<string | null>(null);
  const [errorMsg, setErrorMsg] = useState<string | null>(null);
  const [loading, setLoading] = useState(false);

  // Edit sub-modal/forms state holders
  const [editingProject, setEditingProject] = useState<Project | null>(null);
  const [editingBlog, setEditingBlog] = useState<BlogPost | null>(null);
  const [editingSkill, setEditingSkill] = useState<Skill | null>(null);
  const [editingExperience, setEditingExperience] = useState<Experience | null>(null);
  const [editingEducation, setEditingEducation] = useState<Education | null>(null);
  
  // Create blank placeholders if editing brand new
  const [isCreatingNew, setIsCreatingNew] = useState(false);

  // Check auth session on mount
  useEffect(() => {
    async function checkSession() {
      const user = await getCurrentUser();
      if (user) {
        setIsAuthenticated(true);
      }
    }
    checkSession();
  }, []);

  // Show temporary feedback toast
  const triggerToast = (msg: string, isError = false) => {
    if (isError) {
      setErrorMsg(msg);
      setTimeout(() => setErrorMsg(null), 4000);
    } else {
      setSuccessMsg(msg);
      setTimeout(() => setSuccessMsg(null), 4000);
    }
  };

  // Auth logins
  const handleLogin = async (e: React.FormEvent) => {
    e.preventDefault();
    setAuthError(null);
    setIsLoggingIn(true);
    try {
      const res = await login(authEmail, authPassword);
      if (res.success) {
        setIsAuthenticated(true);
        triggerToast('Welcome back, Admin!');
        onDataRefresh();
      } else {
        setAuthError(res.error || 'Authentication failed');
      }
    } catch (err) {
      setAuthError('An unexpected login error occurred');
    } finally {
      setIsLoggingIn(false);
    }
  };

  const handleLogout = async () => {
    await logout();
    setIsAuthenticated(false);
    triggerToast('Logged out securely.');
  };

  // Direct DB seeding
  const handleSeed = async () => {
    setLoading(true);
    try {
      const ok = await seedDatabase();
      if (ok) {
        triggerToast('Database re-seeded successfully with static constant schemas!');
        onDataRefresh();
      } else {
        triggerToast('Failed to seed DB.', true);
      }
    } catch {
      triggerToast('Error during DB seed helper.', true);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // VIEW RENDERERS FOR PROFILE FORM
  // ==========================================
  const [profileForm, setProfileForm] = useState<Profile>({ ...profile });
  useEffect(() => {
    setProfileForm({ ...profile });
  }, [profile]);

  const handleProfileSave = async (e: React.FormEvent) => {
    e.preventDefault();
    setLoading(true);
    try {
      await saveProfile(profileForm);
      triggerToast('Developer profile has been updated!');
      onDataRefresh();
    } catch {
      triggerToast('Failed to save profile modifications.', true);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // PROJECTS CRUD
  // ==========================================
  const startEditProject = (p: Project) => {
    setEditingProject({ ...p });
    setIsCreatingNew(false);
  };

  const startCreateProject = () => {
    setEditingProject({
      id: 'project_' + Math.random().toString(36).substring(2, 9),
      title: '',
      description: '',
      long_description: '',
      image_url: 'https://images.unsplash.com/photo-1551288049-bebda4e38f71?auto=format&fit=crop&q=80&w=800',
      live_url: '#',
      github_url: '#',
      tags: [],
      featured: false,
      display_order: projects.length + 1
    });
    setIsCreatingNew(true);
  };

  const handleProjectSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingProject) return;
    setLoading(true);
    try {
      await saveProject(editingProject);
      triggerToast(`Project "${editingProject.title}" saved!`);
      setEditingProject(null);
      onDataRefresh();
    } catch {
      triggerToast('Error saving project.', true);
    } finally {
      setLoading(false);
    }
  };

  const handleProjectDelete = async (id: string, name: string) => {
    if (!window.confirm(`Are you sure you want to delete project: ${name}?`)) return;
    setLoading(true);
    try {
      await deleteProject(id);
      triggerToast(`Project "${name}" has been deleted.`);
      onDataRefresh();
    } catch {
      triggerToast('Error deleting project.', true);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // BLOGS CRUD
  // ==========================================
  const startEditBlog = (b: BlogPost) => {
    setEditingBlog({ ...b });
    setIsCreatingNew(false);
  };

  const startCreateBlog = () => {
    setEditingBlog({
      id: 'blog_' + Math.random().toString(36).substring(2, 9),
      title: '',
      brief: '',
      content: '',
      cover_image: 'https://images.unsplash.com/photo-1555066931-4365d14bab8c?auto=format&fit=crop&q=80&w=800',
      tags: [],
      published_at: new Date().toISOString().substring(0, 10)
    });
    setIsCreatingNew(true);
  };

  const handleBlogSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingBlog) return;
    setLoading(true);
    try {
      await saveBlog(editingBlog);
      triggerToast(`Blog post "${editingBlog.title}" published!`);
      setEditingBlog(null);
      onDataRefresh();
    } catch {
      triggerToast('Error saving article.', true);
    } finally {
      setLoading(false);
    }
  };

  const handleBlogDelete = async (id: string, title: string) => {
    if (!window.confirm(`Are you sure you want to delete blog article: ${title}?`)) return;
    setLoading(true);
    try {
      await deleteBlog(id);
      triggerToast(`Article "${title}" removed.`);
      onDataRefresh();
    } catch {
      triggerToast('Error deleting article.', true);
    } finally {
      setLoading(false);
    }
  };

  // ==========================================
  // TIMELINES AND SKILLS CRUD
  // ==========================================
  const startEditSkill = (s: Skill) => {
    setEditingSkill({ ...s });
    setIsCreatingNew(false);
  };

  const startCreateSkill = () => {
    setEditingSkill({
      id: 'skill_' + Math.random().toString(36).substring(2, 9),
      name: '',
      category: 'Frontend',
      proficiency: 80
    });
    setIsCreatingNew(true);
  };

  const handleSkillSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingSkill) return;
    setLoading(true);
    try {
      await saveSkill(editingSkill);
      triggerToast(`Skill "${editingSkill.name}" registered!`);
      setEditingSkill(null);
      onDataRefresh();
    } catch {
      triggerToast('Error saving skill.', true);
    } finally {
      setLoading(false);
    }
  };

  const handleSkillDelete = async (id: string, name: string) => {
    if (!window.confirm(`Delete skill: ${name}?`)) return;
    setLoading(true);
    try {
      await deleteSkill(id);
      triggerToast(`Skill "${name}" deleted.`);
      onDataRefresh();
    } catch {
      triggerToast('Error deleting skill.', true);
    } finally {
      setLoading(false);
    }
  };

  // Timed Experience CRUD
  const startEditExperience = (exp: Experience) => {
    setEditingExperience({ ...exp, bullets: [...exp.bullets] });
    setIsCreatingNew(false);
  };

  const startCreateExperience = () => {
    setEditingExperience({
      id: 'exp_' + Math.random().toString(36).substring(2, 9),
      role: '',
      company: '',
      company_url: '',
      location: '',
      start_date: new Date().toISOString().substring(0, 7),
      end_date: 'Present',
      bullets: []
    });
    setIsCreatingNew(true);
  };

  const handleExperienceSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingExperience) return;
    setLoading(true);
    try {
      await saveExperience(editingExperience);
      triggerToast(`Experience at "${editingExperience.company}" saved.`);
      setEditingExperience(null);
      onDataRefresh();
    } catch {
      triggerToast('Error saving experience record.', true);
    } finally {
      setLoading(false);
    }
  };

  const handleExperienceDelete = async (id: string, comp: string) => {
    if (!window.confirm(`Delete experience record for ${comp}?`)) return;
    setLoading(true);
    try {
      await deleteExperience(id);
      triggerToast(`Record for ${comp} has been deleted.`);
      onDataRefresh();
    } catch {
      triggerToast('Error deleting experience.', true);
    } finally {
      setLoading(false);
    }
  };

  // Education CRUD
  const startEditEducation = (edu: Education) => {
    setEditingEducation({ ...edu });
    setIsCreatingNew(false);
  };

  const startCreateEducation = () => {
    setEditingEducation({
      id: 'edu_' + Math.random().toString(36).substring(2, 9),
      degree: '',
      institution: '',
      location: '',
      start_date: new Date().toISOString().substring(0, 7),
      end_date: new Date().toISOString().substring(0, 7)
    });
    setIsCreatingNew(true);
  };

  const handleEducationSave = async (e: React.FormEvent) => {
    e.preventDefault();
    if (!editingEducation) return;
    setLoading(true);
    try {
      await saveEducation(editingEducation);
      triggerToast(`Education at "${editingEducation.institution}" updated.`);
      setEditingEducation(null);
      onDataRefresh();
    } catch {
      triggerToast('Error tracking education change.', true);
    } finally {
      setLoading(false);
    }
  };

  const handleEducationDelete = async (id: string, place: string) => {
    if (!window.confirm(`Remove education timeline at ${place}?`)) return;
    setLoading(true);
    try {
      await deleteEducation(id);
      triggerToast(`Education at ${place} deleted.`);
      onDataRefresh();
    } catch {
      triggerToast('Failed to remove education.', true);
    } finally {
      setLoading(false);
    }
  };

  // RENDERING UNAUTHENTICATED LOGIN SCREEN
  if (!isAuthenticated) {
    return (
      <div className="max-w-md mx-auto my-16 px-6">
        <div className="bg-white border border-zinc-100 rounded-2xl p-8 shadow-sm">
          <div className="flex justify-center mb-6">
            <div className="p-3 bg-amber-50 rounded-2xl">
              <Lock className="w-8 h-8 text-amber-600" />
            </div>
          </div>
          
          <h2 className="text-xl font-display font-medium text-center text-zinc-900 mb-2">
            Administrator Gateway
          </h2>
          <p className="text-zinc-500 text-xs text-center mb-6">
            Log in to manage your case studies, blogs, timeline, and profiles dynamically without code changes.
          </p>

          <form onSubmit={handleLogin} className="space-y-4">
            <div>
              <label className="block text-2xs font-mono text-zinc-400 uppercase mb-1.5 font-semibold">Email Account</label>
              <input
                type="email"
                required
                className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50/50"
                placeholder="admin@dev.io"
                value={authEmail}
                onChange={(e) => setAuthEmail(e.target.value)}
              />
            </div>
            <div>
              <label className="block text-2xs font-mono text-zinc-400 uppercase mb-1.5 font-semibold">Security Password</label>
              <input
                type="password"
                required
                className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50/50"
                placeholder="••••••••"
                value={authPassword}
                onChange={(e) => setAuthPassword(e.target.value)}
              />
            </div>

            {authError && (
              <div className="p-3 bg-red-50 border border-red-100/50 rounded-xl flex items-start gap-2 text-xs text-red-600">
                <AlertTriangle className="w-4 h-4 shrink-0 mt-0.5" />
                <span>{authError}</span>
              </div>
            )}

            <button
              type="submit"
              disabled={isLoggingIn}
              className="w-full h-11 bg-zinc-900 hover:bg-zinc-800 text-white rounded-xl text-xs font-semibold hover:shadow-sm transition-all flex items-center justify-center gap-1.5 cursor-pointer"
            >
              {isLoggingIn ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Unlock className="w-4 h-4" />}
              <span>{isLoggingIn ? 'Verifying Credentials...' : 'Sign In as Administrator'}</span>
            </button>
          </form>

          {/* Database Info Box */}
          <div className="mt-8 pt-6 border-t border-zinc-100 flex items-center justify-between text-[11px] font-mono text-zinc-400">
            <span>System Mode:</span>
            {isSupabaseAvailable() ? (
              <span className="text-emerald-600 flex items-center gap-1 font-medium">
                ● Supabase Cloud
              </span>
            ) : (
              <span className="text-amber-600 flex items-center gap-1 font-medium">
                ● Local fallback
              </span>
            )}
          </div>
          {!isSupabaseAvailable() && (
            <p className="mt-3 text-[10px] font-mono text-zinc-400 leading-normal text-center italic bg-zinc-50 p-2.5 rounded-lg">
              Demo bypass: Use login "<strong>admin@dev.io</strong>" with "<strong>password</strong>" to access full dynamic CMS admin mock operations immediately!
            </p>
          )}
        </div>
      </div>
    );
  }

  // MAIN AUTHENTICATED ADMIN CONSOLE
  return (
    <div className="max-w-6xl mx-auto py-10 px-6">
      
      {/* Toast Overlay Alerts */}
      <AnimatePresence>
        {successMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-6 right-6 z-50 bg-emerald-600 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-medium"
          >
            <CheckCircle2 className="w-4 h-4" />
            <span>{successMsg}</span>
          </motion.div>
        )}
        {errorMsg && (
          <motion.div
            initial={{ opacity: 0, y: -10 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0 }}
            className="fixed top-6 right-6 z-50 bg-red-600 text-white px-5 py-3 rounded-xl shadow-lg flex items-center gap-2.5 text-xs font-medium"
          >
            <AlertTriangle className="w-4 h-4" />
            <span>{errorMsg}</span>
          </motion.div>
        )}
      </AnimatePresence>

      {/* Admin Panel Header */}
      <div className="bg-zinc-900 text-white rounded-3xl p-6 md:p-8 flex flex-col md:flex-row md:items-center md:justify-between gap-6 mb-10 shadow-md">
        <div className="flex items-center gap-4">
          <div className="p-3 bg-white/10 rounded-2xl">
            <Settings className="w-8 h-8 text-amber-400" />
          </div>
          <div>
            <h1 className="text-xl sm:text-2xl font-display font-medium tracking-tight">Dynamic CMS Dashboard</h1>
            <p className="text-zinc-400 text-xs mt-1">
              Currently connected via {isSupabaseAvailable() ? 'Supabase Database Cloud' : 'Local Sandbox Emulator'}
            </p>
          </div>
        </div>

        <button
          onClick={handleLogout}
          className="inline-flex self-start md:self-center items-center gap-2 bg-white/10 hover:bg-white/20 text-white text-xs font-semibold px-4.5 py-2.5 rounded-xl transition-colors cursor-pointer"
        >
          <LogOut className="w-4 h-4" />
          <span>Exit Dashboard</span>
        </button>
      </div>

      {/* Primary Layout Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-start">
        
        {/* Left Side Sub Tabs */}
        <div className="lg:col-span-3 flex flex-col gap-1.5 lg:border-r lg:border-zinc-100 lg:pr-6">
          <span className="text-3xs font-mono font-bold text-zinc-400 uppercase tracking-widest px-3 mb-2 block">CMS Collections</span>
          
          <button
            onClick={() => { setActiveTab('profile'); setEditingProject(null); setEditingBlog(null); }}
            className={`w-full flex items-center gap-2.5 px-4 h-11 rounded-xl text-left text-xs font-medium transition-colors ${
              activeTab === 'profile'
                ? 'bg-amber-50 text-amber-800'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <LayoutGrid className="w-4.5 h-4.5" />
            <span>Developer Profile</span>
          </button>

          <button
            onClick={() => { setActiveTab('projects'); setEditingProject(null); setEditingBlog(null); }}
            className={`w-full flex items-center gap-2.5 px-4 h-11 rounded-xl text-left text-xs font-medium transition-colors ${
              activeTab === 'projects'
                ? 'bg-amber-50 text-amber-800'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <FileText className="w-4.5 h-4.5" />
            <span>Manage Projects</span>
          </button>

          <button
            onClick={() => { setActiveTab('blogs'); setEditingProject(null); setEditingBlog(null); }}
            className={`w-full flex items-center gap-2.5 px-4 h-11 rounded-xl text-left text-xs font-medium transition-colors ${
              activeTab === 'blogs'
                ? 'bg-amber-50 text-amber-800'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <BookOpen className="w-4.5 h-4.5" />
            <span>Blog Articles</span>
          </button>

          <button
            onClick={() => { setActiveTab('skills_timelines'); setEditingProject(null); setEditingBlog(null); }}
            className={`w-full flex items-center gap-2.5 px-4 h-11 rounded-xl text-left text-xs font-medium transition-colors ${
              activeTab === 'skills_timelines'
                ? 'bg-amber-50 text-amber-800'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <Sliders className="w-4.5 h-4.5" />
            <span>Timelines & Skills</span>
          </button>

          <span className="text-3xs font-mono font-bold text-zinc-400 uppercase tracking-widest px-3 mt-4 mb-2 block">Infrastructure</span>

          <button
            onClick={() => { setActiveTab('database'); setEditingProject(null); setEditingBlog(null); }}
            className={`w-full flex items-center gap-2.5 px-4 h-11 rounded-xl text-left text-xs font-medium transition-colors ${
              activeTab === 'database'
                ? 'bg-amber-50 text-amber-800'
                : 'text-zinc-600 hover:bg-zinc-50'
            }`}
          >
            <Database className="w-4.5 h-4.5" />
            <span>Database & States</span>
          </button>
        </div>

        {/* Right Side Content Container */}
        <div className="lg:col-span-9 bg-white border border-zinc-100 p-6 sm:p-8 rounded-2xl shadow-sm min-h-[400px]">
          
          {/* TAB 1: DEVELOPER PROFILE (SINGLE FORM) */}
          {activeTab === 'profile' && (
            <form onSubmit={handleProfileSave} className="space-y-6">
              <div className="border-b border-zinc-100 pb-4 mb-6">
                <h2 className="text-lg font-display font-medium text-zinc-900">Modify Bio & Profile Credentials</h2>
                <p className="text-xs text-zinc-400 mt-1">Adjust contact cards, layout labels, and custom landing summaries.</p>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">My Display Name</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                    value={profileForm.name}
                    onChange={(e) => setProfileForm({ ...profileForm, name: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Professional Subtitle</label>
                  <input
                    type="text"
                    required
                    className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                    value={profileForm.title}
                    onChange={(e) => setProfileForm({ ...profileForm, title: e.target.value })}
                  />
                </div>
              </div>

              <div>
                <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Short Brief Summary (Hero text)</label>
                <textarea
                  rows={2}
                  className="w-full p-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50 resize-y"
                  value={profileForm.bio}
                  onChange={(e) => setProfileForm({ ...profileForm, bio: e.target.value })}
                />
              </div>

              <div>
                <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Long Narrative Biography (About text)</label>
                <textarea
                  rows={5}
                  className="w-full p-4 border border-zinc-200 rounded-xl text-xs sm:text-sm focus:outline-none focus:border-amber-500 bg-zinc-50 resize-y leading-relaxed"
                  value={profileForm.long_bio}
                  onChange={(e) => setProfileForm({ ...profileForm, long_bio: e.target.value })}
                />
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-dashed border-zinc-100">
                <div>
                  <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Hometown/Location</label>
                  <input
                    type="text"
                    className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                    placeholder="Seattle, WA"
                    value={profileForm.location}
                    onChange={(e) => setProfileForm({ ...profileForm, location: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Inboxed Email</label>
                  <input
                    type="email"
                    className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                    placeholder="alex@example.com"
                    value={profileForm.email}
                    onChange={(e) => setProfileForm({ ...profileForm, email: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">GitHub Hub Link</label>
                  <input
                    type="url"
                    className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                    placeholder="https://github.com"
                    value={profileForm.github_url}
                    onChange={(e) => setProfileForm({ ...profileForm, github_url: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">LinkedIn Connector</label>
                  <input
                    type="url"
                    className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                    placeholder="https://linkedin.com/..."
                    value={profileForm.linkedin_url}
                    onChange={(e) => setProfileForm({ ...profileForm, linkedin_url: e.target.value })}
                  />
                </div>
              </div>

              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div>
                  <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Twitter / X handle</label>
                  <input
                    type="url"
                    className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                    placeholder="https://twitter.com/..."
                    value={profileForm.twitter_url}
                    onChange={(e) => setProfileForm({ ...profileForm, twitter_url: e.target.value })}
                  />
                </div>
                <div>
                  <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Résumé / CV File Link (PDF or Web URL)</label>
                  <input
                    type="text"
                    className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                    placeholder="http://example.com/cv.pdf"
                    value={profileForm.resume_url}
                    onChange={(e) => setProfileForm({ ...profileForm, resume_url: e.target.value })}
                  />
                </div>
              </div>

              <button
                type="submit"
                disabled={loading}
                className="inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs py-3 px-6 rounded-xl transition-all shadow-xs cursor-pointer"
              >
                {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                <span>Save Bio Configurations</span>
              </button>
            </form>
          )}

          {/* TAB 2: PROJECTS MANAGEMENT */}
          {activeTab === 'projects' && (
            <div>
              {!editingProject ? (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h2 className="text-lg font-display font-medium text-zinc-900">Manage Case Study Catalog</h2>
                      <p className="text-xs text-zinc-400 mt-0.5">Edit slide titles, long descriptors, tag groups, and source codes.</p>
                    </div>
                    <button
                      onClick={startCreateProject}
                      className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>New Project</span>
                    </button>
                  </div>

                  {projects.length > 0 ? (
                    <div className="border border-zinc-100 rounded-2xl overflow-hidden divide-y divide-zinc-50">
                      {projects.map((p) => (
                        <div key={p.id} className="p-4 flex items-center justify-between gap-4 hover:bg-zinc-50/50 transition-colors">
                          <div className="flex items-center gap-4 min-w-0">
                            <img
                              src={p.image_url}
                              alt={p.title}
                              className="w-14 h-10 object-cover rounded-md border border-zinc-100 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-zinc-800 truncate">{p.title}</h3>
                              <p className="text-xs text-zinc-400 line-clamp-1 truncate mt-0.5">{p.description}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            {p.featured && (
                              <span className="text-3xs font-mono uppercase bg-amber-50 border border-amber-100 text-[#d97706] px-2 py-0.5 rounded-md">
                                Featured
                              </span>
                            )}
                            <button
                              onClick={() => startEditProject(p)}
                              className="p-1.5 text-zinc-500 hover:text-amber-600 rounded-lg hover:bg-zinc-100 cursor-pointer"
                              title="Edit"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleProjectDelete(p.id, p.title)}
                              className="p-1.5 text-zinc-400 hover:text-red-600 rounded-lg hover:bg-zinc-100 cursor-pointer"
                              title="Delete"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-zinc-50 text-zinc-400 rounded-2xl p-10 text-center italic">
                      There are no projects tracked yet. Click "New Project" to register your first showcase!
                    </div>
                  )}
                </div>
              ) : (
                // Project Edit/Insert Form
                <form onSubmit={handleProjectSave} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4 mb-6">
                    <div>
                      <h2 className="text-base font-display font-semibold text-zinc-800">
                        {isCreatingNew ? 'Register Brand New Case Study' : `Edit Case Study: ${editingProject.title}`}
                      </h2>
                      <p className="text-xs text-zinc-400 mt-1">Submit visual assets and deployment cards details.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="p-1.5 text-zinc-400 hover:text-zinc-600 rounded-xl hover:bg-zinc-50 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Project Header Title</label>
                      <input
                        type="text"
                        required
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                        value={editingProject.title}
                        onChange={(e) => setEditingProject({ ...editingProject, title: e.target.value })}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Visual Showcase Unsplash Image URL</label>
                      <input
                        type="url"
                        required
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                        value={editingProject.image_url}
                        onChange={(e) => setEditingProject({ ...editingProject, image_url: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Quick Snippet Description (max 120 chars)</label>
                    <input
                      type="text"
                      required
                      className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                      value={editingProject.description || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, description: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Exhaustive Details Narrative (Features & Challenges)</label>
                    <textarea
                      rows={4}
                      className="w-full p-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50 resize-y leading-relaxed"
                      value={editingProject.long_description || ''}
                      onChange={(e) => setEditingProject({ ...editingProject, long_description: e.target.value })}
                    />
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Tags / Tech Utilized (comma-separated)</label>
                      <input
                        type="text"
                        placeholder="React, TypeScript, D3.js"
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                        value={editingProject.tags.join(', ')}
                        onChange={(e) => {
                          const tagList = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
                          setEditingProject({ ...editingProject, tags: tagList });
                        }}
                      />
                    </div>

                    <div className="flex items-center gap-8 h-11">
                      <label className="flex items-center gap-2 cursor-pointer select-none">
                        <input
                          type="checkbox"
                          className="w-4 h-4 rounded-md accent-[#d97706]"
                          checked={editingProject.featured}
                          onChange={(e) => setEditingProject({ ...editingProject, featured: e.target.checked })}
                        />
                        <span className="text-xs font-mono uppercase text-zinc-500">Feature in Slide Gallery</span>
                      </label>

                      <div className="flex items-center gap-2">
                        <label className="text-2xs font-mono text-zinc-400 uppercase">Weight Priority:</label>
                        <input
                          type="number"
                          className="w-16 h-8 px-2 border border-zinc-200 rounded-md text-xs font-mono font-bold bg-zinc-50"
                          value={editingProject.display_order}
                          onChange={(e) => setEditingProject({ ...editingProject, display_order: parseInt(e.target.value) || 1 })}
                        />
                      </div>
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6 pt-4 border-t border-dashed border-zinc-100">
                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Live Demo URL</label>
                      <input
                        type="text"
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                        value={editingProject.live_url}
                        onChange={(e) => setEditingProject({ ...editingProject, live_url: e.target.value })}
                      />
                    </div>
                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">GitHub Code Repository URL</label>
                      <input
                        type="text"
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                        value={editingProject.github_url}
                        onChange={(e) => setEditingProject({ ...editingProject, github_url: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="flex items-center gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs py-3 px-6 rounded-xl transition-all shadow-xs cursor-pointer"
                    >
                      {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      <span>{isCreatingNew ? 'Create Case Study' : 'Save Adjustments'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingProject(null)}
                      className="inline-flex items-center text-zinc-600 hover:text-zinc-900 font-semibold text-xs py-3 px-5 border border-zinc-200 hover:border-zinc-300 rounded-xl transition-all cursor-pointer"
                    >
                      Cancel Edit
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 3: BLOG ARTICLES */}
          {activeTab === 'blogs' && (
            <div>
              {!editingBlog ? (
                <div>
                  <div className="flex justify-between items-center mb-6">
                    <div>
                      <h2 className="text-lg font-display font-medium text-zinc-900">Manage Published Articles</h2>
                      <p className="text-xs text-zinc-400 mt-0.5">Author standard markdown posts to teach your stack techniques.</p>
                    </div>
                    <button
                      onClick={startCreateBlog}
                      className="inline-flex items-center gap-1.5 bg-amber-500 hover:bg-amber-600 text-white font-semibold text-xs px-3.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      <Plus className="w-4 h-4" />
                      <span>New Article</span>
                    </button>
                  </div>

                  {blogs.length > 0 ? (
                    <div className="border border-zinc-100 rounded-2xl overflow-hidden divide-y divide-zinc-50">
                      {blogs.map((b) => (
                        <div key={b.id} className="p-4 flex items-center justify-between gap-4 hover:bg-zinc-50/50 transition-colors">
                          <div className="flex items-center gap-4 min-w-0">
                            <img
                              src={b.cover_image}
                              alt={b.title}
                              className="w-14 h-10 object-cover rounded-md border border-zinc-100 shrink-0"
                              referrerPolicy="no-referrer"
                            />
                            <div className="min-w-0">
                              <h3 className="text-sm font-semibold text-zinc-800 truncate">{b.title}</h3>
                              <p className="text-xs text-zinc-400 line-clamp-1 truncate mt-0.5">Published on {b.published_at}</p>
                            </div>
                          </div>

                          <div className="flex items-center gap-1.5 shrink-0">
                            <button
                              onClick={() => startEditBlog(b)}
                              className="p-1.5 text-zinc-500 hover:text-amber-600 rounded-lg hover:bg-zinc-100 cursor-pointer"
                              title="Edit Article"
                            >
                              <Edit3 className="w-4 h-4" />
                            </button>
                            <button
                              onClick={() => handleBlogDelete(b.id, b.title)}
                              className="p-1.5 text-zinc-400 hover:text-red-600 rounded-lg hover:bg-zinc-100 cursor-pointer"
                              title="Delete Article"
                            >
                              <Trash2 className="w-4 h-4" />
                            </button>
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <div className="bg-zinc-50 text-zinc-400 rounded-2xl p-10 text-center italic">
                      There are no articles authored yet. Write your first tech guide today!
                    </div>
                  )}
                </div>
              ) : (
                // Blog Article Editor Shell
                <form onSubmit={handleBlogSave} className="space-y-6">
                  <div className="flex items-center justify-between border-b border-zinc-100 pb-4 mb-6">
                    <div>
                      <h2 className="text-base font-display font-semibold text-zinc-800">
                        {isCreatingNew ? 'Draft Brand New Article' : `Edit Draft: ${editingBlog.title}`}
                      </h2>
                      <p className="text-xs text-[#d97706] mt-1 font-mono">Use standard markdown elements inside your text body.</p>
                    </div>
                    <button
                      type="button"
                      onClick={() => setEditingBlog(null)}
                      className="p-1.5 text-zinc-400 hover:text-zinc-600 rounded-xl hover:bg-zinc-50 cursor-pointer"
                    >
                      <X className="w-4 h-4" />
                    </button>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Article Headline</label>
                      <input
                        type="text"
                        required
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                        value={editingBlog.title}
                        onChange={(e) => setEditingBlog({ ...editingBlog, title: e.target.value })}
                      />
                    </div>
                    
                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Editorial Cover Unsplash Image URL</label>
                      <input
                        type="url"
                        required
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                        value={editingBlog.cover_image}
                        onChange={(e) => setEditingBlog({ ...editingBlog, cover_image: e.target.value })}
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Subject Tags (comma-separated)</label>
                      <input
                        type="text"
                        placeholder="CSS, Layouts, performance"
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50"
                        value={editingBlog.tags.join(', ')}
                        onChange={(e) => {
                          const tagList = e.target.value.split(',').map(tag => tag.trim()).filter(tag => tag !== '');
                          setEditingBlog({ ...editingBlog, tags: tagList });
                        }}
                      />
                    </div>

                    <div>
                      <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Publishing Calendar Date</label>
                      <input
                        type="date"
                        required
                        className="w-full h-11 px-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50 font-mono"
                        value={editingBlog.published_at}
                        onChange={(e) => setEditingBlog({ ...editingBlog, published_at: e.target.value })}
                      />
                    </div>
                  </div>

                  <div>
                    <label className="block text-2xs font-mono text-zinc-400 uppercase mb-2">Article Abstract Summary (Preview text)</label>
                    <textarea
                      rows={2}
                      className="w-full p-4 border border-zinc-200 rounded-xl text-sm focus:outline-none focus:border-amber-500 bg-zinc-50 resize-y leading-normal"
                      value={editingBlog.brief}
                      onChange={(e) => setEditingBlog({ ...editingBlog, brief: e.target.value })}
                    />
                  </div>

                  <div>
                    <label className="block text-2xs font-mono text-[#d97706] uppercase mb-2 font-semibold">
                      Markdown Article body (Supports ## Headings, Listings *, and dynamic code fragments)
                    </label>
                    <textarea
                      rows={12}
                      className="w-full p-4 border border-zinc-200 rounded-xl text-xs sm:text-sm font-mono focus:outline-none focus:border-amber-500 bg-zinc-50 resize-y leading-relaxed"
                      placeholder="## Introduction..."
                      value={editingBlog.content}
                      onChange={(e) => setEditingBlog({ ...editingBlog, content: e.target.value })}
                    />
                  </div>

                  <div className="flex items-center gap-3 pt-4">
                    <button
                      type="submit"
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 bg-zinc-950 hover:bg-zinc-800 text-white font-semibold text-xs py-3 px-6 rounded-xl transition-all shadow-xs cursor-pointer"
                    >
                      {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Save className="w-4 h-4" />}
                      <span>{isCreatingNew ? 'Publish Article' : 'Save Text Iteration'}</span>
                    </button>
                    <button
                      type="button"
                      onClick={() => setEditingBlog(null)}
                      className="inline-flex items-center text-zinc-600 hover:text-zinc-900 font-semibold text-xs py-3 px-5 border border-zinc-200 hover:border-zinc-300 rounded-xl transition-all cursor-pointer"
                    >
                      Abort Draft
                    </button>
                  </div>
                </form>
              )}
            </div>
          )}

          {/* TAB 4: TIMELINES & SKILLS */}
          {activeTab === 'skills_timelines' && (
            <div className="space-y-12">
              
              {/* TIMELINE LISTERS SECTION */}
              <div>
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-base font-display font-semibold text-zinc-950">1. Skills Matrix Registry</h2>
                    <p className="text-xs text-zinc-400">Add or edit key technical language and metrics dynamically.</p>
                  </div>
                  {!editingSkill && (
                    <button
                      onClick={startCreateSkill}
                      className="bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Skill</span>
                    </button>
                  )}
                </div>

                {editingSkill && (
                  <form onSubmit={handleSkillSave} className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100 space-y-4 mb-6">
                    <span className="text-2xs font-mono text-amber-600 font-semibold block">Skill editor mode</span>
                    <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Language/Skill Name</label>
                        <input
                          type="text"
                          required
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          value={editingSkill.name}
                          onChange={(e) => setEditingSkill({ ...editingSkill, name: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Stack Domain</label>
                        <select
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          value={editingSkill.category}
                          onChange={(e) => setEditingSkill({ ...editingSkill, category: e.target.value as Skill['category'] })}
                        >
                          <option value="Frontend">Frontend Domain</option>
                          <option value="Backend">Backend Domain</option>
                          <option value="DevOps & Cloud">DevOps & Cloud</option>
                          <option value="Tools & Methods">Tools & Methods</option>
                        </select>
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Proficiency Level (0 - 100%)</label>
                        <input
                          type="number"
                          min="0"
                          max="100"
                          required
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white font-mono"
                          value={editingSkill.proficiency}
                          onChange={(e) => setEditingSkill({ ...editingSkill, proficiency: parseInt(e.target.value) || 0 })}
                        />
                      </div>
                    </div>
                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingSkill(null)}
                        className="px-3.5 py-1.5 text-xs text-zinc-500 hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-amber-500 text-white font-semibold text-xs px-4 py-1.5 rounded-xl cursor-pointer"
                      >
                        Save Skill
                      </button>
                    </div>
                  </form>
                )}

                <div className="grid grid-cols-2 sm:grid-cols-3 gap-2">
                  {skills.map(s => (
                    <div key={s.id} className="p-3 border border-zinc-100 rounded-xl flex items-center justify-between text-xs hover:border-zinc-200">
                      <div className="min-w-0">
                        <p className="font-semibold text-zinc-800 truncate">{s.name}</p>
                        <p className="text-[10px] font-mono text-zinc-400 uppercase mt-0.5">{s.category} ({s.proficiency}%)</p>
                      </div>
                      <div className="flex items-center">
                        <button
                          onClick={() => startEditSkill(s)}
                          className="p-1 hover:text-amber-500 text-zinc-400 cursor-pointer"
                        >
                          <Edit3 className="w-3 h-3" />
                        </button>
                        <button
                          onClick={() => handleSkillDelete(s.id, s.name)}
                          className="p-1 hover:text-red-500 text-zinc-400 cursor-pointer"
                        >
                          <Trash2 className="w-3 h-3" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* TIMELINE EXPERIENCES Timelines */}
              <div className="pt-6 border-t border-zinc-100">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-base font-display font-semibold text-zinc-950">2. Career Experience timelines</h2>
                    <p className="text-xs text-zinc-400">Render current corporate records with timeline bullets.</p>
                  </div>
                  {!editingExperience && (
                    <button
                      onClick={startCreateExperience}
                      className="bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Experience</span>
                    </button>
                  )}
                </div>

                {editingExperience && (
                  <form onSubmit={handleExperienceSave} className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100 space-y-4 mb-6">
                    <span className="text-2xs font-mono text-amber-600 font-semibold block">Corporate record editor</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Corporate Role Title</label>
                        <input
                          type="text"
                          required
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          value={editingExperience.role}
                          onChange={(e) => setEditingExperience({ ...editingExperience, role: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Corportation Name</label>
                        <input
                          type="text"
                          required
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          value={editingExperience.company}
                          onChange={(e) => setEditingExperience({ ...editingExperience, company: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Company Website Link</label>
                        <input
                          type="url"
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          placeholder="https://example.com"
                          value={editingExperience.company_url}
                          onChange={(e) => setEditingExperience({ ...editingExperience, company_url: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Corporation Location</label>
                        <input
                          type="text"
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          placeholder="San Francisco, CA"
                          value={editingExperience.location}
                          onChange={(e) => setEditingExperience({ ...editingExperience, location: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Entrance Date (YYYY-MM)</label>
                        <input
                          type="text"
                          required
                          placeholder="2021-04"
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white font-mono"
                          value={editingExperience.start_date}
                          onChange={(e) => setEditingExperience({ ...editingExperience, start_date: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Departure Date (YYYY-MM or "Present")</label>
                        <input
                          type="text"
                          required
                          placeholder="Present"
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white font-mono"
                          value={editingExperience.end_date}
                          onChange={(e) => setEditingExperience({ ...editingExperience, end_date: e.target.value })}
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Achievement Bullets (One sentence per line)</label>
                      <textarea
                        rows={3}
                        required
                        placeholder="Built analytics panels scaling throughput...&#10;Mentored team of engineers..."
                        className="w-full p-3 border border-zinc-200 rounded-lg text-xs font-sans bg-white leading-relaxed"
                        value={editingExperience.bullets.join('\n')}
                        onChange={(e) => {
                          const lines = e.target.value.split('\n').filter(l => l.trim() !== '');
                          setEditingExperience({ ...editingExperience, bullets: lines });
                        }}
                      />
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingExperience(null)}
                        className="px-3.5 py-1.5 text-xs text-zinc-500 hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-zinc-950 text-white font-semibold text-xs px-4 py-1.5 rounded-xl cursor-pointer"
                      >
                        Save Corporate timeline
                      </button>
                    </div>
                  </form>
                )}

                <div className="border border-zinc-100 rounded-2xl overflow-hidden divide-y divide-zinc-50">
                  {experiences.map(ex => (
                    <div key={ex.id} className="p-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-sm text-zinc-800">{ex.role} at <span className="text-amber-600">{ex.company}</span></p>
                        <p className="text-xs text-zinc-400 mt-1 font-mono">{ex.start_date} to {ex.end_date}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => startEditExperience(ex)}
                          className="p-1.5 text-zinc-500 hover:text-amber-500 rounded-md cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleExperienceDelete(ex.id, ex.company)}
                          className="p-1.5 text-zinc-400 hover:text-red-500 rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

              {/* EDUCATION timelines */}
              <div className="pt-6 border-t border-zinc-100">
                <div className="flex justify-between items-center mb-6">
                  <div>
                    <h2 className="text-base font-display font-semibold text-zinc-955">3. Education Registry</h2>
                    <p className="text-xs text-zinc-400">Track academic degrees and university degrees certifications.</p>
                  </div>
                  {!editingEducation && (
                    <button
                      onClick={startCreateEducation}
                      className="bg-zinc-900 hover:bg-zinc-800 text-white text-xs font-semibold px-3 py-2 rounded-xl flex items-center gap-1 cursor-pointer"
                    >
                      <Plus className="w-3.5 h-3.5" />
                      <span>Add Education</span>
                    </button>
                  )}
                </div>

                {editingEducation && (
                  <form onSubmit={handleEducationSave} className="bg-zinc-50 p-5 rounded-2xl border border-zinc-100 space-y-4 mb-6">
                    <span className="text-2xs font-mono text-amber-600 font-semibold block">Academic degree editor</span>
                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Degree Title</label>
                        <input
                          type="text"
                          required
                          placeholder="M.S. in Computer Science"
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          value={editingEducation.degree}
                          onChange={(e) => setEditingEducation({ ...editingEducation, degree: e.target.value })}
                        />
                      </div>
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">University Location</label>
                        <input
                          type="text"
                          required
                          placeholder="Boston, MA"
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          value={editingEducation.location}
                          onChange={(e) => setEditingEducation({ ...editingEducation, location: e.target.value })}
                        />
                      </div>
                    </div>

                    <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Major Institution</label>
                        <input
                          type="text"
                          required
                          className="w-full h-10 px-3 border border-zinc-200 rounded-lg text-sm bg-white"
                          value={editingEducation.institution}
                          onChange={(e) => setEditingEducation({ ...editingEducation, institution: e.target.value })}
                        />
                      </div>
                      <div className="grid grid-cols-2 gap-2">
                        <div>
                          <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">Start Year</label>
                          <input
                            type="text"
                            required
                            placeholder="2016-09"
                            className="w-full h-10 px-2 border border-zinc-200 rounded-lg text-sm bg-white font-mono"
                            value={editingEducation.start_date}
                            onChange={(e) => setEditingEducation({ ...editingEducation, start_date: e.target.value })}
                          />
                        </div>
                        <div>
                          <label className="block text-[10px] font-mono text-zinc-400 uppercase mb-1">End Year</label>
                          <input
                            type="text"
                            required
                            placeholder="2020-06"
                            className="w-full h-10 px-2 border border-zinc-200 rounded-lg text-sm bg-white font-mono"
                            value={editingEducation.end_date}
                            onChange={(e) => setEditingEducation({ ...editingEducation, end_date: e.target.value })}
                          />
                        </div>
                      </div>
                    </div>

                    <div className="flex justify-end gap-2 pt-2">
                      <button
                        type="button"
                        onClick={() => setEditingEducation(null)}
                        className="px-3.5 py-1.5 text-xs text-zinc-500 hover:underline cursor-pointer"
                      >
                        Cancel
                      </button>
                      <button
                        type="submit"
                        className="bg-zinc-950 text-white font-semibold text-xs px-4 py-1.5 rounded-xl cursor-pointer"
                      >
                        Save Degree details
                      </button>
                    </div>
                  </form>
                )}

                <div className="border border-zinc-100 rounded-2xl overflow-hidden divide-y divide-zinc-50">
                  {educations.map(edu => (
                    <div key={edu.id} className="p-4 flex items-center justify-between gap-4">
                      <div>
                        <p className="font-semibold text-sm text-zinc-800">{edu.degree} at {edu.institution}</p>
                        <p className="text-xs text-zinc-400 mt-1 font-mono">{edu.start_date} to {edu.end_date}</p>
                      </div>
                      <div className="flex items-center gap-1 shrink-0">
                        <button
                          onClick={() => startEditEducation(edu)}
                          className="p-1.5 text-zinc-500 hover:text-amber-500 rounded-md cursor-pointer"
                        >
                          <Edit3 className="w-4 h-4" />
                        </button>
                        <button
                          onClick={() => handleEducationDelete(edu.id, edu.institution)}
                          className="p-1.5 text-zinc-400 hover:text-red-500 rounded-md cursor-pointer"
                        >
                          <Trash2 className="w-4 h-4" />
                        </button>
                      </div>
                    </div>
                  ))}
                </div>
              </div>

            </div>
          )}

          {/* TAB 5: DATABASE & STATES SEEDING */}
          {activeTab === 'database' && (
            <div className="space-y-8">
              <div className="border-b border-zinc-100 pb-4">
                <h2 className="text-lg font-display font-medium text-zinc-950">Seeding Engine & Cloud Diagnostics</h2>
                <p className="text-xs text-zinc-400 mt-0.5">Understand database configuration rules and reset sandbox structures.</p>
              </div>

              {/* DB Indicator Panel */}
              <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
                <div className="border border-zinc-150 p-6 rounded-2xl bg-[#FCFBF9]">
                  <span className="text-2xs font-mono text-zinc-400 font-bold uppercase tracking-widest block mb-1">Instance Connectivity</span>
                  {isSupabaseAvailable() ? (
                    <div className="space-y-2 mt-3 text-zinc-800">
                      <div className="flex items-center gap-2 text-emerald-600 font-semibold font-display">
                        <CheckCircle2 className="w-5 h-5 shrink-0" />
                        <span>Connected to Supabase Cloud</span>
                      </div>
                      <p className="text-xs text-zinc-500 leading-normal">
                        Your application is directly reading and writing from a live Postgres cluster with Row Level Security.
                      </p>
                    </div>
                  ) : (
                    <div className="space-y-2 mt-3 text-zinc-800">
                      <div className="flex items-center gap-2 text-amber-600 font-semibold font-display">
                        <AlertTriangle className="w-5 h-5 shrink-0" />
                        <span>Local Safe Sandbox Mode</span>
                      </div>
                      <p className="text-xs text-zinc-500 leading-normal">
                        Using persistent browser `localStorage`. Changes survive refresh and re-builds! Connect Supabase via environment variables to scale cloud security.
                      </p>
                    </div>
                  )}
                </div>

                {/* Requirements check card */}
                <div className="border border-zinc-150 p-6 rounded-2xl bg-[#FCFBF9] flex flex-col justify-between">
                  <div>
                    <span className="text-2xs font-mono text-zinc-400 font-bold uppercase tracking-widest block mb-2">Cloud Configuration Keys</span>
                    <ul className="space-y-1.5 text-2xs font-mono text-zinc-500">
                      <li className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${import.meta.env.VITE_SUPABASE_URL ? 'bg-emerald-500' : 'bg-zinc-300'}`} />
                        <span>VITE_SUPABASE_URL</span>
                      </li>
                      <li className="flex items-center gap-1.5">
                        <span className={`w-1.5 h-1.5 rounded-full ${import.meta.env.VITE_SUPABASE_ANON_KEY ? 'bg-emerald-500' : 'bg-zinc-300'}`} />
                        <span>VITE_SUPABASE_ANON_KEY</span>
                      </li>
                    </ul>
                  </div>
                  <p className="text-[10px] text-zinc-400 font-mono mt-4">
                    Declare these in the env configuration block or your local `.env`.
                  </p>
                </div>
              </div>

              {/* Seed Database Card */}
              <div className="border border-amber-100 rounded-2xl p-6 bg-amber-50/20 text-zinc-800">
                <div className="flex items-start gap-4">
                  <div className="p-3 bg-amber-500/10 text-[#d97706] rounded-xl shrink-0">
                    <Sparkles className="w-6 h-6" />
                  </div>
                  <div>
                    <h3 className="font-display font-semibold text-zinc-900 mb-2">Instant DB Reset & Sample Seeding</h3>
                    <p className="text-xs text-zinc-600 leading-relaxed mb-4 max-w-2xl">
                      Do you have an empty or outdated database instance? This will restore the beautiful preconfigured static developer profile, projects, and blogs instantly. 
                      <strong> Warning:</strong> This resets any dynamic adjustments you made here back to defaults.
                    </p>

                    <button
                      type="button"
                      onClick={handleSeed}
                      disabled={loading}
                      className="inline-flex items-center gap-1.5 bg-amber-600 hover:bg-amber-700 text-white font-semibold text-xs px-4.5 py-2.5 rounded-xl transition-colors cursor-pointer"
                    >
                      {loading ? <RefreshCw className="w-4 h-4 animate-spin" /> : <Database className="w-4 h-4" />}
                      <span>Instant Database Seed Recovery</span>
                    </button>
                  </div>
                </div>
              </div>

            </div>
          )}

        </div>

      </div>

    </div>
  );
}
