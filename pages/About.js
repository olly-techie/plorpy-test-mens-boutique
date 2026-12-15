import React from 'react';
import { Link } from 'react-router-dom';
import { ArrowUpRight } from 'lucide-react';

export default function About() {
  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <span className="text-xs uppercase tracking-widest text-[#c5a880] font-bold block mb-3">Our Heritage</span>
          <h1 className="text-5xl sm:text-7xl font-serif text-white tracking-tight mb-6">Tradition meets precision.</h1>
          <p className="text-neutral-400 text-lg">
            Founded on Fifth Avenue in 1984, Sartorial & Co. has dressed generations of gentlemen who appreciate uncompromising quality and understated luxury.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 mb-28">
          <div className="lg:col-span-6">
            <div className="bg-[#171614] border border-[#262420] p-10 h-full flex flex-col justify-center">
              <h2 className="text-3xl font-serif text-white mb-6">The Art of the Needle</h2>
              <p className="text-neutral-400 text-base leading-relaxed mb-6">
                Every garment is crafted by master artisans with decades of heritage. We source exclusively from storied mills in Biella, Italy and Huddersfield, England, ensuring each fabric drapes impeccably and endures for decades.
              </p>
              <p className="text-neutral-400 text-base leading-relaxed">
                From hand-rolled lapel edges to custom monogramming, we treat menswear as an enduring art form.
              </p>
            </div>
          </div>
          <div className="lg:col-span-6">
            <div className="overflow-hidden border border-[#262420]">
              <img
                src="https://images.unsplash.com/photo-1594938298603-c8148c4dae35?auto=format&fit=crop&w=1200&q=80"
                alt="Master Tailor at work"
                width="1200"
                height="800"
                loading="lazy"
                className="w-full h-[450px] object-cover opacity-90"
               onError={(e) => { const t = e.currentTarget; t.onerror = null; t.src = 'https://images.unsplash.com/photo-1467232004584-a241de8bcf5d?auto=format&fit=crop&w=1200&h=800&q=80'; }} />
            </div>
          </div>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-8 pt-16 border-t border-[#262420]">
          <div>
            <span className="text-4xl font-serif text-[#c5a880] font-bold block mb-3">01</span>
            <h3 className="text-xl font-bold text-white mb-3">Finest Italian Wool</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Sourced from legendary mills producing Super 150s to Cashmere-blend masterpieces.
            </p>
          </div>
          <div>
            <span className="text-4xl font-serif text-[#c5a880] font-bold block mb-3">02</span>
            <h3 className="text-xl font-bold text-white mb-3">Immaculate Fit</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Multiple physical fittings ensure your suit molds perfectly to your physique.
            </p>
          </div>
          <div>
            <span className="text-4xl font-serif text-[#c5a880] font-bold block mb-3">03</span>
            <h3 className="text-xl font-bold text-white mb-3">Lifetime Care</h3>
            <p className="text-neutral-400 text-sm leading-relaxed">
              Complimentary pressing, minor alterations, and seasonal storage for all bespoke patrons.
            </p>
          </div>
        </div>
      </div>
    </div>
  );
}
