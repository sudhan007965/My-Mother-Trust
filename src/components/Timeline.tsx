import { Calendar } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';
import { useEvents } from '../hooks/useSupabase';

interface Props {
  t: any;
}

export default function Timeline({ t }: Props) {
  const { ref, isVisible } = useScrollAnimation(0.1);
  const { events, loading } = useEvents();

  const displayEvents = loading || events.length === 0
    ? [
        {
          date: 'June 2025',
          title: 'Blood Donation Camp at Pulivalam',
          desc: '50 donors participated, organized in partnership with Tiruvarur Government Medical College.',
        },
        {
          date: 'May 2025',
          title: 'Cancer Awareness Drive at Thiruvarur Bus Station',
          desc: 'Pamphlet distribution led by City Police Inspector Ramesh, reaching hundreds of commuters.',
        },
        {
          date: 'April 2025',
          title: 'Free Eye Camp & Sapling Distribution',
          desc: 'Held at Kitaramkondan Thiagarajah School, providing eye check-ups and tree saplings.',
        },
        {
          date: 'Earlier',
          title: 'Cancer Awareness at Thiruvika Govt College',
          desc: 'Blood typing and pamphlet distribution to over 1000 students.',
        },
      ]
    : events.map((e) => ({
        date: e.event_date
          ? new Date(e.event_date).toLocaleDateString('en-IN', { month: 'long', year: 'numeric' })
          : 'Recent',
        title: e.title,
        desc: e.description || '',
      }));

  return (
    <section className="py-20 lg:py-28 bg-gray-50">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8" ref={ref}>
        <div className="text-center mb-14">
          <span className="text-xs font-bold text-primary uppercase tracking-widest mb-2 block">
            Updates
          </span>
          <h2
            className={`text-3xl lg:text-4xl font-bold text-gray-900 transition-all duration-700 ${
              isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
            }`}
          >
            {t.timelineTitle}
          </h2>
        </div>
        <div className="relative">
          <div className="absolute left-4 lg:left-1/2 top-0 bottom-0 w-0.5 bg-primary/20 -translate-x-1/2" />
          {displayEvents.map((e, i) => (
            <div
              key={i}
              className={`relative flex items-start gap-6 lg:gap-12 mb-12 last:mb-0 ${
                i % 2 === 0 ? 'lg:flex-row' : 'lg:flex-row-reverse'
              }`}
            >
              <div className="hidden lg:block w-1/2" />
              <div className="absolute left-4 lg:left-1/2 w-4 h-4 bg-primary rounded-full border-4 border-white -translate-x-1/2 mt-2 shadow-md z-10" />
              <div
                className={`ml-12 lg:ml-0 lg:w-1/2 transition-all duration-700 ${
                  isVisible ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-6'
                }`}
                style={{ transitionDelay: `${i * 150}ms` }}
              >
                <div className="bg-white rounded-2xl p-6 border border-gray-100 shadow-sm hover:shadow-md transition-shadow">
                  <span className="inline-flex items-center gap-1.5 text-xs font-semibold text-primary bg-light px-3 py-1 rounded-full mb-3">
                    <Calendar className="w-3 h-3" />
                    {e.date}
                  </span>
                  <h3 className="font-bold text-gray-900 text-lg mb-2">{e.title}</h3>
                  <p className="text-gray-600 text-sm leading-relaxed">{e.desc}</p>
                </div>
              </div>
            </div>
          ))}
        </div>
      </div>
    </section>
  );
}
