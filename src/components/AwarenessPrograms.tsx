import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { FileText, Eye, GraduationCap, TreePine, HeartPulse, HandHeart, Flag, BookOpen } from 'lucide-react';

interface Props {
  t: any;
}

const activities = [
  {
    icon: <FileText className="w-6 h-6" />,
    title: 'AIDS Awareness Meeting',
    desc: 'Promoting awareness about AIDS, its prevention, and treatment methods to the community.',
    image: 'https://images.pexels.com/photos/7659564/pexels-photo-7659564.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: <HeartPulse className="w-6 h-6" />,
    title: 'Cancer Prevention Awareness',
    desc: 'Encouraging early detection and prevention through cancer awareness programs.',
    image: 'https://images.pexels.com/photos/7659570/pexels-photo-7659570.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: <GraduationCap className="w-6 h-6" />,
    title: 'Career Counseling Centre',
    desc: 'Providing guidance and counseling to help individuals choose the right career path.',
    image: 'https://images.pexels.com/photos/5905700/pexels-photo-5905700.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: <BookOpen className="w-6 h-6" />,
    title: 'Education Material Distribution',
    desc: 'Distributing essential educational materials to poor students to support their studies.',
    image: 'https://images.pexels.com/photos/5905445/pexels-photo-5905445.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: <TreePine className="w-6 h-6" />,
    title: 'Environmental Awareness & Tree Planting',
    desc: 'Organizing environmental awareness programs and tree planting initiatives.',
    image: 'https://images.pexels.com/photos/1547813/pexels-photo-1547813.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: <HandHeart className="w-6 h-6" />,
    title: 'Guidance Services Program',
    desc: 'Providing support to poor widows, uncared old aged persons, and poor disabled persons.',
    image: 'https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
  {
    icon: <Flag className="w-6 h-6" />,
    title: 'National Importance Day Meetings',
    desc: 'Conducting meetings to honor and raise awareness on days of national importance.',
    image: 'https://images.pexels.com/photos/2909591/pexels-photo-2909591.jpeg?auto=compress&cs=tinysrgb&w=600',
  },
];

export default function AwarenessPrograms({ t }: Props) {
  const { ref, isVisible } = useScrollAnimation(0.1);

  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            Current Work
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            Our Present Activities
          </h2>
        </div>

        <div className="grid sm:grid-cols-2 lg:grid-cols-3 gap-6">
          {activities.map((a, i) => (
            <div
              key={i}
              className={`group bg-white rounded-2xl overflow-hidden border border-gray-100 shadow-sm hover:shadow-lg transition-all duration-300 hover:-translate-y-1 ${
                isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
              }`}
              style={{ transitionDelay: `${i * 80}ms` }}
            >
              <div className="aspect-[16/10] overflow-hidden bg-gray-100">
                <img
                  src={a.image}
                  alt={a.title}
                  className="w-full h-full object-cover transition-transform duration-500 group-hover:scale-105"
                  loading="lazy"
                />
              </div>
              <div className="p-6">
                <div className="flex items-center gap-2 mb-3">
                  <div className="w-8 h-8 rounded-lg bg-light flex items-center justify-center text-primary">
                    {a.icon}
                  </div>
                  <h3 className="font-bold text-gray-900">{a.title}</h3>
                </div>
                <p className="text-gray-600 text-sm leading-relaxed">{a.desc}</p>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
