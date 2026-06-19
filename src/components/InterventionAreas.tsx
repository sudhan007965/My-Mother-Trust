import { Activity, Heart, Users, BookOpen, Baby, HandHeart, Leaf, AlertTriangle, Shield, Sun, Droplets, Sprout } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Props {
  t: any;
}

const interventions = [
  { icon: <Activity className="w-6 h-6" />, text: 'Cancer awareness, prevention, control, treatment and rehabilitation' },
  { icon: <Heart className="w-6 h-6" />, text: 'Health education and promotion' },
  { icon: <Users className="w-6 h-6" />, text: 'Services to elderly and old aged persons' },
  { icon: <BookOpen className="w-6 h-6" />, text: 'Education and skill development for youth' },
  { icon: <Sun className="w-6 h-6" />, text: 'Women equality, empowerment and better survival' },
  { icon: <Baby className="w-6 h-6" />, text: 'Children welfare, care, education and health' },
  { icon: <HandHeart className="w-6 h-6" />, text: 'Special children: disabled, HIV+, orphaned, street children' },
  { icon: <Leaf className="w-6 h-6" />, text: 'Farmer support, organic agriculture and environmental protection' },
  { icon: <AlertTriangle className="w-6 h-6" />, text: 'Communicable disease prevention: Dengue, AIDS, COVID-19' },
  { icon: <Users className="w-6 h-6" />, text: 'Awareness for socially excluded communities' },
  { icon: <Shield className="w-6 h-6" />, text: 'Disaster relief and rehabilitation' },
  { icon: <Sprout className="w-6 h-6" />, text: 'Tree planting and groundwater level raising' },
];

export default function InterventionAreas({ t }: Props) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="text-center mb-12">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            Our Focus
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {t.interventionTitle}
          </h2>
        </div>
        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-5">
          {interventions.map((item, i) => (
            <div
              key={i}
              className={`flex items-start gap-4 p-5 rounded-2xl bg-gray-50 hover:bg-light border border-transparent hover:border-primary/10 transition-all duration-300 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
              style={{ transitionDelay: `${i * 60}ms` }}
            >
              <div className="w-11 h-11 rounded-xl bg-white flex items-center justify-center text-primary shadow-sm group-hover:bg-primary group-hover:text-white transition-colors duration-300 shrink-0">
                {item.icon}
              </div>
              <p className="text-gray-700 text-sm leading-relaxed pt-2">{item.text}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
