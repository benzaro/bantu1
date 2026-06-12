import { Quote } from 'lucide-react';

const testimonials = [
  {
    quote:
      'Bantu Bloom transformed the way our teams connect. Recognition used to feel like an annual thing. Now it happens every day, and you can feel it in the culture.',
    name: 'Kefilwe Molefe',
    role: 'Head of People & Culture',
    company: 'TechPulse Botswana',
    avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=100&h=100&fit=crop&crop=face',
    accentColor: '#FF6F61',
  },
  {
    quote:
      'The analytics are what sold us. We could finally see which teams were thriving and which ones needed attention — and act on it before disengagement became a problem.',
    name: 'Ntombi Dlamini',
    role: 'HR Director',
    company: 'Horizons Financial Services',
    avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=100&h=100&fit=crop&crop=face',
    accentColor: '#8ABAD3',
  },
  {
    quote:
      "Our employees love being able to choose rewards that actually mean something to them. The points feel real because they are real — they convert to Pula value.",
    name: 'Thabo Nkosi',
    role: 'CEO',
    company: 'Savanna Retail Group',
    avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=100&h=100&fit=crop&crop=face',
    accentColor: '#B2A4D4',
  },
];

export default function Testimonials() {
  return (
    <section id="testimonials" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-coral-500 font-semibold text-sm tracking-widest uppercase mb-4">
            What Our Clients Say
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-bloom tracking-tight mb-5">
            Trusted by leading teams
          </h2>
          <p className="text-gray-500 text-lg max-w-xl mx-auto leading-relaxed">
            See how Bantu Bloom is helping companies across Botswana build recognition-first cultures.
          </p>
        </div>

        {/* Testimonial cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {testimonials.map((t) => (
            <div
              key={t.name}
              className="group bg-white rounded-2xl p-8 border border-gray-100 hover:border-gray-200 hover:shadow-xl transition-all duration-300 hover:-translate-y-1 relative overflow-hidden"
            >
              {/* Background accent */}
              <div
                className="absolute top-0 left-0 right-0 h-1 rounded-t-2xl"
                style={{ backgroundColor: t.accentColor }}
              />

              <Quote size={28} style={{ color: t.accentColor }} className="opacity-30 mb-6" />

              <p className="text-gray-600 leading-relaxed text-[15px] mb-8 italic">
                "{t.quote}"
              </p>

              <div className="flex items-center gap-4">
                <img
                  src={t.avatar}
                  alt={t.name}
                  className="w-12 h-12 rounded-full object-cover border-2"
                  style={{ borderColor: t.accentColor }}
                />
                <div>
                  <div className="text-sm font-bold text-slate-bloom">{t.name}</div>
                  <div className="text-xs text-gray-400">{t.role}</div>
                  <div className="text-xs font-semibold" style={{ color: t.accentColor }}>
                    {t.company}
                  </div>
                </div>
              </div>
            </div>
          ))}
        </div>

        {/* Logos row */}
        <div className="mt-16 text-center">
          <p className="text-gray-400 text-sm font-medium mb-8">Trusted by companies in Botswana and beyond</p>
          <div className="flex flex-wrap items-center justify-center gap-12 opacity-40 grayscale">
            {['TechPulse', 'Horizons', 'Savanna', 'BW Connect', 'Delta Corp'].map((name) => (
              <span key={name} className="text-lg font-black text-slate-bloom tracking-tight">
                {name}
              </span>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
