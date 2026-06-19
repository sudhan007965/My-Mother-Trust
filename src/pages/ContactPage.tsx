import { useLanguage } from '../context/LanguageContext';
import Contact from '../components/Contact';

export default function ContactPage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="pt-28 pb-12 bg-gradient-to-br from-primary via-primary to-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.contact}</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Have questions or want to get involved? We'd love to hear from you.
          </p>
        </div>
      </section>
      <Contact t={t} />
    </>
  );
}
