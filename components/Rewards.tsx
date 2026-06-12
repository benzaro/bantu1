import { Coins, CheckCircle2, ArrowRight } from 'lucide-react';

const rewardItems = [
  {
    title: 'Extra Leave Day',
    pts: '500 pts',
    image: 'https://images.unsplash.com/photo-1506905925346-21bda4d32df4?w=400&q=80&fit=crop',
    tag: 'Most Popular',
    tagColor: 'bg-coral-500',
  },
  {
    title: 'Lunch with Leadership',
    pts: '300 pts',
    image: 'https://images.unsplash.com/photo-1414235077428-338989a2e8c0?w=400&q=80&fit=crop',
    tag: 'Exclusive',
    tagColor: 'bg-[#B2A4D4]',
  },
  {
    title: 'Professional Development',
    pts: '800 pts',
    image: 'https://images.unsplash.com/photo-1501504905252-473c47e087f8?w=400&q=80&fit=crop',
    tag: 'Growth',
    tagColor: 'bg-[#8ABAD3]',
  },
  {
    title: 'Company Branded Kit',
    pts: '200 pts',
    image: 'https://images.unsplash.com/photo-1556742049-0cfed4f6a45d?w=400&q=80&fit=crop',
    tag: 'New',
    tagColor: 'bg-[#FBDB4B] text-slate-bloom',
  },
];

const benefits = [
  'Custom rewards curated by your HR team',
  'Points carry real Pula value — fully configurable',
  'Every redemption is audit-logged and tracked',
  'HR-managed fulfilment with status notifications',
  'Points liability reporting for finance teams',
  'Velocity checks and fraud prevention built in',
];

export default function Rewards() {
  return (
    <section id="rewards" className="py-24 lg:py-32 bg-white overflow-hidden">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left: content */}
          <div className="w-full lg:w-2/5">
            <span className="inline-block text-coral-500 font-semibold text-sm tracking-widest uppercase mb-4">
              Rewards Marketplace
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-bloom tracking-tight mb-6">
              Points that mean{' '}
              <span className="text-coral-500">something real</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              Your company defines the rewards that resonate — from extra leave to curated experiences. Employees redeem points they've genuinely earned, making every reward feel deserved.
            </p>

            <ul className="space-y-3 mb-10">
              {benefits.map((b) => (
                <li key={b} className="flex items-start gap-3">
                  <CheckCircle2 size={18} className="text-coral-500 mt-0.5 shrink-0" />
                  <span className="text-gray-600 text-sm">{b}</span>
                </li>
              ))}
            </ul>

            {/* Points wallet mockup */}
            <div className="bg-gradient-to-br from-slate-bloom to-[#2d3f57] rounded-2xl p-6 text-white shadow-xl">
              <div className="flex items-center gap-2 mb-5">
                <Coins size={18} className="text-[#FBDB4B]" />
                <span className="text-sm font-semibold text-white/80">Your Points Wallet</span>
              </div>
              <div className="grid grid-cols-2 gap-4">
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-3xl font-black text-white">1,240</div>
                  <div className="text-xs text-white/60 mt-1">Earned points</div>
                  <div className="text-xs text-[#FBDB4B] mt-0.5 font-medium">≈ P 248.00</div>
                </div>
                <div className="bg-white/10 rounded-xl p-4">
                  <div className="text-3xl font-black text-white">350</div>
                  <div className="text-xs text-white/60 mt-1">Giving balance</div>
                  <div className="text-xs text-[#8ABAD3] mt-0.5 font-medium">Resets monthly</div>
                </div>
              </div>
            </div>
          </div>

          {/* Right: reward cards */}
          <div className="w-full lg:w-3/5">
            <div className="grid grid-cols-2 gap-4">
              {rewardItems.map((item, i) => (
                <div
                  key={item.title}
                  className={`group relative rounded-2xl overflow-hidden shadow-md hover:shadow-xl transition-all duration-300 hover:-translate-y-1 ${
                    i === 0 ? 'lg:mt-8' : i === 3 ? 'lg:-mt-8' : ''
                  }`}
                >
                  <div className="aspect-[4/3]">
                    <img
                      src={item.image}
                      alt={item.title}
                      className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
                    />
                  </div>
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/10 to-transparent" />
                  <div className="absolute top-3 left-3">
                    <span className={`px-2.5 py-1 text-xs font-bold text-white rounded-full ${item.tagColor}`}>
                      {item.tag}
                    </span>
                  </div>
                  <div className="absolute bottom-0 left-0 right-0 p-4">
                    <div className="text-white font-bold text-sm mb-1">{item.title}</div>
                    <div className="text-white/80 text-xs font-semibold">{item.pts}</div>
                  </div>
                </div>
              ))}
            </div>

            <div className="mt-6 text-center">
              <a
                href="#cta"
                className="inline-flex items-center gap-2 text-sm font-semibold text-coral-500 hover:text-coral-600 transition-colors group"
              >
                Build your rewards catalogue
                <ArrowRight size={16} className="transition-transform group-hover:translate-x-0.5" />
              </a>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
