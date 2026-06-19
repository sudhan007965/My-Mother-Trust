import { Link } from 'react-router-dom';
import { Heart, Facebook, Instagram, Youtube } from 'lucide-react';

interface Props {
  t: any;
}

export default function Footer({ t }: Props) {
  const links = [
    { label: t.home, path: '/' },
    { label: t.about, path: '/about' },
    { label: t.programs, path: '/programs' },
    { label: t.donate, path: '/donate' },
    { label: t.contact, path: '/contact' },
  ];

  return (
    <footer className="bg-gray-900 text-white">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-14 lg:py-20">
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-10">
          <div className="lg:col-span-1">
            <div className="flex items-center gap-2.5 mb-5">
              <div className="w-9 h-9 rounded-full bg-accent flex items-center justify-center">
                <Heart className="w-5 h-5 text-white" />
              </div>
              <span className="font-semibold text-lg">My Mother Trust</span>
            </div>
            <p className="text-gray-400 text-sm leading-relaxed">{t.footer.desc}</p>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-white">{t.footer.quickLinks}</h4>
            <ul className="space-y-2.5">
              {links.map((l) => (
                <li key={l.path}>
                  <Link to={l.path} className="text-gray-400 hover:text-white text-sm transition-colors">
                    {l.label}
                  </Link>
                </li>
              ))}
            </ul>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-white">{t.footer.address}</h4>
            <p className="text-gray-400 text-sm leading-relaxed">
              Door No 2/166A, Royal City Nagar,<br />
              Pulivalam P.O., Thiruvarur District,<br />
              Tamil Nadu 610109
            </p>
            <p className="text-gray-400 text-sm mt-3">+91 70942 02363</p>
          </div>

          <div>
            <h4 className="font-semibold mb-5 text-white">Follow Us</h4>
            <div className="flex gap-3">
              <a
                href="#"
                className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Facebook"
              >
                <Facebook className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="Instagram"
              >
                <Instagram className="w-5 h-5" />
              </a>
              <a
                href="#"
                className="w-11 h-11 rounded-xl bg-white/10 flex items-center justify-center hover:bg-accent transition-colors"
                aria-label="YouTube"
              >
                <Youtube className="w-5 h-5" />
              </a>
            </div>
          </div>
        </div>

        <div className="border-t border-white/10 mt-12 pt-8 text-center">
          <p className="text-gray-500 text-sm">{t.footer.copyright}</p>
        </div>
      </div>
    </footer>
  );
}
