import { Landmark, CheckCircle2, Shield, CreditCard } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Props {
  t: any;
}

export default function TrustBadges({ t }: Props) {
  const { ref, isVisible } = useScrollAnimation(0.2);

  const badges = [
    { label: t.trustBadges.pan, value: 'AAHTM5464F', icon: <Landmark className="w-6 h-6" /> },
    { label: t.trustBadges.csr, value: 'CSR00090311', icon: <CheckCircle2 className="w-6 h-6" /> },
    { label: t.trustBadges.cert12a, value: '12A Certified', icon: <Shield className="w-6 h-6" /> },
    { label: t.trustBadges.tax80g, value: '80G Tax Exempt', icon: <CreditCard className="w-6 h-6" /> },
  ];

  return (
    <section className="bg-white border-b border-gray-100">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-8" ref={ref}>
        <div className="grid grid-cols-2 lg:grid-cols-4 gap-4">
          {badges.map((b, i) => (
            <div
              key={i}
              className={`bg-white rounded-xl border border-gray-100 p-5 flex items-center gap-4 shadow-sm hover:shadow-md transition-all duration-300 hover:-translate-y-0.5 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${i * 100}ms` }}
            >
              <div className="w-11 h-11 rounded-lg bg-light flex items-center justify-center text-primary shrink-0">
                {b.icon}
              </div>
              <div className="min-w-0">
                <p className="text-[11px] text-gray-500 uppercase tracking-wider font-semibold">{b.label}</p>
                <p className="font-semibold text-gray-900 text-sm truncate">{b.value}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
