import { Profile } from '../types';
import { Github, Linkedin, Twitter, Mail, Heart, ArrowUp } from 'lucide-react';

interface FooterProps {
  profile: Profile;
}

export default function Footer({ profile }: FooterProps) {
  // Safe handler to return to top
  const handleScrollToTop = () => {
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const socialLinks = [
    { icon: Github, url: profile.github_url, label: 'GitHub' },
    { icon: Linkedin, url: profile.linkedin_url, label: 'LinkedIn' },
    { icon: Twitter, url: profile.twitter_url, label: 'Twitter / X' },
    { icon: Mail, url: `mailto:${profile.email}`, label: 'Email Me' }
  ].filter(link => link.url && link.url !== '#');

  return (
    <footer className="bg-slate-50 text-slate-500 py-16 border-t border-slate-200">
      <div className="max-w-6xl mx-auto px-6 flex flex-col md:flex-row items-center justify-between gap-8">
        
        {/* Brand Label block */}
        <div className="text-center md:text-left">
          <div className="flex flex-col md:flex-row md:items-center gap-2">
            <span className="text-slate-900 font-extrabold uppercase tracking-tight text-sm font-sans">{profile.name}</span>
            <span className="hidden md:inline text-slate-300">•</span>
            <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 font-sans">{profile.title}</span>
          </div>
          <p className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mt-2 leading-relaxed">
            Case study portfolio & administrative CMS. Built with React and Tailwind CSS.
          </p>
        </div>

        {/* Dynamic Social Rack */}
        {socialLinks.length > 0 && (
          <div className="flex items-center gap-3">
            {socialLinks.map((link, idx) => {
              const Icon = link.icon;
              return (
                <a
                  key={idx}
                  href={link.url}
                  target="_blank"
                  rel="noreferrer"
                  className="p-2.5 bg-white border border-slate-200 hover:border-slate-300 text-slate-550 hover:text-blue-600 rounded-full hover:bg-slate-50 transition-all cursor-pointer"
                  aria-label={link.label}
                >
                  <Icon className="w-4 h-4" />
                </a>
              );
            })}
          </div>
        )}

        {/* Dynamic Copyright + Top Link */}
        <div className="flex flex-col items-center md:items-end gap-3 font-sans">
          <button
            onClick={handleScrollToTop}
            className="inline-flex items-center gap-1.5 py-2.5 px-4 bg-white border border-slate-200 text-slate-500 hover:text-slate-900 hover:bg-slate-50 rounded-full transition-colors cursor-pointer text-[10px] font-bold uppercase tracking-wider"
          >
            <span>Back to Top</span>
            <ArrowUp className="w-3.5 h-3.5 text-blue-500" />
          </button>
          <span className="text-slate-400 text-[10px] font-bold uppercase tracking-widest flex items-center gap-1">
            Made with <Heart className="w-2.5 h-2.5 text-rose-500 fill-rose-500 shrink-0" /> &copy; {new Date().getFullYear()} Alex Rivera.
          </span>
        </div>

      </div>
    </footer>
  );
}
