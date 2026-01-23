
import React from 'react';
import { Link } from 'react-router-dom';
import { ExternalLink, Globe, Sparkles, Hand, ArrowRight } from 'lucide-react';

const projectList = [
  {
    title: 'Horoguide',
    category: 'Startup / Digital Wellness',
    image: 'https://images.unsplash.com/photo-1419242902214-272b3f66ee7a?q=80&w=1200&auto=format&fit=crop',
    tags: ['AI-Chatbot', 'Astrology', 'Gen Z', 'Wellness'],
    desc: 'An innovative horoscope platform blending astrology with self-improvement. Features include personalized AI guidance, mood-based music, and exercises. MVP completion targeted for May 20, 2026.',
    featured: true,
    icon: <Sparkles className="w-5 h-5 text-[#00f2ff]" />
  },
  {
    title: 'GestureSync Cursor',
    category: 'Award-Winning STEM Project',
    image: 'https://images.unsplash.com/photo-1531746790731-6c087fecd65a?q=80&w=800&auto=format&fit=crop',
    tags: ['Computer Science', 'Hand Recognition', 'Python', 'AI'],
    desc: 'Won 1st Position in National STEM Competition 2024. A system enabling users to control their computer cursor using hand gestures, revolutionizing human-computer interaction.',
    featured: false,
    icon: <Hand className="w-5 h-5 text-[#8a2be2]" />
  },
  {
    title: 'Guidance Engine',
    category: 'MVP Module',
    image: 'https://images.unsplash.com/photo-1550751827-4bd374c3f58b?q=80&w=800&auto=format&fit=crop',
    tags: ['Algorithms', 'Personalization', 'Wellness'],
    desc: 'The core logic behind Horoguide, delivering uniquely tailored guidance based on birth date, time, and location rather than generic zodiac advice.',
    featured: false,
    icon: <Sparkles className="w-5 h-5 text-pink-500" />
  }
];

const Projects: React.FC = () => {
  return (
    <section className="py-12 px-6 md:px-12 lg:px-24 min-h-[60vh]">
      <div className="reveal max-w-7xl mx-auto active">
        <div className="flex flex-col md:flex-row md:items-end justify-between mb-16 gap-6">
          <div>
            <span className="mono text-[#8a2be2] text-sm uppercase tracking-widest">Innovation Lab</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">Active <span className="text-[#00f2ff]">Developments</span></h2>
          </div>
          <p className="max-w-md text-gray-400">
            Current focuses include a next-generation wellness startup and award-winning research in human-machine interaction.
          </p>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
          {projectList.map((project, idx) => (
            <div key={idx} className={`group relative overflow-hidden rounded-3xl glass transition-all duration-500 hover:neon-purple ${project.featured ? 'md:col-span-2 lg:col-span-2' : ''}`}>
              {/* Image Container */}
              <div className="aspect-video overflow-hidden">
                <img 
                  src={project.image} 
                  alt={project.title} 
                  className="w-full h-full object-cover grayscale group-hover:grayscale-0 group-hover:scale-105 transition-all duration-700 opacity-60 group-hover:opacity-100"
                />
              </div>

              {/* Overlay Content */}
              <div className="absolute inset-0 bg-black/90 opacity-0 group-hover:opacity-100 transition-opacity duration-500 flex flex-col justify-end p-8 translate-y-4 group-hover:translate-y-0 transition-transform">
                <div className="mb-4">
                  <div className="flex items-center gap-2 mb-1">
                    {project.icon}
                    <span className="mono text-[#00f2ff] text-xs uppercase tracking-widest">{project.category}</span>
                  </div>
                  <h3 className="text-3xl font-bold text-white">{project.title}</h3>
                </div>
                
                <p className="text-gray-300 text-sm mb-6 leading-relaxed">{project.desc}</p>

                <div className="flex flex-wrap gap-2 mb-8">
                  {project.tags.map((tag, tIdx) => (
                    <span key={tIdx} className="px-3 py-1 rounded-full bg-white/10 text-[10px] mono text-gray-300">
                      {tag}
                    </span>
                  ))}
                </div>

                <div className="flex items-center gap-4">
                  <Link to="/contact" className="flex items-center gap-2 px-6 py-2 bg-[#8a2be2] text-white rounded-lg font-medium hover:bg-[#8a2be2]/80 transition-all">
                    Details <ArrowRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>

              {/* Static Info */}
              <div className="p-6 bg-[#080808]/50 group-hover:opacity-0 transition-opacity flex justify-between items-center border-t border-white/5">
                 <div>
                   <h3 className="text-xl font-bold">{project.title}</h3>
                   <p className="text-[10px] text-gray-500 mono mt-1">{project.category}</p>
                 </div>
                 {project.icon}
              </div>
            </div>
          ))}
        </div>

        <div className="mt-20 p-8 glass rounded-3xl border border-[#00f2ff]/20 flex flex-col md:flex-row items-center justify-between gap-8">
          <div className="flex items-center gap-6">
            <div className="p-4 glass rounded-full neon-cyan animate-pulse">
              <Sparkles className="w-8 h-8 text-[#00f2ff]" />
            </div>
            <div>
              <h4 className="text-2xl font-bold">Interested in the Horoguide MVP?</h4>
              <p className="text-gray-400 text-sm">Follow the journey as we build the future of digital guidance.</p>
            </div>
          </div>
          <Link 
            to="/contact" 
            className="px-8 py-3 bg-gradient-to-r from-[#8a2be2] to-[#00f2ff] text-white font-bold rounded-xl transition-all hover:scale-105 hover:shadow-[0_0_20px_rgba(0,242,255,0.4)] text-center"
          >
            Join Waitlist
          </Link>
        </div>
      </div>
    </section>
  );
};

export default Projects;
