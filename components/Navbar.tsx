'use client';

import { useState, useEffect } from 'react';
import { Menu, X } from 'lucide-react';

export default function Navbar() {
  const [scrolled, setScrolled] = useState(false);
  const [menuOpen, setMenuOpen] = useState(false);

  useEffect(() => {
    const onScroll = () => setScrolled(window.scrollY > 20);
    window.addEventListener('scroll', onScroll);
    return () => window.removeEventListener('scroll', onScroll);
  }, []);

  const links = [
    { label: 'Features', href: '#features' },
    { label: 'How It Works', href: '#how-it-works' },
    { label: 'Rewards', href: '#rewards' },
    { label: 'Testimonials', href: '#testimonials' },
  ];

  return (
    <nav
      className={`fixed top-0 left-0 right-0 z-50 transition-all duration-300 ${
        scrolled ? 'bg-white/95 backdrop-blur-sm shadow-sm' : 'bg-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex items-center justify-between h-18 py-4">
          <a href="#" className="flex items-center">
            <img src="/bantu.png" alt="Bantu Bloom" className="h-8 w-auto" />
          </a>

          <div className="hidden md:flex items-center gap-8">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className={`text-sm font-medium transition-colors duration-200 ${
                  scrolled
                    ? 'text-slate-bloom hover:text-coral-500'
                    : 'text-white/90 hover:text-white'
                }`}
              >
                {link.label}
              </a>
            ))}
          </div>

          <div className="hidden md:flex items-center gap-3">
            <a
              href="#"
              className={`text-sm font-medium px-4 py-2 rounded-lg transition-colors duration-200 ${
                scrolled
                  ? 'text-slate-bloom hover:text-coral-500'
                  : 'text-white/90 hover:text-white'
              }`}
            >
              Log In
            </a>
            <a
              href="#cta"
              className="text-sm font-semibold px-5 py-2.5 bg-coral-500 text-white rounded-lg hover:bg-coral-600 transition-colors duration-200 shadow-sm"
            >
              Request a Demo
            </a>
          </div>

          <button
            className={`md:hidden p-2 rounded-lg ${scrolled ? 'text-slate-bloom' : 'text-white'}`}
            onClick={() => setMenuOpen(!menuOpen)}
          >
            {menuOpen ? <X size={22} /> : <Menu size={22} />}
          </button>
        </div>
      </div>

      {menuOpen && (
        <div className="md:hidden bg-white border-t border-gray-100 shadow-lg">
          <div className="px-4 py-4 space-y-1">
            {links.map((link) => (
              <a
                key={link.label}
                href={link.href}
                className="block px-3 py-2.5 text-sm font-medium text-slate-bloom hover:text-coral-500 hover:bg-gray-50 rounded-lg transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                {link.label}
              </a>
            ))}
            <div className="pt-3 border-t border-gray-100 flex flex-col gap-2">
              <a
                href="#"
                className="block px-3 py-2.5 text-sm font-medium text-slate-bloom text-center border border-gray-200 rounded-lg hover:bg-gray-50 transition-colors"
              >
                Log In
              </a>
              <a
                href="#cta"
                className="block px-3 py-2.5 text-sm font-semibold text-white text-center bg-coral-500 rounded-lg hover:bg-coral-600 transition-colors"
                onClick={() => setMenuOpen(false)}
              >
                Request a Demo
              </a>
            </div>
          </div>
        </div>
      )}
    </nav>
  );
}
