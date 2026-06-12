import { Heart, MessageCircle, ThumbsUp } from 'lucide-react';

const posts = [
  {
    sender: { name: 'Amara Sesay', avatar: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?w=80&h=80&fit=crop&crop=face', role: 'Product Designer' },
    recipient: { name: 'Lebo Mokoena', avatar: 'https://images.unsplash.com/photo-1531123897727-8f129e1688ce?w=80&h=80&fit=crop&crop=face', role: 'Engineer' },
    message: "Lebo went above and beyond to deliver the payment integration before the deadline. Your calm under pressure kept the whole team inspired. You're a true rockstar!",
    values: ['Excellence', 'Teamwork'],
    points: 100,
    reactions: { hearts: 12, likes: 8, comments: 3 },
    time: '2 hours ago',
    bgColor: 'bg-coral-50',
    borderColor: 'border-coral-100',
    accentColor: '#FF6F61',
  },
  {
    sender: { name: 'Thabo Nkosi', avatar: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?w=80&h=80&fit=crop&crop=face', role: 'CEO' },
    recipient: { name: 'Naledi Chiepe', avatar: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?w=80&h=80&fit=crop&crop=face', role: 'HR Manager' },
    message: "The onboarding program Naledi designed has completely transformed how new starters feel on their first week. 3 people mentioned it in their 30-day check-ins!",
    values: ['Innovation', 'Growth'],
    points: 150,
    reactions: { hearts: 21, likes: 15, comments: 7 },
    time: '5 hours ago',
    bgColor: 'bg-blue-50',
    borderColor: 'border-blue-100',
    accentColor: '#8ABAD3',
  },
  {
    sender: { name: 'Kagiso Sithole', avatar: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?w=80&h=80&fit=crop&crop=face', role: 'Sales Lead' },
    recipient: { name: 'Mpho Dingake', avatar: 'https://images.unsplash.com/photo-1438761681033-6461ffad8d80?w=80&h=80&fit=crop&crop=face', role: 'Support Specialist' },
    message: "Mpho handled a very difficult client call with so much patience and professionalism. She turned a frustrated customer into our biggest advocate. Incredible!",
    values: ['Integrity', 'Empathy'],
    points: 75,
    reactions: { hearts: 9, likes: 6, comments: 2 },
    time: '1 day ago',
    bgColor: 'bg-purple-50',
    borderColor: 'border-purple-100',
    accentColor: '#B2A4D4',
  },
];

export default function RecognitionFeed() {
  return (
    <section className="py-24 lg:py-32 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="flex flex-col lg:flex-row items-center gap-16 lg:gap-24">
          {/* Left: content */}
          <div className="w-full lg:w-2/5">
            <span className="inline-block text-coral-500 font-semibold text-sm tracking-widest uppercase mb-4">
              Live Recognition Feed
            </span>
            <h2 className="text-4xl sm:text-5xl font-extrabold text-slate-bloom tracking-tight mb-6">
              Recognition that's{' '}
              <span className="text-coral-500">seen, felt, and celebrated</span>
            </h2>
            <p className="text-gray-500 text-lg leading-relaxed mb-6">
              A real-time social feed where every act of appreciation is visible to the whole company — building a culture of gratitude one recognition at a time.
            </p>
            <p className="text-gray-500 text-lg leading-relaxed mb-8">
              React with emojis, drop encouraging comments, and watch your colleagues light up knowing their work truly matters.
            </p>

            <div className="grid grid-cols-2 gap-4">
              {[
                { label: 'Company-wide feed', color: '#FF6F61' },
                { label: 'Team-level view', color: '#8ABAD3' },
                { label: 'Private recognition', color: '#B2A4D4' },
                { label: 'Value tags', color: '#FBDB4B' },
              ].map((item) => (
                <div key={item.label} className="flex items-center gap-2.5">
                  <div className="w-2.5 h-2.5 rounded-full flex-shrink-0" style={{ backgroundColor: item.color }} />
                  <span className="text-sm text-gray-600 font-medium">{item.label}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Right: Feed mockup */}
          <div className="w-full lg:w-3/5 space-y-4">
            {posts.map((post, i) => (
              <div
                key={i}
                className={`${post.bgColor} ${post.borderColor} border rounded-2xl p-5 hover:shadow-md transition-shadow duration-300`}
              >
                {/* Header */}
                <div className="flex items-start justify-between mb-3">
                  <div className="flex items-center gap-3">
                    <div className="relative">
                      <img src={post.sender.avatar} alt={post.sender.name} className="w-10 h-10 rounded-full object-cover" />
                      <img
                        src={post.recipient.avatar}
                        alt={post.recipient.name}
                        className="w-7 h-7 rounded-full object-cover absolute -bottom-1 -right-1 border-2 border-white"
                      />
                    </div>
                    <div>
                      <div className="text-sm font-bold text-slate-bloom">
                        {post.sender.name}{' '}
                        <span className="font-normal text-gray-400">recognized</span>{' '}
                        {post.recipient.name}
                      </div>
                      <div className="text-xs text-gray-400">{post.time}</div>
                    </div>
                  </div>
                  <div
                    className="text-xs font-bold px-3 py-1 rounded-full text-white"
                    style={{ backgroundColor: post.accentColor }}
                  >
                    +{post.points} pts
                  </div>
                </div>

                {/* Message */}
                <p className="text-sm text-gray-600 leading-relaxed mb-3">"{post.message}"</p>

                {/* Value tags */}
                <div className="flex flex-wrap gap-1.5 mb-3">
                  {post.values.map((v) => (
                    <span
                      key={v}
                      className="text-xs font-semibold px-2.5 py-1 rounded-full bg-white border"
                      style={{ color: post.accentColor, borderColor: post.accentColor + '40' }}
                    >
                      {v}
                    </span>
                  ))}
                </div>

                {/* Reactions */}
                <div className="flex items-center gap-4 text-xs text-gray-400">
                  <button className="flex items-center gap-1 hover:text-coral-500 transition-colors">
                    <Heart size={13} />
                    {post.reactions.hearts}
                  </button>
                  <button className="flex items-center gap-1 hover:text-[#5a9ab8] transition-colors">
                    <ThumbsUp size={13} />
                    {post.reactions.likes}
                  </button>
                  <button className="flex items-center gap-1 hover:text-gray-600 transition-colors">
                    <MessageCircle size={13} />
                    {post.reactions.comments}
                  </button>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </section>
  );
}
