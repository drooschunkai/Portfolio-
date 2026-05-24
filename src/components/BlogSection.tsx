import { useState } from 'react';
import { BlogPost } from '../types';
import { BookOpen, Calendar, ArrowLeft, Clock, Share2 } from 'lucide-react';
import { motion, AnimatePresence } from 'motion/react';

interface BlogSectionProps {
  blogs: BlogPost[];
}

export default function BlogSection({ blogs }: BlogSectionProps) {
  const [selectedBlog, setSelectedBlog] = useState<BlogPost | null>(null);

  // Formatter for date
  const formatDate = (dateStr: string) => {
    try {
      const date = new Date(dateStr + 'T00:00:00');
      return date.toLocaleDateString('en-US', { day: 'numeric', month: 'short', year: 'numeric' });
    } catch {
      return dateStr;
    }
  };

  // Helper Custom Markdown Parser to avoid dependency breakage in React 19
  const renderMarkdown = (text: string) => {
    if (!text) return null;
    const lines = text.split('\n');
    let inList = false;
    let listItems: string[] = [];

    return lines.map((line, idx) => {
      // Empty line handling
      if (line.trim() === '') {
        if (inList) {
          inList = false;
          const items = [...listItems];
          listItems = [];
          return (
            <ul key={`ul-${idx}`} className="list-disc pl-5 mb-4 space-y-1.5 text-zinc-600">
              {items.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
          );
        }
        return <div key={`empty-${idx}`} className="h-4" />;
      }

      // Headers
      if (line.startsWith('## ')) {
        return <h3 key={idx} className="text-xl font-bold text-slate-900 mt-8 mb-4 border-b border-slate-200 pb-1.5">{line.substring(3)}</h3>;
      }
      if (line.startsWith('### ')) {
        return <h4 key={idx} className="text-lg font-bold text-slate-900 mt-6 mb-3">{line.substring(4)}</h4>;
      }

      // Code blocks (simple markup)
      if (line.startsWith('```')) {
        return null; // hide tags
      }

      // List Items
      if (line.startsWith('* ') || line.startsWith('- ')) {
        inList = true;
        listItems.push(line.substring(2));
        return null;
      }

      // Normal paragraph
      if (inList) {
        inList = false;
        const items = [...listItems];
        listItems = [];
        return (
          <div key={`p-list-break-${idx}`}>
            <ul className="list-disc pl-5 mb-4 space-y-1.5 text-slate-600">
              {items.map((it, i) => <li key={i}>{it}</li>)}
            </ul>
            <p className="text-slate-600 leading-relaxed text-base mb-4">{line}</p>
          </div>
        );
      }

      // If code-like segment
      const isCode = line.includes('const ') || line.includes('function ') || line.includes('import ') || line.includes('setSelected');
      if (isCode) {
        return (
          <pre key={idx} className="bg-slate-950 text-slate-350 p-4 rounded-xl font-mono text-xs overflow-x-auto my-4 border border-slate-800 shadow-inner">
            <code>{line}</code>
          </pre>
        );
      }

      return <p key={idx} className="text-slate-600 leading-relaxed text-base mb-4">{line}</p>;
    });
  };

  return (
    <section id="blogs" className="py-20 bg-white border-b border-slate-200">
      <div className="max-w-6xl mx-auto px-6">
        
        {/* Title Block */}
        <div className="mb-14">
          <span className="inline-flex items-center px-3 py-1 rounded-full bg-blue-50 text-blue-600 text-[10px] font-bold uppercase tracking-wider mb-4 border border-blue-100">
            Published Insights
          </span>
          <h2 className="text-4xl font-extrabold tracking-tight text-slate-900 mt-3 font-sans leading-[1.1]">
            Articles & Technical Writing
          </h2>
        </div>

        {/* Catalog Grid */}
        <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
          {blogs.map((blog, idx) => (
            <motion.div
              key={blog.id}
              initial={{ opacity: 0, y: 15 }}
              whileInView={{ opacity: 1, y: 0 }}
              viewport={{ once: true }}
              transition={{ delay: idx * 0.1 }}
              className="group flex flex-col bg-white border border-slate-200 hover:border-slate-300 rounded-[2.5rem] overflow-hidden shadow-sm hover:shadow-md cursor-pointer transition-all duration-300"
              onClick={() => setSelectedBlog(blog)}
            >
              {/* Cover Image */}
              <div className="h-48 overflow-hidden relative border-b border-slate-200">
                <img
                  src={blog.cover_image}
                  alt={blog.title}
                  className="w-full h-full object-cover group-hover:scale-103 transition-transform duration-505"
                  referrerPolicy="no-referrer"
                />
              </div>

              {/* Card Meta */}
              <div className="p-8 flex-1 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-wider text-slate-400 mb-3.5">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-500" />
                      {formatDate(blog.published_at)}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <Clock className="w-3.5 h-3.5 text-blue-500" />
                      5 Min Read
                    </span>
                  </div>

                  <h3 className="text-xl font-bold text-slate-900 group-hover:text-blue-600 transition-colors mb-2.5 line-clamp-2">
                    {blog.title}
                  </h3>
                  
                  <p className="text-slate-550 text-sm leading-relaxed mb-4 line-clamp-3">
                    {blog.brief}
                  </p>
                </div>

                {/* Tags footer */}
                <div className="flex flex-wrap gap-1.5 pt-4 border-t border-slate-100">
                  {blog.tags.map((tag) => (
                    <span
                      key={tag}
                      className="text-[9px] font-bold uppercase tracking-widest bg-slate-50 border border-slate-150 text-slate-500 px-2.5 py-1 rounded-lg"
                    >
                      {tag}
                    </span>
                  ))}
                </div>

              </div>
            </motion.div>
          ))}
        </div>

        {/* Blog Post Details Modal - Overlay Reader */}
        <AnimatePresence>
          {selectedBlog && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="fixed inset-0 bg-black/40 z-50 backdrop-blur-xs flex items-center justify-end"
            >
              <motion.div
                initial={{ x: '100%' }}
                animate={{ x: 0 }}
                exit={{ x: '100%' }}
                transition={{ type: 'spring', damping: 25, stiffness: 200 }}
                className="w-full max-w-2xl h-full bg-white shadow-2xl flex flex-col overflow-hidden"
              >
                
                {/* Fixed Top Nav Bar */}
                <div className="border-b border-slate-200 px-6 py-4 flex items-center justify-between bg-white/95 backdrop-blur-md sticky top-0 z-10">
                  <button
                    onClick={() => setSelectedBlog(null)}
                    className="inline-flex items-center gap-2 text-slate-500 hover:text-slate-800 text-[10px] font-bold uppercase tracking-wider transition-colors cursor-pointer group"
                  >
                    <ArrowLeft className="w-4 h-4 group-hover:-translate-x-0.5 transition-transform" />
                    <span>Back to Articles</span>
                  </button>
                  
                  <div className="flex items-center gap-2">
                    <button 
                      onClick={() => {
                        navigator.clipboard.writeText(window.location.href);
                        alert('Link copied to clipboard!');
                      }}
                      className="p-2 text-slate-400 hover:text-slate-600 hover:bg-slate-50 rounded-xl transition-colors cursor-pointer"
                      title="Share Article"
                    >
                      <Share2 className="w-4 h-4" />
                    </button>
                  </div>
                </div>

                {/* Scrollable Reader */}
                <div className="flex-1 overflow-y-auto px-6 sm:px-10 py-8">
                  {/* Banner Image */}
                  <div className="h-64 sm:h-80 rounded-[2rem] overflow-hidden mb-8 border border-slate-200 shadow-2xs">
                    <img
                      src={selectedBlog.cover_image}
                      alt={selectedBlog.title}
                      className="w-full h-full object-cover"
                      referrerPolicy="no-referrer"
                    />
                  </div>

                  {/* Publication details */}
                  <div className="flex items-center gap-3 text-[10px] font-bold uppercase tracking-widest text-[#64748b] mb-4">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-3.5 h-3.5 text-blue-600" />
                      {formatDate(selectedBlog.published_at)}
                    </span>
                    <span>•</span>
                    <span className="flex items-center gap-1">
                      <BookOpen className="w-3.5 h-3.5 text-blue-600" />
                      Technical Article
                    </span>
                  </div>

                  {/* Headline */}
                  <h1 className="text-3xl font-extrabold text-slate-900 mb-6 tracking-tight font-sans leading-[1.15]">
                    {selectedBlog.title}
                  </h1>

                  {/* Highlights Card */}
                  <div className="bg-blue-50/50 border border-blue-100 rounded-2xl p-6 mb-8">
                    <p className="text-slate-600 text-sm leading-relaxed italic">
                      "{selectedBlog.brief}"
                    </p>
                  </div>

                  {/* Styled Articles Body Content */}
                  <div className="prose max-w-none text-slate-700">
                    {renderMarkdown(selectedBlog.content)}
                  </div>

                  {/* Tags */}
                  <div className="mt-12 pt-8 border-t border-slate-200 flex items-center gap-2 flex-wrap mb-10">
                    <span className="text-[10px] font-bold uppercase tracking-widest text-slate-400 mr-2">Tagged:</span>
                    {selectedBlog.tags.map((tag) => (
                      <span
                        key={tag}
                        className="text-[9px] font-bold uppercase tracking-widest bg-slate-50 border border-slate-150 text-slate-550 px-3 py-1.5 rounded-lg"
                      >
                        #{tag}
                      </span>
                    ))}
                  </div>

                </div>

              </motion.div>
            </motion.div>
          )}
        </AnimatePresence>

      </div>
    </section>
  );
}
