'use client';

import { ArrowRight, CheckCircle2 } from 'lucide-react';
import { useState } from 'react';

const perks = [
  'No setup fees',
  'Dedicated onboarding support',
  'Custom rewards catalogue from day one',
  'Data hosted in africa-south1 (Johannesburg)',
];

export default function CTA() {
  const [submitted, setSubmitted] = useState(false);
  const [form, setForm] = useState({ name: '', company: '', email: '', size: '' });

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    setSubmitted(true);
  };

  return (
    <section id="cta" className="py-24 lg:py-32 bg-slate-bloom relative overflow-hidden">
      {/* Background decoration */}
      <div className="absolute top-0 left-1/4 w-96 h-96 bg-coral-500/10 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 right-1/4 w-72 h-72 bg-[#8ABAD3]/10 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-start gap-16 lg:gap-24">
          {/* Left */}
          <div className="w-full lg:w-1/2">
            <span className="inline-block text-coral-500 font-semibold text-sm tracking-widest uppercase mb-4">
              Get Started
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-white tracking-tight mb-6 leading-tight">
              Ready to transform{' '}
              <span className="text-coral-500">how your team appreciates each other?</span>
            </h2>
            <p className="text-white/65 text-lg leading-relaxed mb-10">
              Book a personalized demo and see Bantu Bloom in action with your company's branding, values, and reward ideas already in place.
            </p>

            <ul className="space-y-3">
              {perks.map((p) => (
                <li key={p} className="flex items-center gap-3">
                  <CheckCircle2 size={17} className="text-[#FBDB4B] shrink-0" />
                  <span className="text-white/80 text-sm">{p}</span>
                </li>
              ))}
            </ul>

            {/* Decorative image */}
            <div className="mt-12 rounded-2xl overflow-hidden shadow-2xl">
              <img
                src="https://images.unsplash.com/photo-1522071820081-009f0129c71c?w=700&q=80&fit=crop"
                alt="Happy team at work"
                className="w-full h-56 object-cover"
              />
            </div>
          </div>

          {/* Right: form */}
          <div className="w-full lg:w-1/2">
            <div className="bg-white rounded-2xl p-8 shadow-2xl">
              {submitted ? (
                <div className="py-10 text-center">
                  <div className="w-16 h-16 bg-coral-50 rounded-full flex items-center justify-center mx-auto mb-6">
                    <CheckCircle2 size={32} className="text-coral-500" />
                  </div>
                  <h3 className="text-2xl font-extrabold text-slate-bloom mb-3">We'll be in touch!</h3>
                  <p className="text-gray-500 text-sm leading-relaxed">
                    Thank you for your interest in Bantu Bloom. Our team will reach out within one business day to schedule your demo.
                  </p>
                </div>
              ) : (
                <>
                  <div className="mb-7">
                    <h3 className="text-2xl font-extrabold text-slate-bloom mb-1">Request a Demo</h3>
                    <p className="text-gray-500 text-sm">
                      Fill in your details and we'll set up a personalized walkthrough.
                    </p>
                  </div>

                  <form onSubmit={handleSubmit} className="space-y-4">
                    <div className="grid grid-cols-1 sm:grid-cols-2 gap-4">
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                          Full Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Kefilwe Molefe"
                          value={form.name}
                          onChange={(e) => setForm({ ...form, name: e.target.value })}
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-coral-500/30 focus:border-coral-500 transition-colors text-slate-bloom placeholder-gray-300"
                        />
                      </div>
                      <div>
                        <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                          Company Name *
                        </label>
                        <input
                          required
                          type="text"
                          placeholder="Acme Corp"
                          value={form.company}
                          onChange={(e) => setForm({ ...form, company: e.target.value })}
                          className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-coral-500/30 focus:border-coral-500 transition-colors text-slate-bloom placeholder-gray-300"
                        />
                      </div>
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Work Email *
                      </label>
                      <input
                        required
                        type="email"
                        placeholder="kefilwe@company.com"
                        value={form.email}
                        onChange={(e) => setForm({ ...form, email: e.target.value })}
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-coral-500/30 focus:border-coral-500 transition-colors text-slate-bloom placeholder-gray-300"
                      />
                    </div>

                    <div>
                      <label className="block text-xs font-semibold text-gray-600 mb-1.5">
                        Company Size
                      </label>
                      <select
                        value={form.size}
                        onChange={(e) => setForm({ ...form, size: e.target.value })}
                        className="w-full px-4 py-2.5 text-sm border border-gray-200 rounded-lg focus:outline-none focus:ring-2 focus:ring-coral-500/30 focus:border-coral-500 transition-colors text-slate-bloom bg-white"
                      >
                        <option value="">Select team size</option>
                        <option value="1-20">1 â€“ 20 employees</option>
                        <option value="21-100">21 â€“ 100 employees</option>
                        <option value="101-500">101 â€“ 500 employees</option>
                        <option value="500+">500+ employees</option>
                      </select>
                    </div>

                    <button
                      type="submit"
                      className="w-full flex items-center justify-center gap-2 px-6 py-3.5 bg-coral-500 text-white font-semibold rounded-xl hover:bg-coral-600 transition-all duration-200 shadow-lg shadow-coral-500/30 hover:shadow-coral-500/50 hover:-translate-y-0.5 group mt-2"
                    >
                      Book My Demo
                      <ArrowRight size={17} className="transition-transform group-hover:translate-x-0.5" />
                    </button>

                    <p className="text-center text-xs text-gray-400 mt-2">
                      No credit card required. We'll respond within 1 business day.
                    </p>
                  </form>
                </>
              )}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
