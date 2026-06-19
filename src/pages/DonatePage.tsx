import { useLanguage } from '../context/LanguageContext';
import Donation from '../components/Donation';
import ProgressBars from '../components/ProgressBars';

export default function DonatePage() {
  const { t } = useLanguage();

  return (
    <>
      <section className="pt-28 pb-12 bg-gradient-to-br from-primary via-primary to-accent text-white">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <h1 className="text-4xl lg:text-5xl font-bold mb-4">{t.donate}</h1>
          <p className="text-white/80 text-lg max-w-2xl">
            Your contribution directly impacts lives. Support our mission with a donation.
          </p>
        </div>
      </section>
      <Donation t={t} />
      <ProgressBars t={t} />
    </>
  );
}
