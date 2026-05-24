import { createClient, SupabaseClient } from '@supabase/supabase-js';
import { Profile, Project, BlogPost, Skill, Experience, Education } from '../types';
import {
  DEFAULT_PROFILE,
  DEFAULT_PROJECTS,
  DEFAULT_BLOGS,
  DEFAULT_SKILLS,
  DEFAULT_EXPERIENCES,
  DEFAULT_EDUCATIONS
} from '../constants';

const supabaseUrl = import.meta.env.VITE_SUPABASE_URL;
const supabaseAnonKey = import.meta.env.VITE_SUPABASE_ANON_KEY;

let supabase: SupabaseClient | null = null;
let isConfigured = false;

if (supabaseUrl && supabaseAnonKey && supabaseUrl !== 'MY_SUPABASE_URL' && supabaseAnonKey !== 'MY_SUPABASE_ANON_KEY') {
  try {
    supabase = createClient(supabaseUrl, supabaseAnonKey);
    isConfigured = true;
  } catch (err) {
    console.error('Failed to initialize Supabase client:', err);
    isConfigured = false;
  }
}

// Check configuration status
export function isSupabaseAvailable(): boolean {
  return isConfigured && supabase !== null;
}

// Local Storage Cache Key Constants
const STORAGE_KEYS = {
  PROFILE: 'portfolio_profile',
  PROJECTS: 'portfolio_projects',
  BLOGS: 'portfolio_blogs',
  SKILLS: 'portfolio_skills',
  EXPERIENCES: 'portfolio_experiences',
  EDUCATIONS: 'portfolio_educations',
  LOCAL_AUTH: 'portfolio_admin_auth'
};

// HELPER: Initialize localStorage with constants if empty
function initLocalStorage() {
  if (!localStorage.getItem(STORAGE_KEYS.PROFILE)) {
    localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(DEFAULT_PROFILE));
  }
  if (!localStorage.getItem(STORAGE_KEYS.PROJECTS)) {
    localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(DEFAULT_PROJECTS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.BLOGS)) {
    localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(DEFAULT_BLOGS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.SKILLS)) {
    localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(DEFAULT_SKILLS));
  }
  if (!localStorage.getItem(STORAGE_KEYS.EXPERIENCES)) {
    localStorage.setItem(STORAGE_KEYS.EXPERIENCES, JSON.stringify(DEFAULT_EXPERIENCES));
  }
  if (!localStorage.getItem(STORAGE_KEYS.EDUCATIONS)) {
    localStorage.setItem(STORAGE_KEYS.EDUCATIONS, JSON.stringify(DEFAULT_EDUCATIONS));
  }
}

initLocalStorage();

// ==========================================
// PROFILE ACTIONS
// ==========================================
export async function getProfile(): Promise<Profile> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .select('*')
        .single();
      if (error) {
        if (error.code === 'PGRST116') {
          // No row found, insert the default and return it
          await saveProfile(DEFAULT_PROFILE);
          return DEFAULT_PROFILE;
        }
        throw error;
      }
      return data as Profile;
    } catch (err) {
      console.warn('Supabase profile fetch error, using local fallback:', err);
    }
  }
  
  const local = localStorage.getItem(STORAGE_KEYS.PROFILE);
  return local ? JSON.parse(local) : DEFAULT_PROFILE;
}

export async function saveProfile(profile: Profile): Promise<Profile> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('profiles')
        .upsert({ ...profile, id: 'profile-1' })
        .select()
        .single();
      if (!error && data) return data as Profile;
      throw error;
    } catch (err) {
      console.warn('Supabase profile save error, saving locally:', err);
    }
  }

  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(profile));
  return profile;
}

// ==========================================
// PROJECTS ACTIONS
// ==========================================
export async function getProjects(): Promise<Project[]> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .select('*')
        .order('display_order', { ascending: true });
      if (!error && data) return data as Project[];
      throw error;
    } catch (err) {
      console.warn('Supabase projects fetch error, using local fallback:', err);
    }
  }

  const local = localStorage.getItem(STORAGE_KEYS.PROJECTS);
  const projects: Project[] = local ? JSON.parse(local) : DEFAULT_PROJECTS;
  return projects.sort((a, b) => a.display_order - b.display_order);
}

export async function saveProject(project: Project): Promise<Project> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('projects')
        .upsert(project)
        .select()
        .single();
      if (!error && data) return data as Project;
      throw error;
    } catch (err) {
      console.warn('Supabase project save error, saving locally:', err);
    }
  }

  const projects = await getProjects();
  const index = projects.findIndex(p => p.id === project.id);
  if (index >= 0) {
    projects[index] = project;
  } else {
    projects.push(project);
  }
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(projects));
  return project;
}

export async function deleteProject(id: string): Promise<boolean> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { error } = await supabase
        .from('projects')
        .delete()
        .eq('id', id);
      if (!error) return true;
      throw error;
    } catch (err) {
      console.warn('Supabase project delete error, deleting locally:', err);
    }
  }

  const projects = await getProjects();
  const filtered = projects.filter(p => p.id !== id);
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(filtered));
  return true;
}

