import { useCountUp } from '../hooks/useScrollAnimation';

interface Props {
  t: any;
}

export default function ImpactStats({ t }: Props) {
  const years = useCountUp(3, 2000);
  const donors = useCountUp(50, 2000);
  const reached = useCountUp(1000, 2500);
  const programs = useCountUp(10, 2000);

  const stats = [
    { value: years.count, suffix: '+', label: t.impact.years, ref: years.ref },
    { value: donors.count, suffix: '+', label: t.impact.donors, ref: donors.ref },
    { value: reached.count, suffix: '+', label: t.impact.reached, ref: reached.ref },
    { value: programs.count, suffix: '+', label: t.impact.programs, ref: programs.ref },
  ];

  return (
    <section className="bg-light">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14">
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-8">
          {stats.map((s, i) => (
            <div key={i} ref={s.ref} className="text-center">
              <div className="text-4xl lg:text-5xl font-bold text-primary mb-2 tabular-nums">
                {s.value}{s.suffix}
              </div>
              <div className="text-gray-600 text-sm font-medium">{s.label}</div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
