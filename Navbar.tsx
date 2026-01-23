
import React, { useState, useEffect } from 'react';
import { NavLink as RouterLink, Link } from 'react-router-dom';
import { Menu, X } from 'lucide-react';

const Navbar: React.FC = () => {
  const [isOpen, setIsOpen] = useState(false);

  // Prevent scrolling when mobile menu is open
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = 'unset';
    }
    return () => {
      document.body.style.overflow = 'unset';
    };
  }, [isOpen]);

  const toggleMenu = () => setIsOpen(!isOpen);
  const closeMenu = () => setIsOpen(false);

  return (
    <nav className="fixed top-0 left-0 right-0 z-[100] glass px-6 md:px-12 py-4 flex items-center justify-between">
      {/* Brand Logo */}
      <Link 
        to="/" 
        onClick={closeMenu}
        className="text-xl md:text-2xl font-bold tracking-tighter hover:opacity-80 transition-opacity z-[210] relative"
      >
        <span className="text-[#8a2be2]">M</span>URTAZA<span className="text-[#00f2ff]">R</span>AZA
      </Link>
      
      {/* Desktop Menu */}
      <div className="hidden md:flex items-center gap-8 font-medium">
        <NavLink to="/">Home</NavLink>
        <NavLink to="/about">About</NavLink>
        <NavLink to="/skills">Skills</NavLink>
        <NavLink to="/projects">Projects</NavLink>
        <Link 
          to="/contact" 
          className="px-6 py-2 rounded-full border border-[#00f2ff] text-[#00f2ff] text-sm hover:bg-[#00f2ff] hover:text-[#080808] transition-all duration-300 neon-cyan font-bold"
        >
          Connect
        </Link>
      </div>

      {/* Mobile Toggle Button */}
      <button 
        onClick={toggleMenu}
        className="md:hidden z-[210] p-2 text-white hover:text-[#00f2ff] transition-colors focus:outline-none"
        aria-label="Toggle Menu"
      >
        {isOpen ? <X className="w-8 h-8" /> : <Menu className="w-8 h-8" />}
      </button>

      {/* Mobile Menu Overlay */}
      <div 
        className={`fixed inset-0 bg-[#080808]/fb transition-all duration-500 md:hidden z-[200] overflow-y-auto flex flex-col items-center py-20 ${
          isOpen ? 'opacity-100 translate-y-0' : 'opacity-0 -translate-y-full pointer-events-none'
        }`}
      >
        {/* Centered Content Wrapper */}
        <div className="flex-grow flex flex-col items-center justify-center w-full max-w-sm px-8 gap-6">
          <MobileNavLink to="/" onClick={closeMenu}>Home</MobileNavLink>
          <MobileNavLink to="/about" onClick={closeMenu}>About</MobileNavLink>
          <MobileNavLink to="/skills" onClick={closeMenu}>Skills</MobileNavLink>
          <MobileNavLink to="/projects" onClick={closeMenu}>Projects</MobileNavLink>
          
          <Link 
            to="/contact" 
            onClick={closeMenu}
            className="w-full py-4 rounded-full border-2 border-[#00f2ff] text-[#00f2ff] text-center text-base hover:bg-[#00f2ff] hover:text-[#080808] transition-all duration-300 neon-cyan font-bold uppercase tracking-[0.2em] mt-2"
          >
            Connect
          </Link>
        </div>
        
        {/* Subtle decorative identifier */}
        <div className="mt-auto pt-10 text-gray-800 mono text-[9px] tracking-[0.6em] uppercase select-none opacity-50">
          Navigation Terminal
        </div>
      </div>
    </nav>
  );
};

const NavLink: React.FC<{ to: string; children: React.ReactNode }> = ({ to, children }) => (
  <RouterLink
    to={to}
    className={({ isActive }) => `
      relative group py-2 text-sm uppercase tracking-widest transition-colors mono
      ${isActive ? 'text-white' : 'text-gray-400 hover:text-white'}
    `}
  >
    {({ isActive }) => (
      <>
        {children}
        <span className={`absolute bottom-0 left-1/2 -translate-x-1/2 h-0.5 bg-gradient-to-r from-[#8a2be2] to-[#00f2ff] transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
      </>
    )}
  </RouterLink>
);

const MobileNavLink: React.FC<{ to: string; onClick: () => void; children: React.ReactNode }> = ({ to, onClick, children }) => (
  <RouterLink
    to={to}
    onClick={onClick}
    className={({ isActive }) => `
      text-xl uppercase tracking-[0.25em] font-bold transition-all duration-300 mono py-4 w-full flex flex-col items-center
      ${isActive ? 'text-[#00f2ff]' : 'text-gray-400 hover:text-white'}
    `}
  >
    {({ isActive }) => (
      <>
        {children}
        <span className={`h-[1px] mt-1 bg-[#00f2ff] transition-all duration-500 ${isActive ? 'w-12 opacity-100' : 'w-0 opacity-0'}`}></span>
      </>
    )}
  </RouterLink>
);

export default Navbar;
