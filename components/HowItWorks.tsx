import { Heart, Gift, TrendingUp } from 'lucide-react';

const steps = [
  {
    step: '01',
    icon: Heart,
    color: 'bg-coral-500',
    lightColor: 'bg-coral-50',
    textColor: 'text-coral-500',
    title: 'Recognize',
    description:
      'Employees send meaningful recognition to colleagues — with a personal message, points, and company value tags that capture exactly what made the moment matter.',
    image: 'https://images.unsplash.com/photo-1531545514256-b1400bc00f31?w=600&q=80&fit=crop',
    alt: 'Team members giving recognition',
  },
  {
    step: '02',
    icon: Gift,
    color: 'bg-[#8ABAD3]',
    lightColor: 'bg-blue-50',
    textColor: 'text-[#5a9ab8]',
    title: 'Reward',
    description:
      'Points accumulate in each employee\'s wallet. They browse a curated rewards marketplace — from extra leave days to company experiences — and redeem with a single click.',
    image: 'https://images.unsplash.com/photo-1607082348824-0a96f2a4b9da?w=600&q=80&fit=crop',
    alt: 'Browsing rewards marketplace',
  },
  {
    step: '03',
    icon: TrendingUp,
    color: 'bg-[#B2A4D4]',
    lightColor: 'bg-purple-50',
    textColor: 'text-[#8b77bc]',
    title: 'Thrive',
    description:
      'HR teams get real-time insights: who is thriving, which values are being lived, where gaps exist, and smart nudges to keep the culture moving in the right direction.',
    image: 'https://images.unsplash.com/photo-1551434678-e076c223a692?w=600&q=80&fit=crop',
    alt: 'Analytics dashboard on laptop',
  },
];

export default function HowItWorks() {
  return (
    <section id="how-it-works" className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-20">
          <span className="inline-block text-coral-500 font-semibold text-sm tracking-widest uppercase mb-4">
            How It Works
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-bloom tracking-tight mb-5">
            Three steps to a recognition culture
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            Bantu Bloom makes it effortless to build appreciation into the fabric of everyday work — for employees and HR teams alike.
          </p>
        </div>

        {/* Steps */}
        <div className="space-y-24">
          {steps.map((step, i) => {
            const Icon = step.icon;
            const isEven = i % 2 === 1;
            return (
              <div
                key={step.step}
                className={`flex flex-col ${isEven ? 'lg:flex-row-reverse' : 'lg:flex-row'} items-center gap-12 lg:gap-20`}
              >
                {/* Image */}
                <div className="w-full lg:w-1/2">
                  <div className="relative rounded-2xl overflow-hidden shadow-2xl aspect-[4/3]">
                    <img
                      src={step.image}
                      alt={step.alt}
                      className="w-full h-full object-cover"
                    />
                    {/* Step badge */}
                    <div className={`absolute top-5 ${isEven ? 'right-5' : 'left-5'} w-14 h-14 ${step.color} rounded-2xl flex items-center justify-center shadow-lg`}>
                      <Icon size={24} className="text-white" />
                    </div>
                  </div>
                </div>

                {/* Content */}
                <div className="w-full lg:w-1/2">
                  <div className="flex items-center gap-4 mb-6">
                    <span className={`text-7xl font-black ${step.textColor} opacity-20 leading-none`}>
                      {step.step}
                    </span>
                    <div className={`h-px flex-1 ${step.lightColor} border-b-2 border-dashed`} style={{ borderColor: 'currentColor', opacity: 0.2 }} />
                  </div>
                  <h3 className="text-3xl sm:text-4xl font-extrabold text-slate-bloom mb-4">
                    {step.title}
                  </h3>
                  <p className="text-gray-500 text-lg leading-relaxed">
                    {step.description}
                  </p>

                  {/* Value tags preview */}
                  {i === 0 && (
                    <div className="mt-8 flex flex-wrap gap-2">
                      {['Teamwork', 'Innovation', 'Excellence', 'Integrity', 'Growth'].map((tag) => (
                        <span
                          key={tag}
                          className="px-3 py-1.5 text-xs font-semibold bg-coral-50 text-coral-500 rounded-full border border-coral-100"
                        >
                          {tag}
                        </span>
                      ))}
                    </div>
                  )}

                  {i === 1 && (
                    <div className="mt-8 grid grid-cols-3 gap-3">
                      {[
                        { label: 'Extra Leave Day', pts: '500 pts' },
                        { label: 'Lunch with CEO', pts: '300 pts' },
                        { label: 'Company Merch', pts: '150 pts' },
                      ].map((r) => (
                        <div key={r.label} className="p-3 bg-gray-50 rounded-xl text-center border border-gray-100">
                          <div className="text-xs font-semibold text-slate-bloom mb-1">{r.label}</div>
                          <div className="text-xs font-bold text-[#5a9ab8]">{r.pts}</div>
                        </div>
                      ))}
                    </div>
                  )}

                  {i === 2 && (
                    <div className="mt-8 grid grid-cols-2 gap-4">
                      {[
                        { label: 'Participation Rate', value: '87%' },
                        { label: 'Values Alignment', value: '94%' },
                        { label: 'Silent Teams', value: '0' },
                        { label: 'Avg. Response', value: '< 2h' },
                      ].map((m) => (
                        <div key={m.label} className="p-4 bg-purple-50 rounded-xl border border-purple-100">
                          <div className="text-2xl font-black text-[#8b77bc] mb-0.5">{m.value}</div>
                          <div className="text-xs text-gray-500 font-medium">{m.label}</div>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
