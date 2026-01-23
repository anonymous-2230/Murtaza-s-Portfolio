
import React from 'react';
import { Award, Trophy, Star } from 'lucide-react';

const About: React.FC = () => {
  return (
    <section id="about" className="py-24 px-6 md:px-12 lg:px-24 scroll-mt-24">
      <div className="reveal grid grid-cols-1 lg:grid-cols-2 gap-16 items-center max-w-7xl mx-auto">
        {/* Bio Content First */}
        <div className="space-y-8 order-2 lg:order-1">
          <div>
            <span className="mono text-[#8a2be2] uppercase tracking-widest text-sm">Introduction</span>
            <h2 className="text-4xl md:text-5xl font-bold mt-2">About <span className="text-[#00f2ff]">Me</span></h2>
          </div>
          
          <div className="space-y-4 text-gray-400 leading-relaxed text-lg text-justify">
            <p>
              I am a highly motivated and creative Digital Creator, Web Developer, and UI/UX Designer driven by a vision to build next-generation applications that genuinely guide and uplift people. My goal is to bridge the gap between complex technology and meaningful self-improvement, helping individuals face every day with confidence and clarity.
            </p>
            <p>
              I believe in the power of "Digital Wellness"—creating platforms that offer practical, step-by-step advice for navigating life’s hurdles. Currently, I am channeling this vision into my own startup, <strong>Horoguide</strong>, while pursuing my BS in Information Technology at the University of Punjab.
            </p>
          </div>

          <div className="glass p-6 rounded-2xl border-l-4 border-[#00f2ff] relative overflow-hidden group">
            <div className="absolute top-0 right-0 p-4 opacity-10 group-hover:scale-110 transition-transform">
              <Trophy className="w-20 h-20" />
            </div>
            <div className="flex items-center gap-4 mb-2">
              <Award className="text-[#00f2ff] w-6 h-6" />
              <h3 className="font-bold text-xl text-white">National STEM Champion</h3>
            </div>
            <p className="text-sm text-gray-400">
              Won <strong>1st Position</strong> in the National STEM Competition 2024 (Islamabad) in the Computer Science category. My team and I developed a hand gesture recognition system that controls cursors through human actions.
            </p>
          </div>

          <div className="grid grid-cols-2 gap-4">
            <div className="glass p-4 rounded-lg">
              <p className="text-white font-bold text-xl">#1</p>
              <p className="text-gray-500 text-xs mono uppercase">STEM Rank (CS)</p>
            </div>
            <div className="glass p-4 rounded-lg">
              <p className="text-white font-bold text-xl">2026</p>
              <p className="text-gray-500 text-xs mono uppercase">Horoguide MVP Target</p>
            </div>
          </div>
        </div>

        {/* Visual Element Second */}
        <div className="relative group order-1 lg:order-2">
          <div className="absolute -inset-4 bg-gradient-to-tr from-[#8a2be2] to-[#00f2ff] opacity-20 group-hover:opacity-40 rounded-2xl blur-2xl transition duration-700"></div>
          <div className="relative glass p-2 rounded-2xl overflow-hidden shadow-2xl">
            <img 
              src="https://images.unsplash.com/photo-1498050108023-c5249f4df085?q=80&w=800&auto=format&fit=crop" 
              alt="Developer Innovation" 
              className="w-full aspect-square object-cover rounded-xl grayscale hover:grayscale-0 transition-all duration-700"
            />
          </div>
          {/* Status Badge */}
          <div className="absolute -bottom-6 -left-6 glass p-6 rounded-2xl neon-purple animate-pulse">
            <div className="flex items-center gap-2">
              <Star className="w-5 h-5 text-[#8a2be2] fill-[#8a2be2]" />
              <span className="mono text-lg font-bold text-white tracking-tighter">INNOVATOR</span>
            </div>
            <p className="text-[10px] uppercase tracking-tighter text-gray-400">Recognized Excellence</p>
          </div>
        </div>
      </div>
    </section>
  );
};

export default About;
