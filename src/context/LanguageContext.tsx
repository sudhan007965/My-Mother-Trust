import { createContext, useContext, useState, useEffect, ReactNode } from 'react';

const ta: Record<string, any> = {
  home: 'முகப்பு',
  about: 'எங்களைப் பற்றி',
  programs: 'திட்டங்கள்',
  donate: 'நன்கொடை',
  contact: 'தொடர்பு',
  donateNow: 'இப்போதே நன்கொடை',
  heroBadge: '2021 இல் நிறுவப்பட்டது · திருவாரூர், தமிழ்நாடு',
  heroHeadline: 'தேவைப்படுபவர்களுக்கு நம்பிக்கை, பராமரிப்பு & குணமாக்கல்',
  heroSub:
    'தமிழ்நாடு முழுவதும் புற்றுநோய், எய்ட்ஸ் மற்றும் வைரஸ் நோயாளிகளுக்கு மருத்துவ உதவி, கல்வி மற்றும் சமூக அதிகாரமளித்தல்.',
  exploreWork: 'எங்கள் பணியை ஆராயுங்கள்',
  taxBenefit: '80G வரி சலுகை கிடைக்கும்',
  trustBadges: {
    pan: 'PAN எண்',
    csr: 'CSR எண்',
    cert12a: '12A சான்றிதழ்',
    tax80g: '80G வரி விலக்கு',
  },
  impact: {
    years: '3+ ஆண்டுகள்',
    donors: '50+ இரத்த தானிகள்',
    reached: '1000+ மக்கள்',
    programs: '10+ திட்டங்கள்',
  },
  aboutTitle: 'என் தாய் அறக்கட்டளை',
  aboutP1:
    'திருவாரூர் மாவட்டத்தில் 2021 இல் நிறுவப்பட்ட என் தாய் அறக்கட்டளை, புற்றுநோய், எய்ட்ஸ் மற்றும் பிற வைரஸ் நோய்களால் பாதிக்கப்பட்டவர்களுக்கு நேரடி மருத்துவ உதவி, கல்வி ஆதரவு மற்றும் பெண்கள் அதிகாரமளித்தல் திட்டங்களை வழங்குகிறது.',
  aboutP2:
    'எங்கள் குழு தொடர்ச்சியான இரத்ததான முகாம்கள், இலவச கண் சிகிச்சை முகாம்கள், மரம் நடும் திட்டங்கள் மற்றும் வாழ்வாதார பயிற்சி திட்டங்கள் மூலம் சமூகத்தை மாற்றியமைக்கிறது.',
  aboutBullets: {
    medical: 'மருத்துவ உதவி',
    education: 'கல்வி ஆதரவு',
    community: 'சமூக அதிகாரமளித்தல்',
  },
  founderName: 'திருமதி. கே. கலைச்செல்வி, B.Pharm.',
  founderRole: 'நிர்வாக நம்பிக்கையாளர்',
  founderExp: '4 ஆண்டுகள் சமூக சேவை அனுபவம்',
  programsTitle: 'எங்கள் திட்டங்கள்',
  programTabs: {
    health: 'ஆரோக்கியம்',
    education: 'கல்வி',
    community: 'சமூகம்',
  },
  status: {
    active: 'செயலில்',
    expanding: 'விரிவாக்கம்',
    comingSoon: 'விரைவில்',
  },
  interventionTitle: 'எங்கள் தலையீட்டு பகுதிகள்',
  donationTitle: 'இன்றே வித்தியாசத்தை ஏற்படுத்துங்கள்',
  donationSub:
    'உங்கள் நன்கொடை நேரடியாக மருத்துவ முகாம்கள், நோயாளி நிவாரணம் மற்றும் கல்வி திட்டங்களுக்கு செல்கிறது. 80G வரி விலக்கு பெற தகுதியானது.',
  selectAmount: 'தொகையைத் தேர்ந்தெடுக்கவும்',
  customAmount: 'தனிப்பயன்',
  bankDetails: 'வங்கி விவரங்கள்',
  scanToDonate: 'நன்கொடைக்கு ஸ்கேன் செய்யவும்',
  donationNote: 'நன்கொடைகள் 80G வரி விலக்குக்கு தகுதியானவை. PAN: AAHTM5464F',
  progress: {
    cancer: 'புற்றுநோய் விழிப்புணர்வு எட்டியது',
    blood: 'சேகரிக்கப்பட்ட இரத்த அலகுகள்',
    students: 'ஆதரிக்கப்பட்ட மாணவர்கள்',
  },
  timelineTitle: 'சமீபத்திய நிகழ்வுகள்',
  trusteesTitle: 'நம்பிக்கையாளர் குழு',
  contactTitle: 'தொடர்புக்கு வாருங்கள்',
  contactForm: {
    name: 'பெயர்',
    phone: 'தொலைபேசி',
    email: 'மின்னஞ்சல்',
    message: 'செய்தி',
    submit: 'சமர்ப்பிக்க',
    success: 'செய்தி அனுப்பப்பட்டது! விரைவில் தொடர்பு கொள்கிறோம்.',
    error: 'செய்தி அனுப்ப முடியவில்லை. மீண்டும் முயற்சிக்கவும்.',
  },
  footer: {
    desc: 'தமிழ்நாடு முழுவதும் புற்றுநோய், எய்ட்ஸ் மற்றும் வைரஸ் நோயாளிகளுக்கு நம்பிக்கை, பராமரிப்பு மற்றும் குணமாக்கலை வழங்குகிறோம்.',
    quickLinks: 'விரைவு இணைப்புகள்',
    address: 'முகவரி',
    copyright: '© 2024 என் தாய் அறக்கட்டளை. அனைத்து உரிமைகளும் பாதுகாக்கப்பட்டவை.',
  },
};

