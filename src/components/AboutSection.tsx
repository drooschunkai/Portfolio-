import { Experience, Education, Profile } from '../types';
import { Briefcase, GraduationCap, MapPin, Calendar, ExternalLink, Mail, ArrowUpRight } from 'lucide-react';
import { motion } from 'motion/react';

interface AboutSectionProps {
  profile: Profile;
  experiences: Experience[];
  educations: Education[];
}

export default function AboutSection({ profile, experiences, educations }: AboutSectionProps) {
  // Utility for date formatting
  const formatDate = (dateStr: string) => {
    if (!dateStr) return '';
    if (dateStr.toLowerCase() === 'present') return 'Present';
    try {
      const date = new Date(dateStr + '-02'); // Add buffer day for accurate month matching
      return date.toLocaleDateString('en-US', { month: 'short', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  return (
    <section id="about" className="py-20 border-b border-slate-200 bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title Block */}
        <div className="mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-4 border border-blue-100">
            Story & History
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 tracking-tight leading-[1.1] font-sans">
            About Me & Professional Journey
          </h2>
        </div>

        {/* Bento/Split Section */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-start">
          {/* Left Bio Card - 5 cols */}
          <div className="lg:col-span-5 bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm space-y-6">
            <h3 className="text-xs font-bold uppercase tracking-wider text-slate-400">
              Who is {profile.name}?
            </h3>
            <p className="text-slate-500 leading-relaxed text-sm">
              {profile.long_bio}
            </p>
            
            <div className="pt-4 border-t border-slate-100 space-y-3.5">
              <div className="flex items-center text-slate-600 text-sm gap-3">
                <MapPin className="w-4 h-4 text-slate-400 shrink-0" />
                <span className="font-medium text-slate-700">{profile.location}</span>
              </div>
              <div className="flex items-center text-slate-600 text-sm gap-3">
                <Mail className="w-4 h-4 text-slate-400 shrink-0" />
                <a href={`mailto:${profile.email}`} className="font-medium text-slate-700 hover:text-blue-600 transition-colors">
                  {profile.email}
                </a>
              </div>
            </div>

            {profile.resume_url && profile.resume_url !== '#' && (
              <a
                href={profile.resume_url}
                target="_blank"
                rel="noreferrer"
                className="inline-flex w-full justify-center items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold uppercase tracking-wider py-4 px-6 rounded-full transition-all shadow-sm group"
              >
                <span>View Full CV / Resume</span>
                <ArrowUpRight className="w-3.5 h-3.5 group-hover:translate-x-0.5 group-hover:-translate-y-0.5 transition-transform" />
              </a>
            )}
          </div>

          {/* Right Chronology - 7 cols */}
          <div className="lg:col-span-7 space-y-12">
            {/* Experience Group */}
            <div>
              <div className="flex items-center gap-3 mb-8">
                <div className="p-2 bg-blue-50 rounded-xl">
                  <Briefcase className="w-5 h-5 text-blue-600" />
                </div>
                <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Work Experience</h3>
              </div>

              <div className="relative border-l border-slate-200 pl-6 ml-4 space-y-10">
                {experiences.map((exp, idx) => (
                  <motion.div
                    key={exp.id}
                    initial={{ opacity: 0, y: 15 }}
                    whileInView={{ opacity: 1, y: 0 }}
                    viewport={{ once: true }}
                    transition={{ delay: idx * 0.1 }}
                    className="relative group"
                  >
                    {/* Ring dot */}
                    <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-white border-2 border-blue-600 rounded-full group-hover:bg-blue-600 transition-all duration-300" />
                    
                    <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-2">
                      <div className="flex items-center gap-2 flex-wrap">
                        <h4 className="text-base font-bold text-slate-900">{exp.role}</h4>
                        <span className="text-slate-450 text-sm">at</span>
                        {exp.company_url && exp.company_url !== '#' ? (
                          <a
                            href={exp.company_url}
                            target="_blank"
                            rel="noreferrer"
                            className="inline-flex items-center gap-1 font-bold text-blue-600 hover:text-blue-750 hover:underline"
                          >
                            <span>{exp.company}</span>
                            <ExternalLink className="w-3 h-3" />
                          </a>
                        ) : (
                          <span className="font-bold text-slate-800">{exp.company}</span>
                        )}
                      </div>
                      <div className="flex items-center text-xs text-slate-400 gap-1.5 font-mono">
                        <Calendar className="w-3 h-3" />
                        <span>{formatDate(exp.start_date)} – {formatDate(exp.end_date)}</span>
                      </div>
                    </div>

                    <span className="inline-block text-xs font-mono text-slate-400 mb-3">{exp.location}</span>

                    <ul className="space-y-1.5 list-none">
                      {exp.bullets.map((bullet, bidx) => (
                        <li key={bidx} className="text-sm text-slate-500 leading-relaxed flex items-start gap-2">
                          <span className="text-blue-500 mt-1.5 shrink-0 select-none">•</span>
                          <span>{bullet}</span>
                        </li>
                      ))}
                    </ul>
                  </motion.div>
                ))}
              </div>
            </div>

            {/* Education Group */}
            {educations.length > 0 && (
              <div>
                <div className="flex items-center gap-3 mb-8">
                  <div className="p-2 bg-slate-200/60 rounded-xl">
                    <GraduationCap className="w-5 h-5 text-slate-700" />
                  </div>
                  <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">Education</h3>
                </div>

                <div className="relative border-l border-slate-200 pl-6 ml-4 space-y-8">
                  {educations.map((edu, idx) => (
                    <motion.div
                      key={edu.id}
                      initial={{ opacity: 0, y: 15 }}
                      whileInView={{ opacity: 1, y: 0 }}
                      viewport={{ once: true }}
                      transition={{ delay: idx * 0.1 }}
                      className="relative group"
                    >
                      {/* Ring dot */}
                      <span className="absolute -left-[31px] top-1.5 w-4.5 h-4.5 bg-white border-2 border-slate-400 rounded-full group-hover:bg-slate-400 transition-all duration-300" />
                      
                      <div className="flex flex-col sm:flex-row sm:items-baseline sm:justify-between gap-1 mb-1">
                        <h4 className="text-base font-bold text-slate-900">{edu.degree}</h4>
                        <div className="flex items-center text-xs text-slate-400 gap-1.5 font-mono">
                          <Calendar className="w-3 h-3" />
                          <span>{formatDate(edu.start_date)} – {formatDate(edu.end_date)}</span>
                        </div>
                      </div>
                      
                      <p className="text-sm text-slate-500">{edu.institution}</p>
                      <span className="inline-block text-xs font-mono text-slate-400 mt-1">{edu.location}</span>
                    </motion.div>
                  ))}
                </div>
              </div>
            )}
          </div>
        </div>
      </div>
    </section>
  );
}
