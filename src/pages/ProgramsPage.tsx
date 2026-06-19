import { useLanguage } from '../context/LanguageContext';
import Programs from '../components/Programs';
import AwarenessPrograms from '../components/AwarenessPrograms';
import FuturePrograms from '../components/FuturePrograms';
import Timeline from '../components/Timeline';

export default function ProgramsPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="pt-28 pb-12 bg-gradient-to-br from-primary via-primary to-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.programs}</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Discover our initiatives in healthcare, education, and community empowerment.
          </p>
        </div>
      </section>
      <Programs t={t} />
      <AwarenessPrograms t={t} />
      <FuturePrograms t={t} />
      <Timeline t={t} />
    </>
  );
}
