import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { Activity, Package, Scissors, HeartPulse, Stethoscope, TreePine, Wrench, Briefcase, GraduationCap, Monitor } from 'lucide-react';

interface Props {
  t: any;
}

const futureActivities = [
  { icon: <Activity className="w-5 h-5" />, text: 'Awareness Program on Cancer & AIDS' },
  { icon: <Package className="w-5 h-5" />, text: 'Helpage Package Distribution' },
  { icon: <Scissors className="w-5 h-5" />, text: 'Free Tailoring Training for Poor Women' },
  { icon: <HeartPulse className="w-5 h-5" />, text: 'Disaster Relief Service Program' },
  { icon: <Stethoscope className="w-5 h-5" />, text: 'Medical Camp Programs' },
  { icon: <TreePine className="w-5 h-5" />, text: 'Environmental Protection & Tree Planting' },
];

const futureTrainings = [
  { icon: <Scissors className="w-5 h-5" />, text: 'Beautician Course' },
  { icon: <Briefcase className="w-5 h-5" />, text: 'Leather Bag Production' },
  { icon: <Wrench className="w-5 h-5" />, text: 'Automobile Repairs' },
  { icon: <Briefcase className="w-5 h-5" />, text: 'Jute Bag Production' },
  { icon: <GraduationCap className="w-5 h-5" />, text: 'Health Assistant / Nursing Course' },
  { icon: <Monitor className="w-5 h-5" />, text: 'Computer DTP Works' },
];

export default function FuturePrograms({ t }: Props) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            Coming Soon
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Our Future Activities
          </h2>
          <p className="text-gray-500 mt-3 max-w-xl mx-auto">
            Empowering communities through upcoming programs and initiatives.
          </p>
        </div>

        <div className="grid lg:grid-cols-2 gap-10">
          {/* Future Activities */}
          <div
            className={`bg-gradient-to-br from-light to-white rounded-3xl p-8 border border-primary/10 transition-all duration-700 delay-100 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-primary" />
              Planned Activities
            </h3>
            <div className="space-y-4">
              {futureActivities.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-sm transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-light flex items-center justify-center text-primary">
                    {item.icon}
                  </div>
                  <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>

          {/* Future Training Programs */}
          <div
            className={`bg-gradient-to-br from-light to-white rounded-3xl p-8 border border-primary/10 transition-all duration-700 delay-200 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
            }`}
          >
            <h3 className="text-xl font-bold text-gray-900 mb-6 flex items-center gap-2">
              <span className="w-2 h-2 rounded-full bg-accent" />
              Training Programs for Youth
            </h3>
            <div className="space-y-4">
              {futureTrainings.map((item, i) => (
                <div
                  key={i}
                  className="flex items-center gap-3 p-3 rounded-xl bg-white border border-gray-100 hover:border-primary/20 hover:shadow-sm transition-all"
                >
                  <div className="w-9 h-9 rounded-lg bg-light flex items-center justify-center text-primary">
                    {item.icon}
                  </div>
                  <span className="text-gray-700 text-sm font-medium">{item.text}</span>
                </div>
              ))}
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
