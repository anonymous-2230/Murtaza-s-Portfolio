
import React from 'react';
import { Github, Facebook, Linkedin, Twitter, Phone } from 'lucide-react';

const Footer: React.FC = () => {
  return (
    <footer className="py-12 px-6 border-t border-white/10 glass">
      <div className="max-w-7xl mx-auto flex flex-col md:flex-row items-center justify-between gap-8">
        <div className="text-2xl font-bold tracking-tighter">
          <span className="text-[#8a2be2]">M</span>URTAZA<span className="text-[#00f2ff]">R</span>AZA
        </div>

        <div className="text-gray-500 mono text-[10px] md:text-xs uppercase tracking-[0.2em] text-center">
          Innovator, Developer & Founder &copy; 2024
        </div>

        <div className="flex items-center gap-6">
          <SocialLink 
            href="https://wa.me/+923091070382" 
            icon={<Phone className="w-5 h-5" />} 
            label="WhatsApp"
          />
          <SocialLink 
            href="https://www.facebook.com/share/1BC4GMJ8Ma/" 
            icon={<Facebook className="w-5 h-5" />} 
          />
          <SocialLink href="#" icon={<Twitter className="w-5 h-5" />} />
          <SocialLink href="#" icon={<Linkedin className="w-5 h-5" />} />
          <SocialLink href="#" icon={<Github className="w-5 h-5" />} />
        </div>
      </div>
    </footer>
  );
};

const SocialLink: React.FC<{ href: string; icon: React.ReactNode; label?: string }> = ({ href, icon, label }) => (
  <a 
    href={href} 
    target="_blank"
    rel="noreferrer"
    className="group relative text-gray-400 hover:text-[#00f2ff] transition-all hover:scale-110 p-2"
    aria-label={label}
  >
    {icon}
    {label && (
      <span className="absolute -top-10 left-1/2 -translate-x-1/2 px-2 py-1 bg-[#00f2ff] text-[#080808] text-[10px] font-bold rounded opacity-0 group-hover:opacity-100 transition-opacity pointer-events-none whitespace-nowrap">
        {label}
      </span>
    )}
  </a>
);

export default Footer;
