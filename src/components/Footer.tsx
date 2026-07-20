import { Globe, Mail, Youtube, Instagram, Twitter } from 'lucide-react';
import { TRANSLATIONS } from '../data';

interface FooterProps {
  lang: 'EN' | 'TH';
  setActiveTab: (tab: string) => void;
}

export default function Footer({ lang, setActiveTab }: FooterProps) {
  const t = TRANSLATIONS[lang];

  return (
    <footer id="main-footer" className="bg-black/30 backdrop-blur-xl border-t border-white/5 w-full relative mt-auto">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 py-16 grid grid-cols-1 md:grid-cols-4 gap-12">
        {/* Column 1: Brand & Socials */}
        <div className="space-y-6">
          <div className="flex items-center gap-3">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFtyNeKwUFZ4sgzSA4BKftg2jLW0lUV_bFNUQL9vAk0rFD-FeYRroBF4bvWOqzBFo4d_4Plc-Fn9xJ7KuZhmR_cL-eb-hjlCXlgV43mEm6UTTAsx2MStP_s-AftPDzcamFuaioez4S6dCnpn6fhvCzbKDKfVo7T0APhn-y_41WqVxKnafieBlcIXtgdfp_7vz3ptE50rgHSmPXuBspsHhW2Xo8StJwPWWzYBcuC0J_ri08W-KjQYiYxg"
              alt="Vintage Mee Logo"
              className="w-12 h-12 object-contain"
            />
            <span className="font-display-xl text-xl font-extrabold text-[#e9c176] tracking-tighter uppercase">
              {t.appName}
            </span>
          </div>
          <p className="font-sans text-sm text-neutral-400 leading-relaxed">
            {t.footerPitch}
          </p>
          <div className="flex gap-4 pt-2">
            <a
              id="footer-social-web"
              href="#"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-[#e9c176] hover:border-[#e9c176] transition-all"
            >
              <Globe className="w-4 h-4" />
            </a>
            <a
              id="footer-social-mail"
              href="mailto:contact@vintagemeeshirt.com"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-[#e9c176] hover:border-[#e9c176] transition-all"
            >
              <Mail className="w-4 h-4" />
            </a>
            <a
              id="footer-social-yt"
              href="#"
              className="w-9 h-9 rounded-full bg-white/5 border border-white/10 flex items-center justify-center text-neutral-400 hover:text-[#e9c176] hover:border-[#e9c176] transition-all"
            >
              <Youtube className="w-4 h-4" />
            </a>
          </div>
        </div>

        {/* Column 2: Shop Links */}
        <div className="space-y-4">
          <h5 className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#e9c176]">
            {t.shopArchive}
          </h5>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li>
              <button
                id="footer-link-all"
                onClick={() => setActiveTab('shop')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.allCollections}
              </button>
            </li>
            <li>
              <button
                id="footer-link-grails"
                onClick={() => setActiveTab('shop')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.grails}
              </button>
            </li>
            <li>
              <button
                id="footer-link-int"
                onClick={() => setActiveTab('shop')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.classicInt}
              </button>
            </li>
            <li>
              <button
                id="footer-link-worn"
                onClick={() => setActiveTab('shop')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.matchWorn}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 3: Services */}
        <div className="space-y-4">
          <h5 className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#e9c176]">
            {t.ourServices}
          </h5>
          <ul className="space-y-2.5 text-sm text-neutral-400">
            <li>
              <button
                id="footer-link-restore"
                onClick={() => setActiveTab('services')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.kitRestoration}
              </button>
            </li>
            <li>
              <button
                id="footer-link-source"
                onClick={() => setActiveTab('services')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.privateSourcing}
              </button>
            </li>
            <li>
              <button
                id="footer-link-consignment"
                onClick={() => setActiveTab('services')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.consignment}
              </button>
            </li>
            <li>
              <button
                id="footer-link-valuation"
                onClick={() => setActiveTab('services')}
                className="hover:text-white transition-colors cursor-pointer"
              >
                {t.valuation}
              </button>
            </li>
          </ul>
        </div>

        {/* Column 4: Contact / Location */}
        <div className="space-y-4">
          <h5 className="font-sans text-xs font-semibold uppercase tracking-[0.15em] text-[#e9c176]">
            {t.contact}
          </h5>
          <p className="font-sans text-sm text-neutral-400 leading-relaxed">
            {t.newsletter}
          </p>
          <div className="pt-2">
            <p className="font-mono text-xs text-neutral-400 font-medium">
              {t.hq}
            </p>
          </div>
        </div>
      </div>

      {/* Payment and Copyright Footer */}
      <div className="border-t border-white/5 py-8 bg-black/10">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex flex-col md:flex-row justify-between items-center gap-4">
          <p className="text-neutral-500 font-mono text-xs text-center md:text-left">
            {t.rights}
          </p>
          <div className="flex items-center gap-4">
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuCxSPY0mRaaY0CbAO-rVKrXklexv7FCM1cpqmOUxQFKQF5oadiSSIbMGyo6zmfN9Mc-J_cj5JaWj29m9SI-t4pdCZozvCs_JCnPhlojbvL-jeGjfoPDdNsmkkz7TRMjqY2vYY906WpsuCslQUo701mmQoCPMttsIXP1d6oJqIlEsw8D7ol2lmF4H8BKm0AKXxS26EOamCBbnhSNF41MMVutcK4o8DPQBx7Eyt9s_GXDRTPUa2D98Dkx-w"
              alt="Visa"
              className="h-6 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer object-contain"
            />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuA5WciiwCydV8eX0Z-R3vrOZ_D1mz9xWRlb5p6kLxDgXJPOKg_0eRNK5btOJStvIxrA8t8MnU6LVLRnfqB_B2DzWuLhbLN0RtUpATtumfYFJpdYQ4_fAUnDsvcekjWh1LSABJfeT7xwF--KF4F-4ncqSxAY1X-zhy6fAgalE1oF6SHh88XNEMGNpYZxn2CO8Q8knHzPVm2HvX46rrFqTbC7x_oaL8WkwLK5fAWrgfHIz_cV1UxMiKlkTw"
              alt="Mastercard"
              className="h-6 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer object-contain"
            />
            <img
              src="https://lh3.googleusercontent.com/aida-public/AB6AXuAT98oZek3pLaHSvEytb1QH5lE4ns7gEn2gq_yMLfzzyeerlLq0fdLGav9yTwcEOuXGMgM7icqlhke-v9mpEGy26WIgJeYmDyjRlg0IJHamXtiywaC1zWYh8vyCoU39Dko2Ud3zPoKFfb8yk-YxbIIvoOLZVwyknyhzmw0uJT82rg8UOxKpDAlj9fpunW-AO-rS3KRbJ_E0diJGnejpCGvzmZkE5SN8oiMm17DR9uK5nuA-L5y1OCbkdg"
              alt="Paypal"
              className="h-6 opacity-40 hover:opacity-100 transition-opacity grayscale hover:grayscale-0 cursor-pointer object-contain"
            />
          </div>
        </div>
      </div>
    </footer>
  );
}
