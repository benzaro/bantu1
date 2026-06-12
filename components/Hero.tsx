import { ArrowRight, Play, Star } from 'lucide-react';

export default function Hero() {
  return (
    <section className="relative min-h-screen flex items-center overflow-hidden bg-slate-bloom">
      {/* Background image with overlay */}
      <div className="absolute inset-0">
        <img
          src="https://images.unsplash.com/photo-1522202176988-66273c2fd55f?w=1800&q=80&fit=crop"
          alt="Team collaboration"
          className="w-full h-full object-cover"
        />
        <div className="absolute inset-0 bg-gradient-to-r from-slate-bloom/95 via-slate-bloom/80 to-slate-bloom/40" />
      </div>

      {/* Decorative blobs */}
      <div className="absolute top-32 right-8 w-72 h-72 bg-coral-500/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-20 right-1/3 w-56 h-56 bg-[#8ABAD3]/20 rounded-full blur-3xl pointer-events-none" />

      <div className="relative max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-32 lg:py-40 w-full">
        <div className="max-w-2xl">
          {/* Badge */}
          <div className="inline-flex items-center gap-2 px-4 py-2 rounded-full bg-white/10 backdrop-blur-sm border border-white/20 text-white text-sm font-medium mb-8 animate-fade-in">
            <Star size={14} className="text-[#FBDB4B] fill-[#FBDB4B]" />
            Employee Recognition Platform
            <Star size={14} className="text-[#FBDB4B] fill-[#FBDB4B]" />
          </div>

          {/* Headline */}
          <h1 className="text-5xl sm:text-6xl lg:text-7xl font-extrabold text-white leading-[1.08] tracking-tight mb-6 animate-fade-up">
            Where Great Work
            <br />
            <span className="text-coral-500">Gets Recognized.</span>
          </h1>

          {/* Subheadline */}
          <p className="text-lg sm:text-xl text-white/75 leading-relaxed mb-10 max-w-xl animate-fade-up animation-delay-200">
            Bantu Bloom helps companies build cultures of genuine appreciation — through peer recognition, meaningful rewards, and real-time insights that keep teams thriving.
          </p>

          {/* CTAs */}
          <div className="flex flex-col sm:flex-row gap-4 animate-fade-up animation-delay-400">
            <a
              href="#cta"
              className="inline-flex items-center justify-center gap-2 px-7 py-4 bg-coral-500 text-white font-semibold rounded-xl hover:bg-coral-600 transition-all duration-200 shadow-lg shadow-coral-500/30 hover:shadow-coral-500/50 hover:-translate-y-0.5 group"
            >
              Request a Demo
              <ArrowRight size={18} className="transition-transform group-hover:translate-x-0.5" />
            </a>
            <a
              href="#how-it-works"
              className="inline-flex items-center justify-center gap-2.5 px-7 py-4 bg-white/10 backdrop-blur-sm text-white font-semibold rounded-xl border border-white/20 hover:bg-white/20 transition-all duration-200 group"
            >
              <span className="w-8 h-8 rounded-full bg-white/20 flex items-center justify-center group-hover:bg-white/30 transition-colors">
                <Play size={12} className="fill-white ml-0.5" />
              </span>
              See How It Works
            </a>
          </div>

          {/* Social proof mini */}
          <div className="mt-12 flex items-center gap-6 animate-fade-up animation-delay-600">
            <div className="flex -space-x-3">
              {[
                'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face',
                'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face',
              ].map((src, i) => (
                <img
                  key={i}
                  src={src}
                  alt="User"
                  className="w-9 h-9 rounded-full border-2 border-slate-bloom object-cover"
                />
              ))}
            </div>
            <div className="text-white/80 text-sm">
              <span className="text-white font-semibold">500+</span> employees recognized this week
            </div>
          </div>
        </div>
      </div>

      {/* Scroll indicator */}
      <div className="absolute bottom-8 left-1/2 -translate-x-1/2 flex flex-col items-center gap-1 text-white/40 animate-bounce">
        <div className="w-px h-8 bg-gradient-to-b from-white/40 to-transparent" />
      </div>
    </section>
  );
}
