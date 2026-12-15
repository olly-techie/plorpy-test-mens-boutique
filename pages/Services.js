import React from 'react';
import { Link } from 'react-router-dom';
import { CheckCircle2, ArrowUpRight } from 'lucide-react';

export default function Services() {
  const packages = [
    {
      id: 'ready',
      name: 'Ready-to-Wear Essential',
      price: '$1,850',
      timeline: 'Instant / Altered in 3 Days',
      desc: 'Immaculately tailored seasonal outerwear, shirts, and trousers ready for immediate styling.',
      features: [
        'Fine Italian Cotton Shirts',
        'Structured Merino Wool Blazers',
        'Hand-Finished Trouser Hems',
        'Complimentary Basic Alterations',
      ],
    },
    {
      id: 'bespoke',
      name: 'Custom Bespoke Suit',
      price: '$3,400',
      timeline: '4 Weeks (3 Fittings)',
      desc: 'The pinnacle of menswear. Hand-crafted from scratch to your exact anatomical measurements.',
      features: [
        'Full Canvas Construction',
        'Choice of 500+ Luxury Fabrics (Biella & Huddersfield)',
        'Hand-Stitched Lapel & Monogramming',
        '3 Dedicated Master Tailor Fittings',
      ],
    },
    {
      id: 'wedding',
      name: 'Wedding & Tuxedo Atelier',
      price: '$4,800',
      timeline: '6 Weeks',
      desc: 'Exquisite formalwear designed to ensure you command attention on your monumental day.',
      features: [
        'Midnight Blue or Black Barathea Silk Satin Lapels',
        'Custom Formal Shirt & Silk Bow Tie Included',
        'Groomsmen Group Fittings Available',
        'VIP Concierge Delivery',
      ],
    },
  ];

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="max-w-3xl mb-20">
          <span className="text-xs uppercase tracking-widest text-[#c5a880] font-bold block mb-3">Collections & Tailoring</span>
          <h1 className="text-5xl sm:text-7xl font-serif text-white tracking-tight mb-6">Atelier Services.</h1>
          <p className="text-neutral-400 text-lg">
            Transparent pricing and timeless craftsmanship for gentlemen who demand perfection.
          </p>
        </div>

        <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-24">
          {packages.map((pkg) => (
            <div
              key={pkg.id}
              className={`bg-[#171614] border p-8 flex flex-col justify-between ${
                pkg.id === 'bespoke' ? 'border-[#c5a880] relative' : 'border-[#262420]'
              }`}
            >
              {pkg.id === 'bespoke' && (
                <div className="absolute -top-3.5 left-8 bg-[#c5a880] text-black text-[10px] uppercase font-bold tracking-widest px-3 py-1">
                  Signature Choice
                </div>
              )}
              <div>
                <div className="flex justify-between items-baseline mb-4">
                  <h3 className="text-2xl font-serif text-white">{pkg.name}</h3>
                  <span className="text-xs text-neutral-500 uppercase tracking-widest">{pkg.timeline}</span>
                </div>
                <div className="text-4xl font-serif text-white mb-6">
                  {pkg.price}
                </div>
                <p className="text-neutral-400 text-sm mb-8 leading-relaxed">{pkg.desc}</p>
                <ul className="space-y-4 mb-8">
                  {pkg.features.map((feat, i) => (
                    <li key={i} className="flex items-start gap-3 text-sm text-neutral-300">
                      <CheckCircle2 className="w-4 h-4 text-[#c5a880] shrink-0 mt-0.5" />
                      <span>{feat}</span>
                    </li>
                  ))}
                </ul>
              </div>
              <Link
                to="/contact"
                className={`inline-flex items-center justify-center gap-2 w-full py-4 text-xs font-bold uppercase tracking-widest transition-colors ${
                  pkg.id === 'bespoke'
                    ? 'bg-[#c5a880] hover:bg-[#b0936c] text-black'
                    : 'bg-[#12110f] hover:bg-[#201e1a] text-white border border-[#262420]'
                }`}
              >
                Book Consultation <ArrowUpRight className="w-4 h-4" />
              </Link>
            </div>
          ))}
        </div>

        {/* FAQ Section */}
        <div className="max-w-3xl mx-auto pt-16 border-t border-[#262420]">
          <h2 className="text-3xl font-serif text-white mb-10 text-center">Frequently Asked Questions</h2>
          <div className="space-y-8">
            <div>
              <h3 className="text-lg font-bold text-white mb-2">How long does a bespoke suit take?</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                A fully bespoke suit typically takes 4 weeks across 3 detailed fittings to ensure an immaculate drape and fit.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Where are your fabrics sourced?</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                We import exclusively from heritage mills in Biella, Italy and Huddersfield, England, featuring Super 150s wools, cashmere, and silk blends.
              </p>
            </div>
            <div>
              <h3 className="text-lg font-bold text-white mb-2">Do you offer virtual styling?</h3>
              <p className="text-neutral-400 text-sm leading-relaxed">
                Yes, for our international clients, we offer virtual concierge consultations and mail-order adjustment kits.
              </p>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