const en: Record<string, any> = {
  home: 'Home',
  about: 'About',
  programs: 'Programs',
  donate: 'Donate',
  contact: 'Contact',
  donateNow: 'Donate Now',
  heroBadge: 'Est. 2021 · Thiruvarur, Tamil Nadu',
  heroHeadline: 'Hope, Care & Healing for Those Who Need It Most',
  heroSub:
    'Supporting cancer, AIDS & viral disease patients with medical assistance, education, and community empowerment across Tamil Nadu.',
  exploreWork: 'Explore Our Work',
  taxBenefit: '80G Tax Benefit Available',
  trustBadges: {
    pan: 'PAN No',
    csr: 'CSR No',
    cert12a: '12A Certified',
    tax80g: '80G Tax Exempt',
  },
  impact: {
    years: '3+ Years',
    donors: '50+ Blood Donors',
    reached: '1000+ People Reached',
    programs: '10+ Programs',
  },
  aboutTitle: 'My Mother Trust',
  aboutP1:
    'Our trust is dedicated to supporting individuals affected by cancer, AIDS, and severe viral infections by providing medical assistance, physical development, and essential care. We also promote micro-finance initiatives, SHGs, and MSMEs.',
  aboutP2:
    'We focus on establishing and running educational institutions, offering technical, medical, and vocational training, including specialized programs for underprivileged and handicapped individuals.',
  aboutBullets: {
    medical: 'Medical Assistance',
    education: 'Educational Support',
    community: 'Community Empowerment',
  },
  founderName: 'Mrs. K. Kalaiselvi, B.Pharm.',
  founderRole: 'Managing Trustee',
  founderExp: '4 years in social work',
  programsTitle: 'Our Programs',
  programTabs: {
    health: 'Health',
    education: 'Education',
    community: 'Community',
  },
  status: {
    active: 'Active',
    expanding: 'Expanding',
    comingSoon: 'Coming Soon',
  },
  interventionTitle: 'Our Intervention Areas',
  donationTitle: 'Make a Difference Today',
  donationSub:
    'Your donation directly funds medical camps, patient relief, and education programs. Eligible for 80G tax deduction.',
  selectAmount: 'Select Amount',
  customAmount: 'Custom',
  bankDetails: 'Bank Details',
  scanToDonate: 'Scan to Donate',
  donationNote: 'Donations eligible for 80G tax deduction. PAN: AAHTM5464F',
  progress: {
    cancer: 'Cancer awareness reach',
    blood: 'Blood units collected',
    students: 'Students supported',
  },
  timelineTitle: 'Recent Activities',
  trusteesTitle: 'Board of Trustees',
  contactTitle: 'Get in Touch',
  contactForm: {
    name: 'Name',
    phone: 'Phone',
    email: 'Email',
    message: 'Message',
    submit: 'Send Message',
    success: 'Message sent! We will get back to you soon.',
    error: 'Failed to send message. Please try again.',
  },
  footer: {
    desc: 'Bringing hope, care, and healing to cancer, AIDS, and viral disease patients across Tamil Nadu.',
    quickLinks: 'Quick Links',
    address: 'Address',
    copyright: '© 2024 My Mother Trust. All Rights Reserved.',
  },
};

interface LanguageContextType {
  lang: 'en' | 'ta';
  t: Record<string, any>;
  toggleLang: () => void;
}

const LanguageContext = createContext<LanguageContextType | null>(null);

export function LanguageProvider({ children }: { children: ReactNode }) {
  const [lang, setLang] = useState<'en' | 'ta'>('en');
  const t = lang === 'ta' ? ta : en;

  useEffect(() => {
    document.documentElement.lang = lang;
  }, [lang]);

  const toggleLang = () => setLang(lang === 'en' ? 'ta' : 'en');

  return (
    <LanguageContext.Provider value={{ lang, t, toggleLang }}>
      {children}
    </LanguageContext.Provider>
  );
}

export function useLanguage() {
  const context = useContext(LanguageContext);
  if (!context) {
    throw new Error('useLanguage must be used within a LanguageProvider');
  }
  return context;
}
