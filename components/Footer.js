import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, Mail, MapPin, Phone } from 'lucide-react';

export default function Footer() {
  return (
    <footer className="bg-[#090807] border-t border-[#262420] text-neutral-400 pt-20 pb-12">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 pb-16 border-b border-[#262420]">
          <div className="lg:col-span-6">
            <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight mb-6">
              Dress with <span className="italic text-[#c5a880]">absolute</span> distinction.
            </h2>
            <p className="text-neutral-400 max-w-md mb-8 text-lg">
              Sartorial & Co. delivers exceptional menswear, bespoke tailoring, and private concierge styling for the discerning gentleman.
            </p>
            <Link
              to="/contact"
              className="inline-flex items-center gap-3 bg-white text-black hover:bg-neutral-200 px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors"
            >
              Reserve Private Fitting <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-2">Navigation</h3>
            <Link to="/services" className="hover:text-[#c5a880] transition-colors">Collections & Pricing</Link>
            <Link to="/case-studies" className="hover:text-[#c5a880] transition-colors">Lookbook</Link>
            <Link to="/about" className="hover:text-[#c5a880] transition-colors">Our Heritage</Link>
            <Link to="/contact" className="hover:text-[#c5a880] transition-colors">Private Salon</Link>
          </div>

          <div className="lg:col-span-3 flex flex-col gap-4">
            <h3 className="text-xs font-bold uppercase tracking-widest text-white mb-2">Flagship Salon</h3>
            <div className="flex items-start gap-3">
              <MapPin className="w-5 h-5 text-[#c5a880] shrink-0 mt-0.5" />
              <span>742 Madison Ave<br />New York, NY 10021</span>
            </div>
            <div className="flex items-center gap-3">
              <Mail className="w-5 h-5 text-[#c5a880] shrink-0" />
              <span>concierge@sartorialandco.com</span>
            </div>
            <div className="flex items-center gap-3">
              <Phone className="w-5 h-5 text-[#c5a880] shrink-0" />
              <span>+1 (212) 555-8492</span>
            </div>
          </div>
        </div>

        <div className="pt-8 flex flex-col sm:flex-row items-center justify-between text-xs tracking-wider uppercase text-neutral-600">
          <p>© {new Date().getFullYear()} Sartorial & Co. Inc. All rights reserved.</p>
          <div className="flex gap-6 mt-4 sm:mt-0">
            <span className="hover:text-neutral-400 cursor-pointer">Privacy Policy</span>
            <span className="hover:text-neutral-400 cursor-pointer">Terms of Service</span>
          </div>
        </div>
      </div>
    </footer>
  );
}
