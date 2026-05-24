import { useState } from 'react';
import { Project } from '../types';
import { ChevronLeft, ChevronRight, Github, ExternalLink, Sparkles } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface FeaturedProjectsProps {
  projects: Project[];
}

export default function FeaturedProjects({ projects }: FeaturedProjectsProps) {
  const [currentIndex, setCurrentIndex] = useState(0);
  const [selectedTag, setSelectedTag] = useState<string | null>(null);

  // Filter projects by tag if needed
  const filteredProjects = selectedTag
    ? projects.filter((p) => p.tags.includes(selectedTag))
    : projects;

  // Gather all unique tags
  const allTags = Array.from(new Set(projects.flatMap((p) => p.tags)));

  // Navigation handlers
  const handleNext = () => {
    if (filteredProjects.length === 0) return;
    setCurrentIndex((prev) => (prev + 1) % filteredProjects.length);
  };

  const handlePrev = () => {
    if (filteredProjects.length === 0) return;
    setCurrentIndex((prev) => (prev - 1 + filteredProjects.length) % filteredProjects.length);
  };

  const handleTagClick = (tag: string | null) => {
    setSelectedTag(tag);
    setCurrentIndex(0); // Reset index
  };

  const currentProject = filteredProjects[currentIndex];

  return (
    <section id="projects" className="py-20 border-b border-slate-200 overflow-hidden bg-slate-50">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Header Grid */}
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-12 gap-6">
          <div>
            <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-4 border border-blue-100">
              Creative Portfolio
            </span>
            <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 leading-[1.1] font-sans mt-3">
              Featured Case Studies
            </h2>
          </div>

          {/* Tag Filter Rack */}
          {allTags.length > 0 && (
            <div className="flex flex-wrap gap-1.5 max-w-lg">
              <button
                onClick={() => handleTagClick(null)}
                className={`px-4 py-2 text-[10px] font-bold uppercase tracking-wider rounded-full border transition-all cursor-pointer ${
                  selectedTag === null
                    ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                    : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                }`}
              >
                All Projects
              </button>
              {allTags.map((tag) => (
                <button
                  key={tag}
                  onClick={() => handleTagClick(tag)}
                  className={`px-4 py-2 text-[10px] font-bold uppercase tracking-wider rounded-full border transition-all cursor-pointer ${
                    selectedTag === tag
                      ? 'bg-blue-600 text-white border-blue-600 shadow-sm'
                      : 'bg-white text-slate-500 border-slate-200 hover:bg-slate-100 hover:text-slate-900'
                  }`}
                >
                  {tag}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Carousel Slide Area */}
        {filteredProjects.length > 0 ? (
          <div className="relative">
            
            {/* Slide Shell - Split Content Grid */}
            <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 items-center bg-white border border-slate-200 rounded-[2.5rem] p-6 sm:p-10 shadow-sm min-h-[480px]">
              
              {/* Left Layout: Image Display with slide trigger */}
              <div className="lg:col-span-6 relative aspect-video w-full rounded-[2rem] overflow-hidden bg-slate-50 border border-slate-100 shadow-xs">
                <AnimatePresence mode="wait">
                  <motion.img
                    key={currentProject.id}
                    src={currentProject.image_url}
                    alt={currentProject.title}
                    initial={{ opacity: 0, scale: 1.02 }}
                    animate={{ opacity: 1, scale: 1 }}
                    exit={{ opacity: 0, scale: 0.98 }}
                    transition={{ duration: 0.3 }}
                    className="w-full h-full object-cover"
                    referrerPolicy="no-referrer"
                  />
                </AnimatePresence>

                {/* Optional marker if featured */}
                {currentProject.featured && (
                  <span className="absolute top-4 left-4 inline-flex items-center gap-1.5 bg-slate-900/90 backdrop-blur-md text-white text-[9px] font-bold uppercase tracking-wider px-3.5 py-1.5 rounded-full font-sans">
                    <Sparkles className="w-2.5 h-2.5 text-blue-400" />
                    Featured
                  </span>
                )}
              </div>

              {/* Right Layout: Details Pane */}
              <div className="lg:col-span-6 flex flex-col justify-between h-full space-y-6">
                <div>
                  {/* Category Tags */}
                  <div className="flex flex-wrap gap-1.5 mb-4">
                    {currentProject.tags.map((t) => (
                      <span
                        key={t}
                        className="text-[9px] font-bold uppercase tracking-widest bg-slate-50 border border-slate-100 text-slate-500 px-2.5 py-1 rounded-lg"
                      >
                        {t}
                      </span>
                    ))}
                  </div>

                  {/* Title & Body */}
                  <AnimatePresence mode="wait">
                    <motion.div
                      key={currentProject.id}
                      initial={{ opacity: 0, y: 10 }}
                      animate={{ opacity: 1, y: 0 }}
                      exit={{ opacity: 0, y: -10 }}
                      transition={{ duration: 0.25 }}
                    >
                      <h3 className="text-3xl font-extrabold text-slate-900 tracking-tight font-sans mb-4">
                        {currentProject.title}
                      </h3>
                      <p className="text-slate-500 text-sm leading-relaxed mb-3">
                        {currentProject.description}
                      </p>
                      <p className="text-slate-400 text-xs leading-relaxed max-w-xl">
                        {currentProject.long_description}
                      </p>
                    </motion.div>
                  </AnimatePresence>
                </div>

                {/* Links Row + Custom arrows */}
                <div className="pt-6 border-t border-slate-100 flex items-center justify-between flex-wrap gap-4">
                  <div className="flex items-center gap-3">
                    {currentProject.live_url && currentProject.live_url !== '#' && (
                      <a
                        href={currentProject.live_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 bg-slate-900 hover:bg-slate-800 text-white text-[10px] font-bold uppercase tracking-widest px-5 py-3 rounded-full transition-colors shadow-sm"
                      >
                        <span>Demo Link</span>
                        <ExternalLink className="w-3.5 h-3.5" />
                      </a>
                    )}
                    {currentProject.github_url && currentProject.github_url !== '#' && (
                      <a
                        href={currentProject.github_url}
                        target="_blank"
                        rel="noreferrer"
                        className="inline-flex items-center gap-2 text-slate-900 bg-white border border-slate-200 hover:bg-slate-50 text-[10px] font-bold uppercase tracking-widest px-5 py-3 rounded-full transition-colors cursor-pointer"
                      >
                        <Github className="w-3.5 h-3.5" />
                        <span>Repository</span>
                      </a>
                    )}
                  </div>

                  {/* Progress slide count and controllers */}
                  <div className="flex items-center gap-4">
                    <span className="font-mono text-[10px] font-bold uppercase tracking-widest text-[#64748b] select-none">
                      {String(currentIndex + 1).padStart(2, '0')} / {String(filteredProjects.length).padStart(2, '0')}
                    </span>
                    <div className="flex items-center gap-1.5">
                      <button
                        onClick={handlePrev}
                        className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-350 text-slate-600 rounded-full transition-all cursor-pointer"
                        aria-label="Previous Project"
                      >
                        <ChevronLeft className="w-4 h-4" />
                      </button>
                      <button
                        onClick={handleNext}
                        className="p-2.5 bg-white hover:bg-slate-50 border border-slate-200 hover:border-slate-350 text-slate-600 rounded-full transition-all cursor-pointer"
                        aria-label="Next Project"
                      >
                        <ChevronRight className="w-4 h-4" />
                      </button>
                    </div>
                  </div>
                </div>

              </div>

            </div>

          </div>
        ) : (
          <div className="bg-white border border-slate-200 rounded-[2.5rem] p-16 text-center shadow-xs">
            <p className="text-slate-400 italic font-medium">No projects found with current tags matching filters.</p>
          </div>
        )}

      </div>
    </section>
  );
}
