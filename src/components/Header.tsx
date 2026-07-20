import { useEffect, useState } from 'react';
import { ShoppingCart, User, Globe } from 'lucide-react';
import { TRANSLATIONS } from '../data';

interface HeaderProps {
  lang: 'EN' | 'TH';
  setLang: (lang: 'EN' | 'TH') => void;
  activeTab: string;
  setActiveTab: (tab: string) => void;
  cartCount: number;
  onOpenCart: () => void;
  onOpenProfile: () => void;
}

export default function Header({
  lang,
  setLang,
  activeTab,
  setActiveTab,
  cartCount,
  onOpenCart,
  onOpenProfile,
}: HeaderProps) {
  const [scrolled, setScrolled] = useState(false);
  const t = TRANSLATIONS[lang];

  useEffect(() => {
    const handleScroll = () => {
      if (window.scrollY > 40) {
        setScrolled(true);
      } else {
        setScrolled(false);
      }
    };
    window.addEventListener('scroll', handleScroll);
    return () => window.removeEventListener('scroll', handleScroll);
  }, []);

  const navItems = [
    { id: 'home', label: t.home },
    { id: 'shop', label: t.shop },
    { id: 'services', label: t.services },
    { id: 'history', label: t.history },
    { id: 'about', label: t.about },
  ];

  return (
    <nav
      id="main-nav"
      className={`fixed top-0 w-full z-50 transition-all duration-500 ${
        scrolled
          ? 'py-3 bg-white/5 backdrop-blur-xl border-b border-white/10 shadow-2xl'
          : 'py-5 bg-transparent border-b border-transparent'
      }`}
    >
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 flex justify-between items-center">
        {/* Logo Section */}
        <button
          id="nav-logo-btn"
          onClick={() => setActiveTab('home')}
          className="flex items-center gap-3 cursor-pointer group"
        >
          <img
            src="https://lh3.googleusercontent.com/aida-public/AB6AXuAFtyNeKwUFZ4sgzSA4BKftg2jLW0lUV_bFNUQL9vAk0rFD-FeYRroBF4bvWOqzBFo4d_4Plc-Fn9xJ7KuZhmR_cL-eb-hjlCXlgV43mEm6UTTAsx2MStP_s-AftPDzcamFuaioez4S6dCnpn6fhvCzbKDKfVo7T0APhn-y_41WqVxKnafieBlcIXtgdfp_7vz3ptE50rgHSmPXuBspsHhW2Xo8StJwPWWzYBcuC0J_ri08W-KjQYiYxg"
            alt="Vintage Mee Logo"
            className="w-10 h-10 object-contain transition-transform duration-500 group-hover:scale-110"
          />
          <div className="flex flex-col items-start leading-none">
            <span className="font-display-xl text-xl sm:text-2xl font-extrabold text-[#e9c176] tracking-tighter uppercase">
              {t.appName}
            </span>
            <span className="font-label-mono text-[9px] tracking-[0.2em] text-emerald-400 mt-0.5">
              {t.tagline}
            </span>
          </div>
        </button>

        {/* Navigation Items */}
        <div className="hidden md:flex gap-8 items-center">
          {navItems.map((item) => (
            <button
              key={item.id}
              id={`nav-item-${item.id}`}
              onClick={() => setActiveTab(item.id)}
              className={`font-sans text-sm tracking-wide font-medium transition-all duration-300 relative py-1 hover:text-white cursor-pointer ${
                activeTab === item.id ? 'text-[#e9c176]' : 'text-neutral-400'
              }`}
            >
              {item.label}
              {activeTab === item.id && (
                <span className="absolute bottom-0 left-0 w-full h-[2px] bg-[#e9c176] rounded-full" />
              )}
            </button>
          ))}
        </div>

        {/* Actions (Cart, Profile, Language Toggle) */}
        <div className="flex items-center gap-4 sm:gap-6">
          {/* Language Toggle */}
          <div className="flex items-center gap-1.5 bg-white/5 px-2.5 py-1 rounded-full border border-white/10 backdrop-blur-md">
            <Globe className="w-3.5 h-3.5 text-neutral-500" />
            <button
              id="lang-en-btn"
              onClick={() => setLang('EN')}
              className={`font-mono text-xs font-semibold px-1 rounded transition-colors ${
                lang === 'EN' ? 'text-[#e9c176]' : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              EN
            </button>
            <span className="text-neutral-700 text-xs">/</span>
            <button
              id="lang-th-btn"
              onClick={() => setLang('TH')}
              className={`font-mono text-xs font-semibold px-1 rounded transition-colors ${
                lang === 'TH' ? 'text-[#e9c176]' : 'text-neutral-500 hover:text-neutral-300'
              }`}
            >
              TH
            </button>
          </div>

          {/* Cart Trigger */}
          <button
            id="cart-trigger-btn"
            onClick={onOpenCart}
            className="relative p-2 text-neutral-400 hover:text-[#e9c176] transition-colors group cursor-pointer"
          >
            <ShoppingCart className="w-5 h-5 group-hover:scale-110 transition-transform" />
            {cartCount > 0 && (
              <span className="absolute top-0.5 right-0.5 flex h-4 w-4 items-center justify-center rounded-full bg-emerald-500 text-[10px] font-bold text-white ring-2 ring-white/10">
                {cartCount}
              </span>
            )}
          </button>

          {/* User Profile Trigger */}
          <button
            id="profile-trigger-btn"
            onClick={onOpenProfile}
            className="p-2 text-neutral-400 hover:text-[#e9c176] transition-colors group cursor-pointer"
          >
            <User className="w-5 h-5 group-hover:scale-110 transition-transform" />
          </button>
        </div>
      </div>
    </nav>
  );
}
