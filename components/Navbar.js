import React, { useState } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowUpRight, Settings } from 'lucide-react';

export default function Navbar({ isDark, toggleTheme }) {
  const [isOpen, setIsOpen] = useState(false);
  const location = useLocation();

  const links = [
    { name: 'Collections', path: '/services' },
    { name: 'Lookbook', path: '/case-studies' },
    { name: 'Heritage', path: '/about' },
    { name: 'Salon', path: '/contact' },
  ];

  const isActive = (path) => location.pathname === path;

  return (
    <header className="sticky top-0 z-50 bg-[#0e0d0b]/90 backdrop-blur-md border-b border-[#262420]">
      <div className="max-w-7xl mx-auto px-6 h-20 flex items-center justify-between">
        <Link to="/" className="group flex items-center gap-2">
          <span className="text-2xl font-serif font-black tracking-tighter uppercase text-white group-hover:text-[#c5a880] transition-colors">
            Sartorial<span className="text-[#c5a880]">.</span>
          </span>
          <span className="hidden sm:inline-block text-xs uppercase tracking-widest text-neutral-500 border-l border-[#262420] pl-2">
            New York
          </span>
        </Link>

        <nav className="hidden md:flex items-center gap-8">
          {links.map((link) => (
            <Link
              key={link.path}
              to={link.path}
              className={`text-sm uppercase tracking-wider transition-colors ${
                isActive(link.path)
                  ? 'text-[#c5a880] font-bold'
                  : 'text-neutral-400 hover:text-white'
              }`}
            >
              {link.name}
            </Link>
          ))}
        </nav>

        <div className="hidden md:flex items-center gap-4">
          <Link
            to="/contact"
            className="inline-flex items-center gap-2 bg-[#c5a880] hover:bg-[#b0936c] text-black px-5 py-2.5 text-xs font-bold uppercase tracking-widest transition-all"
          >
            Book Fitting <ArrowUpRight className="w-4 h-4" />
          </Link>
          {/* Theme toggle button */}
          <button
            onClick={toggleTheme}
            aria-label="Toggle Theme"
            className="flex items-center justify-center w-10 h-10 bg-[#171614] border border-[#2a2722] text-[#c5a880] hover:bg-[#262420] transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>

        <button
          onClick={() => setIsOpen(!isOpen)}
          aria-label="Toggle Menu"
          className="md:hidden text-white p-2 hover:bg-[#171614] transition-colors"
        >
          {isOpen ? <X className="w-6 h-6" /> : <Menu className="w-6 h-6" />}
        </button>
      </div>

        {isOpen && (
          <div className="md:hidden bg-[#0e0d0b] border-b border-[#262420] px-6 py-8">
            <div className="flex flex-col gap-6">
              {links.map((link) => (
                <Link
                  key={link.path}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className={`text-xl font-bold uppercase tracking-wider ${
                    isActive(link.path) ? 'text-[#c5a880]' : 'text-neutral-300'
                  }`}
                >
                  {link.name}
                </Link>
              ))}
              <Link
                to="/contact"
                onClick={() => setIsOpen(false)}
                className="inline-flex justify-center items-center gap-2 bg-[#c5a880] text-black px-6 py-4 text-sm font-bold uppercase tracking-widest"
              >
                Book Fitting <ArrowUpRight className="w-4 h-4" />
              </Link>
              {/* Mobile theme toggle */}
              <button
                onClick={toggleTheme}
                aria-label="Toggle Theme"
                className="flex items-center justify-center w-10 h-10 bg-[#171614] border border-[#2a2722] text-[#c5a880] hover:bg-[#262420] transition-colors mx-auto"
              >
                <Settings className="w-5 h-5" />
              </button>
            </div>
          </div>
        )}
    </header>
  );
}
