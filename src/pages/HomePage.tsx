import { useLanguage } from '../context/LanguageContext';
import Hero from '../components/Hero';
import TrustBadges from '../components/TrustBadges';
import ImpactStats from '../components/ImpactStats';
import Programs from '../components/Programs';
import LatestUpdates from '../components/LatestUpdates';

export default function HomePage() {
  const { t } = useLanguage();

  return (
    <>
      <Hero t={t} />
      <TrustBadges t={t} />
      <ImpactStats t={t} />
      <Programs t={t} />
      <LatestUpdates />
    </>
  );
}
