import { Stethoscope, BookOpen, Users, MapPin, Phone } from 'lucide-react';
import { useScrollAnimation } from '../hooks/useScrollAnimation';

interface Props {
  t: any;
}

export default function About({ t }: Props) {
  const { ref: ref1, isVisible: vis1 } = useScrollAnimation(0.15);
  const { ref: ref2, isVisible: vis2 } = useScrollAnimation(0.15);

  return (
    <section id="about" className="py-20 lg:py-28 bg-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-2 gap-14 items-center">
          {/* Image side */}
          <div ref={ref1} className="relative">
            <div
              className={`relative rounded-2xl overflow-hidden bg-gray-100 aspect-[4/3] shadow-xl transition-all duration-700 ${
                vis1 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-8'
              }`}
            >
              <img
                src="https://images.pexels.com/photos/6646917/pexels-photo-6646917.jpeg?auto=compress&cs=tinysrgb&w=800"
                alt="Community support"
                className="w-full h-full object-cover"
                loading="lazy"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-primary/30 to-transparent" />
            </div>
            {/* Floating stat card */}
            <div
              className={`absolute -bottom-6 -right-4 lg:right-8 bg-white rounded-xl shadow-lg p-5 border border-gray-100 transition-all duration-700 delay-300 ${
                vis1 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <div className="text-3xl font-bold text-primary">3+</div>
              <div className="text-sm text-gray-500 font-medium">Years of Service</div>
            </div>
          </div>

          {/* Text side */}
          <div ref={ref2}>
            <span
              className={`inline-block text-xs font-bold text-primary uppercase tracking-widest mb-3 transition-all duration-500 ${
                vis2 ? 'opacity-100' : 'opacity-0'
              }`}
            >
              About Us
            </span>
            <h2
              className={`text-3xl lg:text-4xl font-bold text-gray-900 mb-6 transition-all duration-700 delay-100 ${
                vis2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {t.aboutTitle}
            </h2>
            <p
              className={`text-gray-600 leading-relaxed mb-4 transition-all duration-700 delay-150 ${
                vis2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {t.aboutP1}
            </p>
            <p
              className={`text-gray-600 leading-relaxed mb-8 transition-all duration-700 delay-200 ${
                vis2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              {t.aboutP2}
            </p>

            <div className="space-y-4 mb-8">
              {[
                { icon: <Stethoscope className="w-5 h-5" />, text: t.aboutBullets.medical },
                { icon: <BookOpen className="w-5 h-5" />, text: t.aboutBullets.education },
                { icon: <Users className="w-5 h-5" />, text: t.aboutBullets.community },
              ].map((b, i) => (
                <div
                  key={i}
                  className={`flex items-center gap-3 transition-all duration-500 ${
                    vis2 ? 'opacity-100 translate-x-0' : 'opacity-0 -translate-x-4'
                  }`}
                  style={{ transitionDelay: `${250 + i * 100}ms` }}
                >
                  <div className="w-10 h-10 rounded-lg bg-light flex items-center justify-center text-primary">
                    {b.icon}
                  </div>
                  <span className="font-medium text-gray-800">{b.text}</span>
                </div>
              ))}
            </div>

            {/* Founder card */}
            <div
              className={`bg-gradient-to-r from-light to-white rounded-xl p-6 border border-primary/10 transition-all duration-700 delay-500 ${
                vis2 ? 'opacity-100 translate-y-0' : 'opacity-0 translate-y-4'
              }`}
            >
              <p className="font-semibold text-gray-900 text-lg">{t.founderName}</p>
              <p className="text-primary text-sm font-medium">{t.founderRole}</p>
              <div className="flex flex-wrap gap-4 mt-3 text-sm text-gray-500">
                <span className="flex items-center gap-1.5">
                  <MapPin className="w-3.5 h-3.5" /> Thiruvarur, TN
                </span>
                <span className="flex items-center gap-1.5">
                  <Phone className="w-3.5 h-3.5" /> +91 70942 02363
                </span>
              </div>
              <p className="text-gray-500 text-sm mt-2">{t.founderExp}</p>
            </div>
          </div>
        </div>
      </div>
    </section>
  );
}
