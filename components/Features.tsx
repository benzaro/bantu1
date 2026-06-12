import {
  Users,
  Award,
  BarChart3,
  Zap,
  Bell,
  Shield,
  MessageSquareHeart,
  Calendar,
} from 'lucide-react';

const features = [
  {
    icon: MessageSquareHeart,
    color: '#FF6F61',
    bg: '#fff3f2',
    title: 'Peer-to-Peer Recognition',
    description:
      'Any employee can recognize a colleague publicly or privately with a heartfelt message, points from their monthly giving balance, and at least one company value tag.',
  },
  {
    icon: Award,
    color: '#8ABAD3',
    bg: '#f0f8fc',
    title: 'Manager Awards',
    description:
      'HR teams issue larger budgeted awards — spot bonuses, project completions — drawn from department budgets, visually distinct from peer recognition.',
  },
  {
    icon: BarChart3,
    color: '#B2A4D4',
    bg: '#f5f3fc',
    title: 'Real-Time Analytics',
    description:
      'Live dashboards tracking participation rates, values alignment, silent teams, redemption trends, and outstanding points liability — all exportable to PDF and Excel.',
  },
  {
    icon: Zap,
    color: '#FBDB4B',
    bg: '#fffdf0',
    title: 'Gamification',
    description:
      'Leaderboards, recognition streaks, and a curated badge set keep engagement high. All toggleable per company — you decide how playful your culture is.',
  },
  {
    icon: Calendar,
    color: '#FF6F61',
    bg: '#fff3f2',
    title: 'Milestones & Celebrations',
    description:
      'Automated celebration posts for birthdays, work anniversaries, and onboarding milestones — with custom messages and configurable point awards from HR.',
  },
  {
    icon: Users,
    color: '#8ABAD3',
    bg: '#f0f8fc',
    title: 'Group Recognition',
    description:
      'Recognize an entire team in one post. Choose to split points equally or duplicate them for each recipient — the ledger handles every entry automatically.',
  },
  {
    icon: Bell,
    color: '#B2A4D4',
    bg: '#f5f3fc',
    title: 'Smart Nudges',
    description:
      'Automated reminders when teams go silent, expiring-points alerts before month-end, and milestone prompts — delivered in-app and by email on your preferred schedule.',
  },
  {
    icon: Shield,
    color: '#FBDB4B',
    bg: '#fffdf0',
    title: 'Enterprise-Grade Security',
    description:
      'MFA for all admin roles, immutable audit logs, Botswana Data Protection Act compliance, and data residency in GCP africa-south1 — keeping your people\'s data safe.',
  },
];

export default function Features() {
  return (
    <section id="features" className="py-24 lg:py-32 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        {/* Header */}
        <div className="text-center mb-16">
          <span className="inline-block text-coral-500 font-semibold text-sm tracking-widest uppercase mb-4">
            Platform Features
          </span>
          <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-bloom tracking-tight mb-5">
            Everything you need to build{' '}
            <br className="hidden sm:block" />
            a thriving culture
          </h2>
          <p className="text-gray-500 text-lg max-w-2xl mx-auto leading-relaxed">
            From the first recognition post to a comprehensive analytics suite, Bantu Bloom is designed to grow with your organization.
          </p>
        </div>

        {/* Feature grid */}
        <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-5">
          {features.map((feature) => {
            const Icon = feature.icon;
            return (
              <div
                key={feature.title}
                className="group bg-white rounded-2xl p-6 border border-gray-100 hover:border-gray-200 hover:shadow-lg transition-all duration-300 hover:-translate-y-1"
              >
                <div
                  className="w-12 h-12 rounded-xl flex items-center justify-center mb-5"
                  style={{ backgroundColor: feature.bg }}
                >
                  <Icon size={22} style={{ color: feature.color }} />
                </div>
                <h3 className="text-base font-bold text-slate-bloom mb-2">{feature.title}</h3>
                <p className="text-sm text-gray-500 leading-relaxed">{feature.description}</p>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
