import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight, ShieldCheck, Scissors, Sparkles, Star, CheckCircle2 } from 'lucide-react';

export default function Home() {
  const services = [
    {
      title: 'Bespoke Tailoring',
      desc: 'Hand-stitched suits crafted from the world’s finest Italian and British wools, custom-fitted to your exact silhouette.',
      metric: '3 Fittings included',
      icon: Scissors,
    },
    {
      title: 'Ready-to-Wear Atelier',
      desc: 'Limited-run seasonal collections balancing uncompromising comfort with sharp, modern tailoring.',
      metric: 'Exclusive small-batch runs',
      icon: Sparkles,
    },
    {
      title: 'Private Styling & Concierge',
      desc: 'One-on-one wardrobe curation with our master stylists in our private Madison Avenue salon or your residence.',
      metric: 'By appointment only',
      icon: ShieldCheck,
    },
  ];

  const testimonials = [
    {
      quote: 'The craftsmanship of my wedding tuxedo was breathtaking. The fit was flawless from the first moment I put it on.',
      author: 'Julian Sterling',
      title: 'Managing Director, Sterling Capital',
    },
    {
      quote: 'Sartorial & Co. redefined my entire wardrobe. The attention to detail and fabric quality is unmatched anywhere in New York.',
      author: 'Dr. Alistair Thorne',
      title: 'Chief Surgeon, Mount Sinai',
    },
  ];

  return (
    <div>
      {/* Hero Section */}
      <section className="relative pt-24 pb-32 border-b border-[#262420] overflow-hidden">
        <div className="absolute inset-0 bg-[radial-gradient(circle_at_top_right,rgba(197,168,128,0.06),transparent_50%)]" />
        <div className="max-w-7xl mx-auto px-6 relative z-10">
          <div className="inline-flex items-center gap-2 bg-[#171614] border border-[#2a2722] px-4 py-2 text-xs uppercase tracking-widest text-[#c5a880] mb-8">
            <span className="w-2 h-2 rounded-full bg-[#c5a880] animate-pulse" />
            Autumn / Winter Collection Now Live
          </div>

          <h1 className="text-5xl sm:text-7xl lg:text-8xl font-serif tracking-tight text-white max-w-5xl mb-8 leading-[1.05]">
            Uncompromising elegance for the <span className="italic text-[#c5a880]">modern</span> gentleman.
          </h1>

          <p className="text-xl text-neutral-400 max-w-2xl mb-12 font-light leading-relaxed">
            Sartorial & Co. is a luxury men’s boutique and bespoke atelier dedicated to exceptional tailoring, rare textiles, and timeless style.
          </p>

          <div className="flex flex-col sm:flex-row items-stretch sm:items-center gap-4">
            <Link
              to="/contact"
              className="inline-flex items-center justify-center gap-3 bg-[#c5a880] hover:bg-[#b0936c] text-black px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors"
            >
              Book Private Fitting <ArrowUpRight className="w-4 h-4" />
            </Link>
            <Link
              to="/services"
              className="inline-flex items-center justify-center gap-3 bg-[#171614] hover:bg-[#201e1a] text-white border border-[#2a2722] px-8 py-4 text-sm font-bold uppercase tracking-widest transition-colors"
            >
              Explore Collections
            </Link>
          </div>

          {/* Real Metrics Grid */}
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8 mt-24 pt-16 border-t border-[#262420]">
            <div>
              <p className="text-4xl sm:text-5xl font-serif text-white mb-1">1984</p>
              <p className="text-xs uppercase tracking-widest text-neutral-500">Established Heritage</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-serif text-[#c5a880] mb-1">100%</p>
              <p className="text-xs uppercase tracking-widest text-neutral-500">Handmade in Italy</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-serif text-white mb-1">120+</p>
              <p className="text-xs uppercase tracking-widest text-neutral-500">Super Wool & Cashmere</p>
            </div>
            <div>
              <p className="text-4xl sm:text-5xl font-serif text-white mb-1">VIP</p>
              <p className="text-xs uppercase tracking-widest text-neutral-500">Private Concierge</p>
            </div>
          </div>
        </div>
      </section>

      {/* Featured Services Section */}
      <section className="py-28 border-b border-[#262420] bg-[#12110f]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="flex flex-col md:flex-row md:items-end justify-between mb-16">
            <div>
              <span className="text-xs uppercase tracking-widest text-[#c5a880] font-bold block mb-3">Atelier Services</span>
              <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">Crafted for distinction.</h2>
            </div>
            <Link to="/services" className="mt-4 md:mt-0 text-sm uppercase tracking-widest text-neutral-400 hover:text-white inline-flex items-center gap-2">
              View all offerings & pricing <ArrowUpRight className="w-4 h-4" />
            </Link>
          </div>

          <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
            {services.map((s, idx) => {
              const Icon = s.icon;
              return (
                <div key={idx} className="bg-[#171614] border border-[#262420] p-8 flex flex-col justify-between hover:border-[#c5a880] transition-all group">
                  <div>
                    <div className="w-12 h-12 bg-[#12110f] border border-[#2a2722] flex items-center justify-center text-[#c5a880] mb-6 group-hover:bg-[#c5a880] group-hover:text-black transition-colors">
                      <Icon className="w-6 h-6" />
                    </div>
                    <h3 className="text-2xl font-serif text-white mb-4">{s.title}</h3>
                    <p className="text-neutral-400 text-sm leading-relaxed mb-6">{s.desc}</p>
                  </div>
                  <div className="pt-6 border-t border-[#201e1a] flex items-center justify-between">
                    <span className="text-xs uppercase tracking-widest text-[#c5a880] font-bold">{s.metric}</span>
                    <ArrowUpRight className="w-4 h-4 text-neutral-600 group-hover:text-white transition-colors" />
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* Social Proof / Testimonials */}
      <section className="py-28 border-b border-[#262420]">
        <div className="max-w-7xl mx-auto px-6">
          <div className="text-center max-w-3xl mx-auto mb-20">
            <span className="text-xs uppercase tracking-widest text-[#c5a880] font-bold block mb-3">Patron Testimonials</span>
            <h2 className="text-4xl sm:text-5xl font-serif text-white tracking-tight">Worn by leaders who command the room.</h2>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 gap-8">
            {testimonials.map((t, idx) => (
              <div key={idx} className="bg-[#141311] border border-[#262420] p-10 flex flex-col justify-between">
                <div>
                  <div className="flex gap-1 text-[#c5a880] mb-6">
                    {[...Array(5)].map((_, i) => (
                      <Star key={i} className="w-4 h-4 fill-current" />
                    ))}
                  </div>
                  <p className="text-lg text-white font-light italic mb-8 leading-relaxed">"{t.quote}"</p>
                </div>
                <div className="flex items-center gap-4 pt-6 border-t border-[#201e1a]">
                  <div className="w-10 h-10 rounded-full bg-[#201e1a] flex items-center justify-center font-bold text-white">
                    {t.author[0]}
                  </div>
                  <div>
                    <p className="text-sm font-bold text-white">{t.author}</p>
                    <p className="text-xs text-neutral-500 uppercase tracking-widest">{t.title}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* Call to Action Banner */}
      <section className="py-32 bg-[#c5a880] text-black">
        <div className="max-w-7xl mx-auto px-6 text-center">
          <h2 className="text-4xl sm:text-6xl font-serif font-black tracking-tight mb-6 max-w-4xl mx-auto">
            Experience true bespoke tailoring.
          </h2>
          <p className="text-lg font-medium max-w-2xl mx-auto mb-10 opacity-90">
            Schedule your private consultation in our Manhattan salon or request a private hotel visit.
          </p>
          <Link
            to="/contact"
            className="inline-flex items-center gap-3 bg-black text-white hover:bg-neutral-900 px-10 py-5 text-sm font-bold uppercase tracking-widest transition-colors"
          >
            Reserve Private Fitting <ArrowUpRight className="w-4 h-4" />
          </Link>
        </div>
      </section>
    </div>
  );
}