// ==========================================
// BLOG ACTIONS
// ==========================================
export async function getBlogs(): Promise<BlogPost[]> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .select('*')
        .order('published_at', { ascending: false });
      if (!error && data) return data as BlogPost[];
      throw error;
    } catch (err) {
      console.warn('Supabase blogs fetch error, using local fallback:', err);
    }
  }

  const local = localStorage.getItem(STORAGE_KEYS.BLOGS);
  const blogs: BlogPost[] = local ? JSON.parse(local) : DEFAULT_BLOGS;
  return blogs.sort((a, b) => new Date(b.published_at).getTime() - new Date(a.published_at).getTime());
}

export async function saveBlog(blog: BlogPost): Promise<BlogPost> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('blogs')
        .upsert(blog)
        .select()
        .single();
      if (!error && data) return data as BlogPost;
      throw error;
    } catch (err) {
      console.warn('Supabase blog save error, saving locally:', err);
    }
  }

  const blogs = await getBlogs();
  const index = blogs.findIndex(b => b.id === blog.id);
  if (index >= 0) {
    blogs[index] = blog;
  } else {
    blogs.push(blog);
  }
  localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(blogs));
  return blog;
}

export async function deleteBlog(id: string): Promise<boolean> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { error } = await supabase
        .from('blogs')
        .delete()
        .eq('id', id);
      if (!error) return true;
      throw error;
    } catch (err) {
      console.warn('Supabase blog delete error, deleting locally:', err);
    }
  }

  const blogs = await getBlogs();
  const filtered = blogs.filter(b => b.id !== id);
  localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(filtered));
  return true;
}

// ==========================================
// SKILLS ACTIONS
// ==========================================
export async function getSkills(): Promise<Skill[]> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('skills')
        .select('*');
      if (!error && data) return data as Skill[];
      throw error;
    } catch (err) {
      console.warn('Supabase skills fetch error, using local fallback:', err);
    }
  }

  const local = localStorage.getItem(STORAGE_KEYS.SKILLS);
  return local ? JSON.parse(local) : DEFAULT_SKILLS;
}

export async function saveSkill(skill: Skill): Promise<Skill> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('skills')
        .upsert(skill)
        .select()
        .single();
      if (!error && data) return data as Skill;
      throw error;
    } catch (err) {
      console.warn('Supabase skill save error, saving locally:', err);
    }
  }

  const skills = await getSkills();
  const index = skills.findIndex(s => s.id === skill.id);
  if (index >= 0) {
    skills[index] = skill;
  } else {
    skills.push(skill);
  }
  localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(skills));
  return skill;
}

export async function deleteSkill(id: string): Promise<boolean> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { error } = await supabase
        .from('skills')
        .delete()
        .eq('id', id);
      if (!error) return true;
      throw error;
    } catch (err) {
      console.warn('Supabase skill delete error, deleting locally:', err);
    }
  }

  const skills = await getSkills();
  const filtered = skills.filter(s => s.id !== id);
  localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(filtered));
  return true;
}

// ==========================================
// EXPERIENCES ACTIONS
// ==========================================
export async function getExperiences(): Promise<Experience[]> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('experiences')
        .select('*')
        .order('start_date', { ascending: false });
      if (!error && data) return data as Experience[];
      throw error;
    } catch (err) {
      console.warn('Supabase experiences fetch error, using local fallback:', err);
    }
  }

  const local = localStorage.getItem(STORAGE_KEYS.EXPERIENCES);
  const experiences: Experience[] = local ? JSON.parse(local) : DEFAULT_EXPERIENCES;
  return experiences.sort((a, b) => b.start_date.localeCompare(a.start_date));
}

export async function saveExperience(exp: Experience): Promise<Experience> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('experiences')
        .upsert(exp)
        .select()
        .single();
      if (!error && data) return data as Experience;
      throw error;
    } catch (err) {
      console.warn('Supabase experience save error, saving locally:', err);
    }
  }

  const exps = await getExperiences();
  const index = exps.findIndex(e => e.id === exp.id);
  if (index >= 0) {
    exps[index] = exp;
  } else {
    exps.push(exp);
  }
  localStorage.setItem(STORAGE_KEYS.EXPERIENCES, JSON.stringify(exps));
  return exp;
}

export async function deleteExperience(id: string): Promise<boolean> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { error } = await supabase
        .from('experiences')
        .delete()
        .eq('id', id);
      if (!error) return true;
      throw error;
    } catch (err) {
      console.warn('Supabase experience delete error, deleting locally:', err);
    }
  }

  const exps = await getExperiences();
  const filtered = exps.filter(e => e.id !== id);
  localStorage.setItem(STORAGE_KEYS.EXPERIENCES, JSON.stringify(filtered));
  return true;
}

