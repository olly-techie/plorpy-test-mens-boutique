import React, { useState } from 'react';
import { ArrowUpRight, CheckCircle2, Mail, MapPin, Phone } from 'lucide-react';

export default function Contact() {
  const [submitted, setSubmitted] = useState(false);
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    phone: '',
    service: 'Bespoke Suit Consultation',
    message: '',
  });

  const handleSubmit = (e) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <div className="py-24">
      <div className="max-w-7xl mx-auto px-6">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-16">
          <div className="lg:col-span-5">
            <span className="text-xs uppercase tracking-widest text-[#c5a880] font-bold block mb-3">Private Appointments</span>
            <h1 className="text-5xl sm:text-6xl font-serif text-white tracking-tight mb-6">Book a fitting.</h1>
            <p className="text-neutral-400 text-lg mb-12 leading-relaxed">
              Reserve your private consultation with our master tailors at our flagship Madison Avenue salon.
            </p>

            <div className="space-y-6 pt-6 border-t border-[#262420]">
              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#171614] border border-[#2a2722] flex items-center justify-center text-[#c5a880] shrink-0">
                  <MapPin className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Flagship Salon</p>
                  <p className="text-white font-medium">742 Madison Ave, New York, NY 10021</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#171614] border border-[#2a2722] flex items-center justify-center text-[#c5a880] shrink-0">
                  <Mail className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Direct Inquiries</p>
                  <p className="text-white font-medium">concierge@sartorialandco.com</p>
                </div>
              </div>

              <div className="flex items-start gap-4">
                <div className="w-10 h-10 bg-[#171614] border border-[#2a2722] flex items-center justify-center text-[#c5a880] shrink-0">
                  <Phone className="w-5 h-5" />
                </div>
                <div>
                  <p className="text-xs uppercase tracking-widest text-neutral-500 mb-1">Salon Desk</p>
                  <p className="text-white font-medium">+1 (212) 555-8492</p>
                </div>
              </div>
            </div>
          </div>

          <div className="lg:col-span-7">
            <div className="bg-[#171614] border border-[#262420] p-8 sm:p-12">
              {submitted ? (
                <div className="py-16 text-center">
                  <div className="w-16 h-16 bg-[#c5a880]/10 border border-[#c5a880] text-[#c5a880] rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 className="w-8 h-8" />
                  </div>
                  <h2 className="text-3xl font-serif text-white mb-4">Appointment Confirmed</h2>
                  <p className="text-neutral-400 max-w-md mx-auto mb-8">
                    Thank you, {formData.name}. Our master concierge will contact you shortly to finalize your fitting time.
                  </p>
                  <button
                    onClick={() => setSubmitted(false)}
                    className="bg-[#12110f] hover:bg-[#201e1a] text-white border border-[#262420] px-6 py-3 text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    Book Another Appointment
                  </button>
                </div>
              ) : (
                <form onSubmit={handleSubmit} className="space-y-6">
                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">Full Name *</label>
                      <input
                        type="text"
                        required
                        placeholder="Julian Sterling"
                        value={formData.name}
                        onChange={(e) => setFormData({ ...formData, name: e.target.value })}
                        className="w-full bg-[#12110f] border border-[#262420] px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">Email Address *</label>
                      <input
                        type="email"
                        required
                        placeholder="julian@sterling.com"
                        value={formData.email}
                        onChange={(e) => setFormData({ ...formData, email: e.target.value })}
                        className="w-full bg-[#12110f] border border-[#262420] px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>
                  </div>

                  <div className="grid grid-cols-1 sm:grid-cols-2 gap-6">
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">Phone Number</label>
                      <input
                        type="tel"
                        placeholder="+1 (212) 555-0199"
                        value={formData.phone}
                        onChange={(e) => setFormData({ ...formData, phone: e.target.value })}
                        className="w-full bg-[#12110f] border border-[#262420] px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c5a880] transition-colors"
                      />
                    </div>
                    <div>
                      <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">Service Requested</label>
                      <select
                        value={formData.service}
                        onChange={(e) => setFormData({ ...formData, service: e.target.value })}
                        className="w-full bg-[#12110f] border border-[#262420] px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c5a880] transition-colors"
                      >
                        <option value="Bespoke Suit Consultation">Bespoke Suit Consultation</option>
                        <option value="Wedding & Tuxedo Atelier">Wedding & Tuxedo Atelier</option>
                        <option value="Private Wardrobe Styling">Private Wardrobe Styling</option>
                        <option value="Ready-to-Wear Fitting">Ready-to-Wear Fitting</option>
                      </select>
                    </div>
                  </div>

                  <div>
                    <label className="block text-xs uppercase tracking-widest text-neutral-400 mb-2">Special Requests or Notes *</label>
                    <textarea
                      required
                      rows="4"
                      placeholder="Tell us about your occasion, preferred fabrics, or timeline..."
                      value={formData.message}
                      onChange={(e) => setFormData({ ...formData, message: e.target.value })}
                      className="w-full bg-[#12110f] border border-[#262420] px-4 py-3 text-white text-sm focus:outline-none focus:border-[#c5a880] transition-colors"
                    />
                  </div>

                  <button
                    type="submit"
                    className="w-full inline-flex items-center justify-center gap-2 bg-[#c5a880] hover:bg-[#b0936c] text-black py-4 text-xs font-bold uppercase tracking-widest transition-colors"
                  >
                    Request Private Appointment <ArrowUpRight className="w-4 h-4" />
                  </button>
                </form>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
