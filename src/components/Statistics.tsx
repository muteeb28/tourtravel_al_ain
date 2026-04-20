interface Stat {
  value: string;
  label: string;
}

const stats: Stat[] = [
  { value: "12+", label: "Providers Registered" },
  { value: "15,000+", label: "Clients Globally" },
  { value: "98+", label: "Destinations Worldwide" },
  { value: "20+", label: "Services" },
];

export function Statistics() {
  return (
    <section className="py-12 bg-[#212E47]">
      <div className="max-w-7xl mx-auto px-4 grid grid-cols-2 lg:grid-cols-4 gap-8">
        {stats.map((stat) => (
          <div key={stat.label} className="flex flex-col items-center text-center">
            <span className="text-5xl font-bold text-[#CF3425] leading-none mb-2">{stat.value}</span>
            <span className="text-white font-medium text-base">{stat.label}</span>
          </div>
        ))}
      </div>
    </section>
  );
}
