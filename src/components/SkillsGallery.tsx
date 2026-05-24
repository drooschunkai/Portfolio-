import { Skill } from '../types';
import { motion } from 'motion/react';
import { Code, Server, Cloud, Command } from 'lucide-react';

interface SkillsGalleryProps {
  skills: Skill[];
}

export default function SkillsGallery({ skills }: SkillsGalleryProps) {
  // Categorize skills
  const categories: { name: Skill['category']; icon: any; color: string; bg: string; bar: string }[] = [
    { name: 'Frontend', icon: Code, color: 'text-blue-600', bg: 'bg-blue-50', bar: 'bg-blue-600' },
    { name: 'Backend', icon: Server, color: 'text-blue-600', bg: 'bg-blue-50', bar: 'bg-blue-600' },
    { name: 'DevOps & Cloud', icon: Cloud, color: 'text-blue-600', bg: 'bg-blue-50', bar: 'bg-blue-600' },
    { name: 'Tools & Methods', icon: Command, color: 'text-blue-600', bg: 'bg-blue-50', bar: 'bg-blue-600' }
  ];

  return (
    <section id="skills" className="py-20 border-b border-slate-200 bg-white">
      <div className="max-w-6xl mx-auto px-6">
        {/* Title Block */}
        <div className="mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-4 border border-blue-100">
            Core Competencies
          </span>
          <h2 className="text-4xl font-extrabold text-slate-900 mt-3 tracking-tight font-sans">
            Technical Stack & Expertise
          </h2>
        </div>

        {/* Categories Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {categories.map((cat, cIdx) => {
            const catSkills = skills.filter((s) => s.category === cat.name);
            const CatIcon = cat.icon;

            return (
              <motion.div
                key={cat.name}
                initial={{ opacity: 0, y: 15 }}
                whileInView={{ opacity: 1, y: 0 }}
                viewport={{ once: true }}
                transition={{ delay: cIdx * 0.1 }}
                className="bg-white border border-slate-200 p-8 rounded-[2.5rem] shadow-sm flex flex-col justify-between"
              >
                <div>
                  {/* Header */}
                  <div className="flex items-center gap-3 mb-6">
                    <div className={`p-2.5 rounded-xl ${cat.bg}`}>
                      <CatIcon className={`w-5 h-5 ${cat.color}`} />
                    </div>
                    <h3 className="text-xs font-bold uppercase tracking-widest text-slate-400">{cat.name} Mastery</h3>
                  </div>

                  {/* Skills inside Category */}
                  {catSkills.length > 0 ? (
                    <div className="space-y-5">
                      {catSkills.map((skill) => (
                        <div key={skill.id} className="space-y-2">
                          <div className="flex justify-between items-baseline text-xs font-bold">
                            <span className="text-slate-700">{skill.name}</span>
                            <span className="text-slate-900 font-mono">{skill.proficiency}%</span>
                          </div>
                          {/* Track bar */}
                          <div className="w-full h-1 bg-slate-150 rounded-full overflow-hidden">
                            <motion.div
                              initial={{ width: 0 }}
                              whileInView={{ width: `${skill.proficiency}%` }}
                              viewport={{ once: true }}
                              transition={{ duration: 1, ease: 'easeOut' }}
                              className={`h-full rounded-full ${cat.bar}`}
                            />
                          </div>
                        </div>
                      ))}
                    </div>
                  ) : (
                    <p className="text-sm text-slate-400 italic">No skills added in this category yet.</p>
                  )}
                </div>
              </motion.div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
