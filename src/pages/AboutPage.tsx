import { useLanguage } from '../context/LanguageContext';
import About from '../components/About';
import InterventionAreas from '../components/InterventionAreas';
import Trustees from '../components/Trustees';

export default function AboutPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="pt-28 pb-12 bg-gradient-to-br from-primary via-primary to-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.about}</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Learn about our mission, values, and the team dedicated to making a difference.
          </p>
        </div>
      </section>
      <About t={t} />
      <InterventionAreas t={t} />
      <Trustees t={t} />
    </>
  );
}
