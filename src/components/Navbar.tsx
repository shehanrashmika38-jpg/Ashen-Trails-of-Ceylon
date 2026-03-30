import { Link, useLocation } from 'react-router-dom';
import { Menu, X } from 'lucide-react';
import { useState, useEffect } from 'react';
import { cn } from '../lib/utils';
import { motion, AnimatePresence } from 'motion/react';

export default function Navbar() {
  const [isOpen, setIsOpen] = useState(false);
  const [scrolled, setScrolled] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => setScrolled(window.scrollY > 50);
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navLinks = [
    { name: 'Tours', path: '/' },
    { name: 'Destinations', path: '/destinations' },
    { name: 'About', path: '/about' },
    { name: 'Gallery', path: '/gallery' },
  ];

  return (
    <nav className={cn(
      "fixed top-0 z-50 w-full border-b border-outline-variant/20 transition-all duration-300",
      scrolled ? "glass-nav py-3" : "bg-transparent py-5"
    )}>
      <div className="mx-auto flex max-w-[1440px] items-center justify-between px-6 lg:px-20">
        <Link to="/" className="flex items-center gap-3 group">
          <div className="text-primary h-8 w-8 transition-transform group-hover:scale-110">
            <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
              <path d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z"></path>
            </svg>
          </div>
          <span className={cn(
            "font-headline text-lg font-black tracking-tight transition-colors",
            scrolled ? "text-primary" : "text-white"
          )}>
            Ashen Trails of Ceylon
          </span>
        </Link>

        {/* Desktop Nav */}
        <div className="hidden items-center gap-10 lg:flex">
          {navLinks.map((link) => (
            <Link
              key={link.name}
              to={link.path}
              className={cn(
                "font-label text-sm font-bold uppercase tracking-widest transition-colors hover:text-primary-fixed-dim",
                location.pathname === link.path 
                  ? (scrolled ? "text-primary border-b-2 border-primary" : "text-white border-b-2 border-white")
                  : (scrolled ? "text-on-surface" : "text-white/80")
              )}
            >
              {link.name}
            </Link>
          ))}
          <button className="bg-primary text-on-primary rounded-lg px-6 py-2.5 font-label text-sm font-bold transition-all hover:scale-105 active:scale-95">
            Plan Your Journey
          </button>
        </div>

        {/* Mobile Toggle */}
        <button 
          className={cn("lg:hidden", scrolled ? "text-primary" : "text-white")}
          onClick={() => setIsOpen(!isOpen)}
        >
          {isOpen ? <X size={28} /> : <Menu size={28} />}
        </button>
      </div>

      {/* Mobile Menu */}
      <AnimatePresence>
        {isOpen && (
          <motion.div
            initial={{ opacity: 0, y: -20 }}
            animate={{ opacity: 1, y: 0 }}
            exit={{ opacity: 0, y: -20 }}
            className="absolute top-full left-0 w-full bg-surface border-b border-outline-variant/20 p-6 lg:hidden"
          >
            <div className="flex flex-col gap-6">
              {navLinks.map((link) => (
                <Link
                  key={link.name}
                  to={link.path}
                  onClick={() => setIsOpen(false)}
                  className="font-label text-lg font-bold uppercase tracking-widest text-primary"
                >
                  {link.name}
                </Link>
              ))}
              <button className="bg-primary text-on-primary rounded-lg py-4 font-label text-base font-bold">
                Plan Your Journey
              </button>
            </div>
          </motion.div>
        )}
      </AnimatePresence>
    </nav>
  );
}
