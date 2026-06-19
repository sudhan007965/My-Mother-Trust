import { useState } from 'react';
import { Activity, Shield, Stethoscope, BookOpen, Briefcase, GraduationCap, TreePine, Droplets, Users } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Props {
  t: any;
}

const healthPrograms = [
  {
    icon: <Activity className="w-8 h-8" />,
    title: 'Cancer Support',
    desc: 'Awareness campaigns, early detection camps, and patient rehabilitation programs across Tamil Nadu.',
    status: 'active',
  },
  {
    icon: <Shield className="w-8 h-8" />,
    title: 'AIDS Awareness',
    desc: 'Prevention education, destigmatization drives, and treatment access facilitation programs.',
    status: 'active',
  },
  {
    icon: <Stethoscope className="w-8 h-8" />,
    title: 'Medical Camps',
    desc: 'Free eye treatment, blood typing, and diagnostic health camps in rural communities.',
    status: 'active',
  },
];

const educationPrograms = [
  {
    icon: <BookOpen className="w-8 h-8" />,
    title: 'Education Materials',
    desc: 'Books and stationery distribution for underprivileged students in government schools.',
    status: 'active',
  },
  {
    icon: <Briefcase className="w-8 h-8" />,
    title: 'Career Counseling',
    desc: 'Employment and entrepreneurship guidance for youth transitioning from education to work.',
    status: 'expanding',
  },
  {
    icon: <GraduationCap className="w-8 h-8" />,
    title: 'Vocational Training',
    desc: 'Beautician, tailoring, computer, and nursing courses for women and youth.',
    status: 'active',
  },
];

const communityPrograms = [
  {
    icon: <TreePine className="w-8 h-8" />,
    title: 'Tree Planting',
    desc: 'Sapling drives and environmental awareness campaigns in schools and public spaces.',
    status: 'active',
  },
  {
    icon: <Droplets className="w-8 h-8" />,
    title: 'Blood Donation',
    desc: 'Camps in partnership with Government Medical College, Tiruvarur.',
    status: 'active',
  },
  {
    icon: <Users className="w-8 h-8" />,
    title: 'Women Empowerment',
    desc: 'SHG formation, microfinance support, and widow welfare programs.',
    status: 'expanding',
  },
];

export default function Programs({ t }: Props) {
  const [tab, setTab] = useState<'health' | 'education' | 'community'>('health');
  const { ref, isVisible } = useScrollAnimation(0.1);

  const map: Record<string, any[]> = {
    health: healthPrograms,
    education: educationPrograms,
    community: communityPrograms,
  };

  const statusClass = (s: string) => {
    if (s === 'active') return 'bg-green-100 text-green-700';
    if (s === 'expanding') return 'bg-amber-100 text-amber-700';
    return 'bg-gray-100 text-gray-600';
  };

  const tabs = ['health', 'education', 'community'] as const;

  return (
    <section id="programs" className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="text-center mb-10">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            What We Do
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {t.programsTitle}
          </h2>
        </div>

        <div
          className={`flex justify-center gap-2 mb-10 transition-all duration-700 delay-100 ${
            isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
          }`}
        >
          {tabs.map((k) => (
            <button
              key={k}
              onClick={() => setTab(k)}
              className={`px-5 py-2.5 rounded-xl text-sm font-semibold transition-all duration-200 ${
                tab === k
                  ? 'bg-primary text-white shadow-md'
                  : 'bg-white text-gray-600 hover:bg-gray-100 border border-gray-200'
              }`}
            >
              {t.programTabs[k]}
            </button>
          ))}
        </div>

        <div className="grid md:grid-cols-3 gap-6">
          {map[tab].map((p, i) => (
            <div
              key={`${tab}-${i}`}
              className={`bg-white rounded-2xl border border-gray-100 p-7 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 group ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${200 + i * 100}ms` }}
            >
              <div className="w-14 h-14 rounded-xl bg-light flex items-center justify-center text-primary mb-5 group-hover:bg-primary group-hover:text-white transition-colors duration-300">
                {p.icon}
              </div>
              <div className="flex items-center justify-between mb-3">
                <h3 className="font-bold text-gray-900 text-lg">{p.title}</h3>
                <span className={`text-[11px] px-2.5 py-1 rounded-full font-semibold uppercase tracking-wide ${statusClass(p.status)}`}>
                  {t.status[p.status]}
                </span>
              </div>
              <p className="text-gray-600 text-sm leading-relaxed">{p.desc}</p>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
