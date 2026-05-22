import React, { useState, useEffect } from 'react';
import { Link, useLocation } from 'react-router-dom';
import { Menu, X, ArrowRight, Instagram } from 'lucide-react';

const NavLink: React.FC<{ to: string; children: React.ReactNode; onClick?: () => void }> = ({ to, children, onClick }) => {
  const location = useLocation();
  const isActive = location.pathname === to;
  
  return (
    <Link
      to={to}
      onClick={onClick}
      className={`text-sm tracking-wide transition-all duration-300 relative group ${
        isActive ? 'text-primary' : 'text-secondary hover:text-primary'
      }`}
    >
      {children}
      <span className={`absolute -bottom-1 left-0 h-[1px] bg-primary transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
    </Link>
  );
};

export const Layout: React.FC<{ children: React.ReactNode }> = ({ children }) => {
  const [isScrolled, setIsScrolled] = useState(false);
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();

  useEffect(() => {
    const handleScroll = () => {
      setIsScrolled(window.scrollY > 50);
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  useEffect(() => {
    setIsMobileMenuOpen(false);
    window.scrollTo(0, 0);
  }, [location]);

  return (
    <div className="flex flex-col min-h-screen bg-surface selection:bg-accent selection:text-white">
      {/* Navigation */}
      <header
        className={`fixed top-0 w-full z-50 transition-all duration-700 border-b ${
          isScrolled || isMobileMenuOpen 
            ? 'bg-surface/95 backdrop-blur-md border-primary/5 py-4' 
            : 'bg-transparent border-transparent py-8'
        }`}
      >
        <div className="container px-6 md:px-12 flex justify-between items-center max-w-[1600px] mx-auto">
          {/* Typographical Minimalist Logo */}
          <Link to="/" className="flex items-center group z-50">
            <div className={`flex flex-col ${isScrolled || isMobileMenuOpen ? 'text-primary' : (location.pathname === '/' ? 'text-white' : 'text-primary')}`}>
              <span className="font-display font-medium text-2xl tracking-tighter">
                Jelle<span className="text-accent">Kolsters.</span>
              </span>
            </div>
          </Link>

          {/* Desktop Menu */}
          <nav className={`hidden md:flex items-center gap-12 ${isScrolled ? 'text-primary' : (location.pathname === '/' ? 'text-white/80' : 'text-secondary')}`}>
            {['/', '/diensten', '/projecten'].map((path, idx) => {
              const labels = ['Home', 'Diensten', 'Projecten'];
              const isActive = location.pathname === path;
              const isDarkHeader = location.pathname === '/' && !isScrolled && !isMobileMenuOpen;
              return (
                <Link
                  key={path}
                  to={path}
                  className={`text-sm tracking-wide transition-all duration-300 relative group ${
                    isActive ? (isDarkHeader ? 'text-white' : 'text-primary') : (isDarkHeader ? 'hover:text-white' : 'hover:text-primary')
                  }`}
                >
                  {labels[idx]}
                  <span className={`absolute -bottom-1 left-0 h-[1px] ${isDarkHeader ? 'bg-white' : 'bg-primary'} transition-all duration-300 ${isActive ? 'w-full' : 'w-0 group-hover:w-full'}`}></span>
                </Link>
              );
            })}
            <Link 
              to="/contact" 
              className={`text-sm px-6 py-2.5 transition-all duration-300 border ${
                location.pathname === '/' && !isScrolled
                 ? 'border-white/30 text-white hover:bg-white hover:text-primary'
                 : 'border-primary/20 text-primary hover:border-primary'
              }`}
            >
               CONTACT
            </Link>
          </nav>

          {/* Mobile Menu Button */}
          <button
            className={`md:hidden z-50 p-2 ${isScrolled || isMobileMenuOpen ? 'text-primary' : (location.pathname === '/' ? 'text-white' : 'text-primary')}`}
            onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
          >
            {isMobileMenuOpen ? <X size={28} strokeWidth={1} /> : <Menu size={28} strokeWidth={1} />}
          </button>
        </div>

        {/* Mobile Menu Overlay */}
        <div className={`fixed inset-0 bg-surface z-40 transform transition-transform duration-500 ease-in-out md:hidden ${
            isMobileMenuOpen ? 'translate-y-0' : '-translate-y-full'
          }`}>
            <div className="flex flex-col items-center justify-center h-full gap-8">
              <Link to="/" className="text-3xl font-display text-primary tracking-tight">Home</Link>
              <Link to="/diensten" className="text-3xl font-display text-primary tracking-tight">Diensten</Link>
              <Link to="/projecten" className="text-3xl font-display text-primary tracking-tight">Projecten</Link>
              <Link to="/contact" className="text-3xl font-display text-primary tracking-tight">Contact</Link>
              <div className="w-12 h-[1px] bg-primary/20 my-4"></div>
              <a href="tel:0612345678" className="text-secondary text-sm tracking-widest uppercase">06 - 1234 5678</a>
            </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="flex-grow">
        {children}
      </main>

      {/* Modern, Clean Footer */}
      <footer className="bg-primary text-white pt-24 pb-12">
        <div className="container px-6 md:px-12 max-w-[1600px] mx-auto">
          <div className="grid grid-cols-1 md:grid-cols-12 gap-16 md:gap-8 mb-24">
            
            {/* Brand */}
            <div className="md:col-span-5 pr-0 xl:pr-24">
              <h3 className="font-display font-medium text-3xl tracking-tighter mb-8">
                Jelle<span className="text-accent">Kolsters.</span>
              </h3>
              <p className="font-light leading-relaxed text-white/60 text-lg mb-8">
                Vakmanschap in exclusieve badkamerrenovaties en tegelwerk. Voor hen die oog hebben voor precisie en materiële schoonheid.
              </p>
              <a href="#" className="inline-flex items-center gap-2 text-white/60 hover:text-white transition-colors">
                <Instagram size={20} strokeWidth={1.5} /> <span className="text-sm tracking-wide">Volg ons op Instagram</span>
              </a>
            </div>

            {/* Empty Spacer Column for Desktop */}
            <div className="hidden md:block md:col-span-1"></div>

            {/* Nav */}
            <div className="md:col-span-3">
              <h4 className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-8">Menu</h4>
              <ul className="space-y-4">
                <li><Link to="/diensten" className="text-white/60 hover:text-white transition-colors text-sm tracking-wide">Expertise</Link></li>
                <li><Link to="/projecten" className="text-white/60 hover:text-white transition-colors text-sm tracking-wide">Gerealiseerde Projecten</Link></li>
                <li><Link to="/contact" className="text-white/60 hover:text-white transition-colors text-sm tracking-wide">Contact & Offerte</Link></li>
              </ul>
            </div>

            {/* Contact */}
            <div className="md:col-span-3">
               <h4 className="text-accent text-xs font-semibold tracking-[0.2em] uppercase mb-8">Contact</h4>
               <ul className="space-y-4">
                <li>
                  <a href="tel:+31612345678" className="text-white/60 hover:text-white transition-colors text-sm tracking-wide">06 - 1234 5678</a>
                </li>
                <li>
                  <a href="mailto:info@jellekolsters.nl" className="text-white/60 hover:text-white transition-colors text-sm tracking-wide">info@jellekolsters.nl</a>
                </li>
              </ul>
            </div>
          </div>
          
          <div className="border-t border-white/10 pt-8 flex flex-col md:flex-row justify-between items-center gap-6 text-[11px] font-medium tracking-widest text-white/40 uppercase">
            <p>&copy; {new Date().getFullYear()} Jelle Kolsters. Alle rechten voorbehouden.</p>
            <div className="flex gap-6">
               <Link to="/privacy" className="hover:text-white transition-colors">Privacy</Link>
               <Link to="/algemene-voorwaarden" className="hover:text-white transition-colors">Voorwaarden</Link>
            </div>
          </div>
        </div>
      </footer>
    </div>
  );
};