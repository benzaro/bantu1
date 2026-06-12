const stats = [
  { value: '3.2×', label: 'More likely to stay', desc: 'Employees who feel recognized are far less likely to leave' },
  { value: '41%', label: 'Lower absenteeism', desc: 'Recognition cultures reduce sick days and disengagement' },
  { value: '21%', label: 'Higher profitability', desc: 'Highly engaged teams outperform peers consistently' },
  { value: '89%', label: 'Improved morale', desc: 'Employees report better workplace satisfaction' },
];

export default function Stats() {
  return (
    <section className="bg-coral-500 py-16">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8 lg:gap-0 lg:divide-x lg:divide-white/20">
          {stats.map((stat) => (
            <div key={stat.label} className="text-center px-6">
              <div className="text-4xl sm:text-5xl font-extrabold text-white mb-1">
                {stat.value}
              </div>
              <div className="text-white font-semibold text-sm mb-1">{stat.label}</div>
              <div className="text-white/70 text-xs leading-relaxed hidden sm:block">{stat.desc}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
