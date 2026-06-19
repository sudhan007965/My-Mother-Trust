import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Props {
  t: any;
}

export default function ProgressBars({ t }: Props) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const bars = [
    { label: t.progress.cancer, current: 1200, target: 2000, color: 'bg-primary' },
    { label: t.progress.blood, current: 50, target: 100, color: 'bg-red-500' },
    { label: t.progress.students, current: 80, target: 150, color: 'bg-accent' },
  ];

  return (
    <section className="py-20 lg:py-28 bg-white" ref={ref}>
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            Our Goals
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Impact Progress
          </h2>
        </div>
        <div className="space-y-10">
          {bars.map((b, i) => {
            const pct = Math.min(100, (b.current / b.target) * 100);
            return (
              <div
                key={i}
                className={`transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
                }`}
                style={{ transitionDelay: `${i * 200}ms` }}
              >
                <div className="flex justify-between mb-3">
                  <span className="font-semibold text-gray-800">{b.label}</span>
                  <span className="text-gray-500 text-sm font-medium">
                    {b.current.toLocaleString()} / {b.target.toLocaleString()}
                  </span>
                </div>
                <div className="h-4 bg-gray-100 rounded-full overflow-hidden">
                  <div
                    className={`h-full ${b.color} rounded-full transition-all duration-[1500ms] ease-out`}
                    style={{ width: isVisible ? `${pct}%` : '0%' }}
                  />
                </div>
                <div className="mt-2 text-right text-xs text-gray-400 font-medium">
                  {Math.round(pct)}% achieved
                </div>
              </div>
            );
          })}
        </div>
      </div>
    </section>
  );
}
