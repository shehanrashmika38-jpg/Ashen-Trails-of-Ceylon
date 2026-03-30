import { Mail, Phone, MapPin, Share2, MessageSquare, Camera, MessageCircle } from 'lucide-react';
import { Link } from 'react-router-dom';

export default function Footer() {
  return (
    <footer className="bg-surface-container-low border-t border-outline-variant/20 py-16 px-6 lg:px-20">
      <div className="mx-auto max-w-[1440px]">
        <div className="grid grid-cols-1 gap-12 md:grid-cols-2 lg:grid-cols-4">
          <div className="flex flex-col gap-6 lg:col-span-1">
            <div className="flex items-center gap-3">
              <div className="text-primary h-6 w-6">
                <svg fill="currentColor" viewBox="0 0 48 48" xmlns="http://www.w3.org/2000/svg">
                  <path d="M47.2426 24L24 47.2426L0.757355 24L24 0.757355L47.2426 24ZM12.2426 21H35.7574L24 9.24264L12.2426 21Z"></path>
                </svg>
              </div>
              <span className="font-headline text-lg font-black tracking-tight text-primary">Ashen Trails</span>
            </div>
            <p className="text-on-surface-variant text-sm leading-relaxed">
              Defining luxury boutique travel in Sri Lanka through local knowledge and authentic experiences.
            </p>
          </div>

          <div>
            <h5 className="font-label text-sm font-bold uppercase tracking-[0.2em] text-primary">Contact Us</h5>
            <ul className="mt-6 flex flex-col gap-4 text-sm text-on-surface-variant">
              <li className="flex items-center gap-3">
                <Phone size={18} className="text-primary" />
                +94 719249593
              </li>
              <li className="flex items-center gap-3">
                <Mail size={18} className="text-primary" />
                ashentrailsofceylon@gmail.com
              </li>
              <li className="flex items-center gap-3">
                <MapPin size={18} className="text-primary" />
                Colombo, Sri Lanka
              </li>
            </ul>
          </div>

          <div>
            <h5 className="font-label text-sm font-bold uppercase tracking-[0.2em] text-primary">Quick Links</h5>
            <ul className="mt-6 flex flex-col gap-4 text-sm text-on-surface-variant">
              <li><Link to="/about" className="hover:text-primary transition-colors">Our Story</Link></li>
              <li><Link to="/safety" className="hover:text-primary transition-colors">Safety & Travel Info</Link></li>
              <li><Link to="/partners" className="hover:text-primary transition-colors">Partner Programs</Link></li>
              <li><Link to="/terms" className="hover:text-primary transition-colors">Terms of Service</Link></li>
            </ul>
          </div>

          <div>
            <h5 className="font-label text-sm font-bold uppercase tracking-[0.2em] text-primary">Connect</h5>
            <div className="mt-6 flex gap-4">
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-primary hover:bg-primary hover:text-white transition-all">
                <Share2 size={18} />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-primary hover:bg-primary hover:text-white transition-all">
                <MessageSquare size={18} />
              </a>
              <a href="#" className="flex h-10 w-10 items-center justify-center rounded-full bg-surface-container-high text-primary hover:bg-primary hover:text-white transition-all">
                <Camera size={18} />
              </a>
            </div>
            <button className="mt-8 flex w-full items-center justify-center gap-3 rounded-lg bg-[#25D366] py-3 font-label font-bold text-white transition-transform hover:scale-105">
              <MessageCircle size={20} />
              WhatsApp Now
            </button>
          </div>
        </div>

        <div className="mt-16 flex flex-col items-center justify-between gap-6 border-t border-outline-variant/20 pt-8 md:flex-row">
          <p className="text-xs text-on-surface-variant/60">© 2024 Ashen Trails of Ceylon. All rights reserved.</p>
          <div className="flex gap-8 text-xs text-on-surface-variant/60">
            <Link to="/privacy" className="hover:text-primary transition-colors">Privacy Policy</Link>
            <Link to="/cookies" className="hover:text-primary transition-colors">Cookies</Link>
          </div>
        </div>
      </div>
    </footer>
  );
}
