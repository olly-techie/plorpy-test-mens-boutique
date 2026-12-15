import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function CaseStudies() {
  const works = [
    {
      client: 'Autumn/Winter 2024',
      industry: 'Bespoke Tailoring',
      title: 'The Madison Double-Breasted Overcoat',
      desc: 'Crafted from heavyweight Scottish cashmere with peak lapels and horn buttons. Designed for crisp autumn mornings in the city.',
      metric: 'Super 160s Cashmere',
      image: 'https://images.unsplash.com/photo-1617137984095-74e4e5e3613f?auto=format&fit=crop&w=1200&q=80',
    },
    {
      client: 'Formal Eveningwear',
      industry: 'Black Tie Atelier',
      title: 'The Mayfair Tuxedo in Midnight Wool',
      desc: 'Hand-tailored tuxedo featuring silk satin shawl lapels, jetted pockets, and structured shoulder expression.',
      metric: 'Hand-Rolled Lapels',
      image: 'https://images.unsplash.com/photo-1507679799987-c73779587ccf?auto=format&fit=crop&w=1200&q=80',
    },
    {
      client: 'Business Executive',
      industry: 'Custom Three-Piece',
      title: 'The Wall Street Charcoal Chalk Stripe',
      desc: 'A commanding presence in British worsted wool. Engineered for boardrooms, keynotes, and high-stakes negotiations.',
      metric: 'Huddersfield Wool',
      image: 'https://images.unsplash.com/photo-1593030761757-71fae45fa0e7?auto=format&fit=crop&w=1200&q=80',
    },
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <span className="text-xs uppercase tracking-widest text-[#c5a880] font-bold block mb-3">Seasonal Lookbook</span>
          <h1 className="text-5xl sm:text-7xl font-serif text-white tracking-tight mb-6">Immaculate drape.</h1>
          <p className="text-neutral-400 text-lg">
            A curated gallery of our finest bespoke suits, formalwear, and luxury outerwear.
          </p>
        </div>

        <div className="space-y-20">
          {works.map((w, idx) => (
            <div key={idx} className="grid grid-cols-1 lg:grid-cols-12 gap-12 items-center border-b border-[#262420] pb-20">
              <div className="lg:col-span-7">
                <div className="overflow-hidden border border-[#262420] bg-[#171614] group">
                  <img
                    src={w.image}
                    alt={w.title}
                    width="1200"
                    height="800"
                    loading="lazy"
                    className="w-full h-[400px] sm:h-[500px] object-cover opacity-90 group-hover:scale-105 transition-transform duration-700"
                   onError={(e) => { const t = e.currentTarget; t.onerror = null; t.src = 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&h=800&q=80'; }} />
                </div>
              </div>
              <div className="lg:col-span-5 flex flex-col justify-between">
                <div>
                  <div className="flex items-center gap-3 mb-4">
                    <span className="text-xs uppercase tracking-widest text-[#c5a880] font-bold">{w.client}</span>
                    <span className="text-neutral-600">/</span>
                    <span className="text-xs uppercase tracking-widest text-neutral-400">{w.industry}</span>
                  </div>
                  <h2 className="text-3xl sm:text-4xl font-serif text-white mb-6 leading-tight">{w.title}</h2>
                  <p className="text-neutral-400 text-sm leading-relaxed mb-8">{w.desc}</p>
                </div>
                <div className="pt-6 border-t border-[#262420] flex items-center justify-between">
                  <div>
                    <p className="text-xs uppercase tracking-widest text-neutral-500">Fabric Spec</p>
                    <p className="text-lg font-serif text-white">{w.metric}</p>
                  </div>
                  <Link
                    to="/contact"
                    className="inline-flex items-center gap-2 bg-[#12110f] hover:bg-[#201e1a] text-white border border-[#262420] px-5 py-3 text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    Inquire About Piece <ArrowUpRight className="w-4 h-4" />
                  </Link>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}
