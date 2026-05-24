export interface Profile {
  id: string;
  name: string;
  title: string;
  bio: string;
  long_bio: string;
  location: string;
  email: string;
  github_url: string;
  linkedin_url: string;
  twitter_url: string;
  resume_url: string;
}

export interface Project {
  id: string;
  title: string;
  description: string;
  long_description: string;
  image_url: string;
  live_url: string;
  github_url: string;
  tags: string[];
  featured: boolean;
  display_order: number;
}

export interface BlogPost {
  id: string;
  title: string;
  brief: string;
  content: string; // Markdown supported
  cover_image: string;
  tags: string[];
  published_at: string;
}

export interface Skill {
  id: string;
  name: string;
  category: 'Frontend' | 'Backend' | 'DevOps & Cloud' | 'Tools & Methods';
  proficiency: number; // 0 to 100
}

export interface Experience {
  id: string;
  role: string;
  company: string;
  company_url: string;
  location: string;
  start_date: string;
  end_date: string; // or 'Present'
  bullets: string[];
}

export interface Education {
  id: string;
  degree: string;
  institution: string;
  location: string;
  start_date: string;
  end_date: string;
}