// ==========================================
// EDUCATIONS ACTIONS
// ==========================================
export async function getEducations(): Promise<Education[]> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('educations')
        .select('*')
        .order('start_date', { ascending: false });
      if (!error && data) return data as Education[];
      throw error;
    } catch (err) {
      console.warn('Supabase educations fetch error, using local fallback:', err);
    }
  }

  const local = localStorage.getItem(STORAGE_KEYS.EDUCATIONS);
  const educations: Education[] = local ? JSON.parse(local) : DEFAULT_EDUCATIONS;
  return educations.sort((a, b) => b.start_date.localeCompare(a.start_date));
}

export async function saveEducation(edu: Education): Promise<Education> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase
        .from('educations')
        .upsert(edu)
        .select()
        .single();
      if (!error && data) return data as Education;
      throw error;
    } catch (err) {
      console.warn('Supabase education save error, saving locally:', err);
    }
  }

  const edus = await getEducations();
  const index = edus.findIndex(e => e.id === edu.id);
  if (index >= 0) {
    edus[index] = edu;
  } else {
    edus.push(edu);
  }
  localStorage.setItem(STORAGE_KEYS.EDUCATIONS, JSON.stringify(edus));
  return edu;
}

export async function deleteEducation(id: string): Promise<boolean> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { error } = await supabase
        .from('educations')
        .delete()
        .eq('id', id);
      if (!error) return true;
      throw error;
    } catch (err) {
      console.warn('Supabase education delete error, deleting locally:', err);
    }
  }

  const edus = await getEducations();
  const filtered = edus.filter(e => e.id !== id);
  localStorage.setItem(STORAGE_KEYS.EDUCATIONS, JSON.stringify(filtered));
  return true;
}

// ==========================================
// SEED DATABASE
// ==========================================
export async function seedDatabase(): Promise<boolean> {
  if (isSupabaseAvailable() && supabase) {
    try {
      // 1. Delete all existing first to prevent unique or duplicate key conflicts
      await supabase.from('profiles').delete().neq('id', 'null-id');
      await supabase.from('projects').delete().neq('id', 'null-id');
      await supabase.from('blogs').delete().neq('id', 'null-id');
      await supabase.from('skills').delete().neq('id', 'null-id');
      await supabase.from('experiences').delete().neq('id', 'null-id');
      await supabase.from('educations').delete().neq('id', 'null-id');

      // 2. Insert defaults
      await supabase.from('profiles').insert(DEFAULT_PROFILE);
      await supabase.from('projects').insert(DEFAULT_PROJECTS);
      await supabase.from('blogs').insert(DEFAULT_BLOGS);
      await supabase.from('skills').insert(DEFAULT_SKILLS);
      await supabase.from('experiences').insert(DEFAULT_EXPERIENCES);
      await supabase.from('educations').insert(DEFAULT_EDUCATIONS);

      return true;
    } catch (err) {
      console.error('Supabase DB Seed failed. Attempting localStorage seed instead.', err);
    }
  }

  // Fallback seed
  localStorage.setItem(STORAGE_KEYS.PROFILE, JSON.stringify(DEFAULT_PROFILE));
  localStorage.setItem(STORAGE_KEYS.PROJECTS, JSON.stringify(DEFAULT_PROJECTS));
  localStorage.setItem(STORAGE_KEYS.BLOGS, JSON.stringify(DEFAULT_BLOGS));
  localStorage.setItem(STORAGE_KEYS.SKILLS, JSON.stringify(DEFAULT_SKILLS));
  localStorage.setItem(STORAGE_KEYS.EXPERIENCES, JSON.stringify(DEFAULT_EXPERIENCES));
  localStorage.setItem(STORAGE_KEYS.EDUCATIONS, JSON.stringify(DEFAULT_EDUCATIONS));
  return true;
}

// ==========================================
// AUTHENTICATION OPERATIONS
// ==========================================
export async function login(email: string, password: string): Promise<{ success: boolean; error?: string }> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data, error } = await supabase.auth.signInWithPassword({
        email,
        password
      });
      if (error) throw error;
      return { success: true };
    } catch (err: any) {
      return { success: false, error: err.message || 'Authentication failed' };
    }
  }

  // For unconfigured local storage mode:
  // Default account is admin@dev.io / password
  if (email.trim().toLowerCase() === 'admin@dev.io' && password === 'password') {
    localStorage.setItem(STORAGE_KEYS.LOCAL_AUTH, 'authenticated_as_admin');
    return { success: true };
  } else {
    return { success: false, error: 'Invalid local fallback credentials. Use "admin@dev.io" with "password".' };
  }
}

export async function logout(): Promise<void> {
  if (isSupabaseAvailable() && supabase) {
    await supabase.auth.signOut();
  }
  localStorage.removeItem(STORAGE_KEYS.LOCAL_AUTH);
}

export async function getCurrentUser(): Promise<any | null> {
  if (isSupabaseAvailable() && supabase) {
    try {
      const { data: { user } } = await supabase.auth.getUser();
      return user;
    } catch {
      return null;
    }
  }

  const localVal = localStorage.getItem(STORAGE_KEYS.LOCAL_AUTH);
  if (localVal === 'authenticated_as_admin') {
    return { email: 'admin@dev.io', role: 'admin' };
  }
  return null;
}
