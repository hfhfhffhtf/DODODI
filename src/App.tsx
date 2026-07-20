import { useState, useMemo } from 'react';
import { Search, SlidersHorizontal, Eye, ShoppingCart, RefreshCw, Trophy, Sparkles, MapPin, ShieldCheck, ChevronRight } from 'lucide-react';

import Header from './components/Header';
import Footer from './components/Footer';
import ThreeDViewer from './components/ThreeDViewer';
import CartDrawer from './components/CartDrawer';
import ProductModal from './components/ProductModal';
import CollectorProfile from './components/CollectorProfile';
import ServicesHub from './components/ServicesHub';
import HistoryTimeline from './components/HistoryTimeline';

import { SHIRTS_DATA, TRANSLATIONS } from './data';
import { FootballShirt, CartItem, FilterState } from './types';

export default function App() {
  const [lang, setLang] = useState<'EN' | 'TH'>('EN');
  const [activeTab, setActiveTab] = useState<string>('home');
  const [cart, setCart] = useState<CartItem[]>([]);
  const [isCartOpen, setIsCartOpen] = useState(false);
  const [isProfileOpen, setIsProfileOpen] = useState(false);
  const [selectedShirt, setSelectedShirt] = useState<FootballShirt | null>(null);

  // Shop Filters State
  const [filters, setFilters] = useState<FilterState>({
    categories: [],
    eras: [],
    condition: 'All',
    maxPrice: 1000,
    search: '',
  });

  const [sortKey, setSortKey] = useState<'newest' | 'price-desc' | 'price-asc' | 'rarity'>('newest');

  const t = TRANSLATIONS[lang];

  // Cart Handlers
  const handleAddToCart = (shirt: FootballShirt, size: 'S' | 'M' | 'L' | 'XL') => {
    setCart((prev) => {
      const existing = prev.find((item) => item.shirt.id === shirt.id && item.size === size);
      if (existing) {
        return prev.map((item) =>
          item.shirt.id === shirt.id && item.size === size
            ? { ...item, quantity: item.quantity + 1 }
            : item
        );
      }
      return [...prev, { shirt, quantity: 1, size }];
    });
  };

  const handleUpdateQuantity = (id: string, size: 'S' | 'M' | 'L' | 'XL', delta: number) => {
    setCart((prev) =>
      prev
        .map((item) => {
          if (item.shirt.id === id && item.size === size) {
            const nextQty = item.quantity + delta;
            return { ...item, quantity: nextQty };
          }
          return item;
        })
        .filter((item) => item.quantity > 0)
    );
  };

  const handleRemoveItem = (id: string, size: 'S' | 'M' | 'L' | 'XL') => {
    setCart((prev) => prev.filter((item) => !(item.shirt.id === id && item.size === size)));
  };

  const handleClearCart = () => {
    setCart([]);
  };

  const totalCartCount = useMemo(() => cart.reduce((acc, curr) => acc + curr.quantity, 0), [cart]);

  // Filter & Sort Logic
  const filteredShirts = useMemo(() => {
    return SHIRTS_DATA.filter((shirt) => {
      // Category Filter
      if (filters.categories.length > 0 && !filters.categories.includes(shirt.category)) {
        return false;
      }
      // Era Filter
      if (filters.eras.length > 0 && !filters.eras.includes(shirt.era)) {
        return false;
      }
      // Condition Filter
      if (filters.condition !== 'All' && shirt.condition !== filters.condition) {
        return false;
      }
      // Max Price Filter
      if (shirt.price > filters.maxPrice) {
        return false;
      }
      // Search term
      if (filters.search.trim() !== '') {
        const term = filters.search.toLowerCase();
        const matchesName = shirt.name.toLowerCase().includes(term);
        const matchesClub = shirt.club.toLowerCase().includes(term);
        const matchesYear = shirt.year.toLowerCase().includes(term);
        const matchesMaker = shirt.manufacturer.toLowerCase().includes(term);
        if (!matchesName && !matchesClub && !matchesYear && !matchesMaker) {
          return false;
        }
      }
      return true;
    }).sort((a, b) => {
      switch (sortKey) {
        case 'price-desc':
          return b.price - a.price;
        case 'price-asc':
          return a.price - b.price;
        case 'rarity':
          // Sort by "RARE" status or highest rating score
          const scoreA = parseFloat(a.rating.split('/')[0]);
          const scoreB = parseFloat(b.rating.split('/')[0]);
          return scoreB - scoreA;
        case 'newest':
        default:
          return b.year.localeCompare(a.year);
      }
    });
  }, [filters, sortKey]);

  // Helpers to toggle filters
  const toggleCategory = (category: string) => {
    setFilters((prev) => ({
      ...prev,
      categories: prev.categories.includes(category)
        ? prev.categories.filter((c) => c !== category)
        : [...prev.categories, category],
    }));
  };

  const toggleEra = (era: string) => {
    setFilters((prev) => ({
      ...prev,
      eras: prev.eras.includes(era)
        ? prev.eras.filter((e) => e !== era)
        : [...prev.eras, era],
    }));
  };

  const resetFilters = () => {
    setFilters({
      categories: [],
      eras: [],
      condition: 'All',
      maxPrice: 1000,
      search: '',
    });
    setSortKey('newest');
  };

  // Get the featured kit to highlight in the 3D showcase (Man Utd 1999)
  const mainFeaturedShirt = useMemo(() => {
    return SHIRTS_DATA.find((s) => s.id === 'manutd-1999') || SHIRTS_DATA[0];
  }, []);

  return (
    <div className="min-h-screen bg-transparent text-neutral-200 flex flex-col font-sans selection:bg-[#e9c176] selection:text-neutral-950">
      {/* Ticker tape announcement bar */}
      <div className="bg-black/30 backdrop-blur-md border-b border-white/5 overflow-hidden py-2.5 z-40 relative">
        <div className="whitespace-nowrap flex gap-10 animate-[marquee_30s_linear_infinite] hover:[animation-play-state:paused]">
          <span className="font-mono text-[10px] text-[#e9c176] tracking-[0.12em] uppercase font-bold flex-shrink-0">
            {t.scrollingBanner}
          </span>
          <span className="font-mono text-[10px] text-emerald-400 tracking-[0.12em] uppercase font-bold flex-shrink-0">
            {t.scrollingBanner}
          </span>
          <span className="font-mono text-[10px] text-[#e9c176] tracking-[0.12em] uppercase font-bold flex-shrink-0">
            {t.scrollingBanner}
          </span>
        </div>
      </div>

      {/* Navigation Header */}
      <Header
        lang={lang}
        setLang={setLang}
        activeTab={activeTab}
        setActiveTab={setActiveTab}
        cartCount={totalCartCount}
        onOpenCart={() => setIsCartOpen(true)}
        onOpenProfile={() => setIsProfileOpen(true)}
      />

      {/* Main Container */}
      <main className="flex-grow pt-24 pb-16">
        {activeTab === 'home' && (
          <div className="space-y-20">
            {/* Hero Banner Section */}
            <section id="hero" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 grid grid-cols-1 lg:grid-cols-12 gap-12 items-center">
              {/* Left Column: Storytelling Content */}
              <div className="lg:col-span-5 space-y-6">
                <div className="inline-flex items-center gap-2 bg-white/5 border border-white/10 px-3 py-1.5 rounded-full backdrop-blur-md">
                  <Trophy className="w-3.5 h-3.5 text-[#e9c176]" />
                  <span className="font-mono text-[10px] font-bold tracking-[0.2em] text-[#e9c176] uppercase">
                    {t.established}
                  </span>
                </div>

                <div className="space-y-2">
                  <h1 className="font-display-xl text-3xl sm:text-5xl font-extrabold text-white leading-tight uppercase tracking-tight">
                    <span className="block text-neutral-400 font-light">{t.heroTitle1}</span>
                    <span className="block text-[#e9c176] font-black">{t.heroTitle2}</span>
                  </h1>
                </div>

                <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed max-w-lg">
                  {t.heroDesc}
                </p>

                <div className="flex flex-wrap gap-4 pt-2">
                  <button
                    id="btn-hero-shop"
                    onClick={() => setActiveTab('shop')}
                    className="px-6 py-3.5 bg-[#e9c176] text-neutral-950 font-bold rounded-xl text-xs flex items-center gap-2 hover:brightness-110 shadow-lg cursor-pointer transition-transform hover:-translate-y-0.5"
                  >
                    <span>{t.shopCollection}</span>
                    <ChevronRight className="w-4 h-4" />
                  </button>
                  <button
                    id="btn-hero-timeline"
                    onClick={() => setActiveTab('history')}
                    className="px-6 py-3.5 bg-white/5 border border-white/10 text-neutral-300 font-bold rounded-xl text-xs hover:border-white/20 hover:bg-white/10 cursor-pointer transition-transform hover:-translate-y-0.5 backdrop-blur-md"
                  >
                    {t.learnAuthenticity}
                  </button>
                </div>
              </div>

              {/* Right Column: Virtual 3D Stage Preview */}
              <div className="lg:col-span-7">
                <ThreeDViewer shirt={mainFeaturedShirt} lang={lang} />
              </div>
            </section>

            {/* Verification Credentials Bar */}
            <section id="trust-bar" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 border border-white/10 py-10 bg-white/5 backdrop-blur-xl rounded-2xl">
              <div className="grid grid-cols-1 md:grid-cols-3 gap-8">
                {/* Metric 1 */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-[#e9c176]/5 border border-[#e9c176]/20 flex items-center justify-center text-[#e9c176] flex-shrink-0">
                    <ShieldCheck className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans text-sm font-bold text-white">{t.authenticTitle}</h4>
                    <p className="text-xs text-neutral-400 leading-normal">{t.authenticDesc}</p>
                  </div>
                </div>

                {/* Metric 2 */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-emerald-500/5 border border-emerald-500/20 flex items-center justify-center text-emerald-400 flex-shrink-0">
                    <MapPin className="w-5 h-5" />
                  </div>
                  <div className="space-y-1">
                    <h4 className="font-sans text-sm font-bold text-white">{t.shippingTitle}</h4>
                    <p className="text-xs text-neutral-400 leading-normal">{t.shippingDesc}</p>
                  </div>
                </div>

                {/* Metric 3 */}
                <div className="flex gap-4 items-start">
                  <div className="w-10 h-10 rounded-xl bg-blue-500/5 border border-blue-500/20 flex items-center justify-center text-blue-400 flex-shrink-0">
                    <Sparkles className="w-5 h-5" />
                  </div>
                  <div className="space-y-1 font-sans">
                    <h4 className="font-sans text-sm font-bold text-white">{t.restorationTitle}</h4>
                    <p className="text-xs text-neutral-400 leading-normal">{t.restorationDesc}</p>
                  </div>
                </div>
              </div>
            </section>

            {/* Featured Seasonal Curation Cards */}
            <section id="featured-curation" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
              <div className="flex justify-between items-end">
                <div className="space-y-1">
                  <span className="font-mono text-xs text-[#e9c176] uppercase tracking-[0.2em] font-bold">
                    {t.seasonalCuration}
                  </span>
                  <h2 className="font-display-xl text-2xl sm:text-3xl text-white font-extrabold uppercase">
                    {t.featuredTitle}
                  </h2>
                </div>

                <button
                  id="btn-view-archive-home"
                  onClick={() => setActiveTab('shop')}
                  className="font-mono text-xs text-neutral-400 hover:text-[#e9c176] transition-colors cursor-pointer hidden sm:block"
                >
                  [ {t.viewFullArchive} ]
                </button>
              </div>

              {/* Grid Layout of Featured Kits */}
              <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-4 gap-6">
                {SHIRTS_DATA.slice(1, 5).map((shirt) => (
                  <div
                    key={shirt.id}
                    id={`featured-card-${shirt.id}`}
                    className="archive-card p-5 flex flex-col justify-between h-[390px] relative overflow-hidden group"
                  >
                    {/* Badge */}
                    <div className="absolute top-4 left-4 z-10">
                      <span className="bg-[#e9c176]/10 text-[#e9c176] border border-[#e9c176]/20 font-mono text-[9px] px-2.5 py-0.5 rounded-full font-bold uppercase">
                        {shirt.status[0]}
                      </span>
                    </div>

                    {/* Image Zone */}
                    <div className="flex-1 flex items-center justify-center p-4 relative min-h-[180px]">
                      {/* Hover background spotlight effect */}
                      <div className="absolute w-24 h-24 bg-[#e9c176]/5 blur-[25px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                      <img
                        src={shirt.image}
                        alt={shirt.name}
                        className="max-h-[160px] object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-500"
                      />
                    </div>

                    {/* Content Detail Info */}
                    <div className="space-y-3 pt-2">
                      <div className="space-y-0.5">
                        <span className="block font-mono text-[10px] text-[#e9c176] uppercase font-bold">
                          {shirt.manufacturer} • {shirt.year}
                        </span>
                        <h3 className="font-sans text-sm font-bold text-white truncate">
                          {shirt.name}
                        </h3>
                      </div>

                      <div className="flex justify-between items-center pt-2.5 border-t border-white/10">
                        <span className="font-mono text-sm font-extrabold text-white">
                          ${shirt.price.toFixed(2)}
                        </span>

                        <div className="flex gap-1.5">
                          <button
                            id={`btn-qv-${shirt.id}`}
                            onClick={() => setSelectedShirt(shirt)}
                            className="p-2 bg-white/5 border border-white/10 hover:border-[#e9c176] text-neutral-400 hover:text-[#e9c176] rounded-xl transition-all cursor-pointer"
                            title={t.quickView}
                          >
                            <Eye className="w-3.5 h-3.5" />
                          </button>
                          <button
                            id={`btn-acq-${shirt.id}`}
                            onClick={() => handleAddToCart(shirt, 'M')}
                            className="px-3 py-1.5 bg-[#e9c176] text-neutral-950 rounded-xl text-[10px] font-bold hover:brightness-110 transition-all cursor-pointer"
                          >
                            Acquire
                          </button>
                        </div>
                      </div>
                    </div>
                  </div>
                ))}
              </div>
            </section>

            {/* Narrative Immersive Museum Showcase Callout */}
            <section id="museum-callout" className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
              <div className="relative rounded-3xl overflow-hidden border border-white/10 bg-white/5 backdrop-blur-xl p-8 sm:p-12 md:p-16 flex flex-col md:flex-row gap-10 items-center justify-between shadow-2xl">
                {/* Background Grid Accent */}
                <div className="absolute inset-0 bg-[radial-gradient(#ffffff04_1px,transparent_1px)] bg-[size:24px_24px] pointer-events-none" />

                <div className="max-w-2xl space-y-4 relative z-10">
                  <span className="font-mono text-xs text-emerald-400 uppercase tracking-widest font-bold">
                    {t.exploreLegacy}
                  </span>
                  <h3 className="font-display-xl text-3xl sm:text-4xl font-black text-white uppercase tracking-tight leading-none">
                    {t.whereMemoriesAre} <span className="text-[#e9c176] italic">{t.authenticatedItalic}</span>
                  </h3>
                  <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
                    {t.museumDesc}
                  </p>
                </div>

                <button
                  id="btn-callout-history"
                  onClick={() => setActiveTab('history')}
                  className="px-6 py-4 bg-white/5 border border-white/10 text-white font-bold rounded-xl text-xs hover:border-[#e9c176] hover:bg-white/10 transition-all whitespace-nowrap cursor-pointer z-10 relative backdrop-blur-md"
                >
                  {t.stepIntoHistory}
                </button>
              </div>
            </section>
          </div>
        )}

        {activeTab === 'shop' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-10">
            {/* Page Header banner */}
            <div className="flex flex-col sm:flex-row sm:justify-between sm:items-end gap-4 border-b border-white/10 pb-6">
              <div className="space-y-1">
                <h1 className="font-display-xl text-3xl font-extrabold text-[#e9c176] uppercase tracking-tight">
                  {t.archiveHeader}
                </h1>
                <p className="font-sans text-xs text-neutral-400">
                  {filteredShirts.length} {t.artifactsFound}
                </p>
              </div>

              {/* Live Search and Sort selectors */}
              <div className="flex flex-wrap items-center gap-3">
                <div className="relative">
                  <Search className="absolute left-3.5 top-1/2 -translate-y-1/2 w-4 h-4 text-neutral-500" />
                  <input
                    id="shop-search-input"
                    type="text"
                    value={filters.search}
                    onChange={(e) => setFilters((prev) => ({ ...prev, search: e.target.value }))}
                    className="bg-white/5 border border-white/10 text-xs rounded-xl text-white pl-10 pr-4 py-3 w-48 sm:w-64 focus:outline-none focus:border-[#e9c176]"
                    placeholder="Search e.g. Milan, Sharp, JVC, 1999..."
                  />
                </div>

                <select
                  id="shop-sort-select"
                  value={sortKey}
                  onChange={(e: any) => setSortKey(e.target.value)}
                  className="bg-white/5 border border-white/10 text-xs rounded-xl text-neutral-300 px-4 py-3 focus:outline-none focus:border-[#e9c176]"
                >
                  <option value="newest">{t.newest}</option>
                  <option value="price-desc">{t.priceHighLow}</option>
                  <option value="price-asc">{t.priceLowHigh}</option>
                  <option value="rarity">{t.rarity}</option>
                </select>
              </div>
            </div>

            {/* Main Shop layout grid with Filters sidebar */}
            <div className="grid grid-cols-1 lg:grid-cols-4 gap-10">
              {/* Left Sidebar Filter Column */}
              <aside className="space-y-8 bg-white/5 border border-white/10 backdrop-blur-xl p-6 rounded-2xl h-fit shadow-xl">
                <div className="flex justify-between items-center pb-4 border-b border-white/10">
                  <h3 className="font-sans text-xs font-bold uppercase tracking-wider text-white flex items-center gap-1.5">
                    <SlidersHorizontal className="w-3.5 h-3.5 text-[#e9c176]" />
                    <span>{t.filters}</span>
                  </h3>
                  <button
                    id="btn-reset-filters"
                    onClick={resetFilters}
                    className="font-mono text-[10px] text-neutral-500 hover:text-white transition-colors cursor-pointer"
                  >
                    RESET
                  </button>
                </div>

                {/* Section 1: Categories */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-[#e9c176] uppercase tracking-wider font-mono">
                    {t.categories}
                  </h4>
                  <div className="space-y-2 text-xs text-neutral-400">
                    {['Premier League', 'Serie A', 'La Liga', 'International'].map((cat) => (
                      <label key={cat} className="flex items-center gap-2.5 cursor-pointer hover:text-white transition-colors">
                        <input
                          type="checkbox"
                          checked={filters.categories.includes(cat)}
                          onChange={() => toggleCategory(cat)}
                          className="rounded border-neutral-800 text-[#e9c176] focus:ring-[#e9c176] bg-neutral-900 h-4 w-4"
                        />
                        <span>{cat}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Section 2: Eras */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-[#e9c176] uppercase tracking-wider font-mono">
                    {t.era}
                  </h4>
                  <div className="space-y-2 text-xs text-neutral-400">
                    {['1970s', '1980s', '1990s', '2000s', '2010s'].map((er) => (
                      <label key={er} className="flex items-center gap-2.5 cursor-pointer hover:text-white transition-colors">
                        <input
                          type="checkbox"
                          checked={filters.eras.includes(er)}
                          onChange={() => toggleEra(er)}
                          className="rounded border-neutral-800 text-[#e9c176] focus:ring-[#e9c176] bg-neutral-900 h-4 w-4"
                        />
                        <span>{er}</span>
                      </label>
                    ))}
                  </div>
                </div>

                {/* Section 3: Fabric Condition */}
                <div className="space-y-3">
                  <h4 className="text-xs font-semibold text-[#e9c176] uppercase tracking-wider font-mono">
                    {t.condition}
                  </h4>
                  <div className="grid grid-cols-2 gap-1.5">
                    {['All', 'Mint', 'Excellent', 'Good'].map((cond) => (
                      <button
                        key={cond}
                        id={`btn-filter-cond-${cond}`}
                        onClick={() => setFilters((prev) => ({ ...prev, condition: cond as any }))}
                        className={`py-2 px-1.5 rounded-lg border text-[10px] font-mono font-bold transition-all cursor-pointer ${
                          filters.condition === cond
                            ? 'bg-[#e9c176] text-neutral-950 border-[#e9c176]'
                            : 'bg-white/5 text-neutral-400 border-white/10 hover:text-white'
                        }`}
                      >
                        {cond}
                      </button>
                    ))}
                  </div>
                </div>

                {/* Section 4: Price Slider */}
                <div className="space-y-3">
                  <div className="flex justify-between items-center text-xs font-mono">
                    <h4 className="font-semibold text-[#e9c176] uppercase tracking-wider">
                      {t.priceRange}
                    </h4>
                    <span className="text-white font-bold">${filters.maxPrice}</span>
                  </div>
                  <input
                    type="range"
                    min="100"
                    max="1000"
                    step="25"
                    value={filters.maxPrice}
                    onChange={(e) => setFilters((prev) => ({ ...prev, maxPrice: Number(e.target.value) }))}
                    className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer accent-[#e9c176]"
                  />
                  <div className="flex justify-between text-[10px] text-neutral-500 font-mono">
                    <span>$100</span>
                    <span>$1000+</span>
                  </div>
                </div>
              </aside>

              {/* Right Products list Grid */}
              <div className="lg:col-span-3 space-y-8">
                {filteredShirts.length === 0 ? (
                  <div className="p-16 border border-dashed border-white/10 bg-white/5 backdrop-blur-xl rounded-3xl text-center space-y-4 shadow-xl">
                    <RefreshCw className="w-10 h-10 text-neutral-500 animate-spin mx-auto" />
                    <h3 className="font-sans text-white text-base font-bold">No Matching Artifacts</h3>
                    <p className="text-neutral-400 text-xs max-w-sm mx-auto">
                      Adjust your categories, era metrics, or try searching for another club to unlock more historical kits.
                    </p>
                    <button
                      id="btn-reset-empty-state"
                      onClick={resetFilters}
                      className="px-5 py-2.5 bg-white/5 border border-white/10 text-white font-semibold rounded-xl text-xs hover:bg-white/10 hover:border-white/20 cursor-pointer"
                    >
                      Clear Filters
                    </button>
                  </div>
                ) : (
                  <div className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 gap-6">
                    {filteredShirts.map((shirt) => (
                      <div
                        key={shirt.id}
                        id={`shop-card-${shirt.id}`}
                        className="archive-card p-5 flex flex-col justify-between h-[390px] relative overflow-hidden group"
                      >
                        {/* Status tag */}
                        <div className="absolute top-4 left-4 z-10 flex gap-1.5 flex-wrap max-w-[80%]">
                          {shirt.status.map((st) => (
                            <span key={st} className="bg-[#e9c176]/10 text-[#e9c176] border border-[#e9c176]/20 font-mono text-[8px] px-2 py-0.5 rounded-full font-bold uppercase">
                              {st}
                            </span>
                          ))}
                        </div>

                        {/* Image zone */}
                        <div className="flex-1 flex items-center justify-center p-4 relative min-h-[180px]">
                          <div className="absolute w-24 h-24 bg-[#e9c176]/5 blur-[25px] rounded-full opacity-0 group-hover:opacity-100 transition-opacity duration-500 pointer-events-none" />
                          <img
                            src={shirt.image}
                            alt={shirt.name}
                            className="max-h-[160px] object-contain filter drop-shadow-[0_10px_20px_rgba(0,0,0,0.7)] group-hover:scale-105 transition-transform duration-500"
                          />
                        </div>

                        {/* Content detail */}
                        <div className="space-y-3 pt-2">
                          <div className="space-y-0.5">
                            <span className="block font-mono text-[10px] text-[#e9c176] uppercase font-bold">
                              {shirt.manufacturer} • {shirt.year}
                            </span>
                            <h3 className="font-sans text-sm font-bold text-white truncate">
                              {shirt.name}
                            </h3>
                          </div>

                          <div className="flex justify-between items-center pt-2.5 border-t border-white/10">
                            <span className="font-mono text-sm font-extrabold text-white">
                              ${shirt.price.toFixed(2)}
                            </span>

                            <div className="flex gap-1.5">
                              <button
                                id={`btn-shop-qv-${shirt.id}`}
                                onClick={() => setSelectedShirt(shirt)}
                                className="p-2 bg-white/5 border border-white/10 hover:border-[#e9c176] text-neutral-400 hover:text-[#e9c176] rounded-xl transition-all cursor-pointer"
                                title={t.quickView}
                              >
                                <Eye className="w-3.5 h-3.5" />
                              </button>
                              <button
                                id={`btn-shop-acq-${shirt.id}`}
                                onClick={() => handleAddToCart(shirt, 'M')}
                                className="px-3 py-1.5 bg-[#e9c176] text-neutral-950 rounded-xl text-[10px] font-bold hover:brightness-110 transition-all cursor-pointer"
                              >
                                Acquire
                              </button>
                            </div>
                          </div>
                        </div>
                      </div>
                    ))}
                  </div>
                )}
              </div>
            </div>
          </div>
        )}

        {activeTab === 'services' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <ServicesHub lang={lang} />
          </div>
        )}

        {activeTab === 'history' && (
          <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
            <HistoryTimeline lang={lang} />
          </div>
        )}

        {activeTab === 'about' && (
          <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
            {/* About intro */}
            <div className="text-center space-y-3">
              <span className="font-mono text-xs text-[#e9c176] uppercase tracking-[0.2em] font-bold">
                {lang === 'EN' ? 'ARCHIVE HERITAGE' : 'มรดกและประวัติศาสตร์'}
              </span>
              <h1 className="font-display-xl text-3xl sm:text-4xl text-white font-extrabold uppercase">
                {lang === 'EN' ? 'OUR STORY / วินเทจ มี เชิ้ต' : 'เกี่ยวกับ วินเทจ มี เชิ้ต'}
              </h1>
            </div>

            <div className="relative rounded-2xl overflow-hidden border border-white/10 shadow-2xl bg-white/5 backdrop-blur-xl p-8 sm:p-10 space-y-6 text-sm leading-relaxed text-neutral-300 font-sans">
              <div className="absolute inset-0 bg-[radial-gradient(#ffffff02_1px,transparent_1px)] bg-[size:16px_16px] pointer-events-none" />

              <p>
                {lang === 'EN'
                  ? 'Vintage Mee Shirt was established in Bangkok, Thailand by a tight-knit collective of veteran kit-men and vintage collectors. What began as a personal hobby soon transformed into a highly curated digital gallery and premium archive dedicated to the preservation of authentic sportswear history.'
                  : 'วินเทจ มี เชิ้ต ก่อตั้งขึ้นในกรุงเทพมหานคร ประเทศไทย โดยกลุ่มผู้เชี่ยวชาญด้านชุดกีฬาและนักสะสมวินเทจระดับแนวหน้า จากความหลงใหลและงานอดิเรกส่วนตัวได้พัฒนาสู่แกลเลอรีดิจิทัลและคลังสะสมพรีเมียมเฉพาะทางที่อุทิศตนเพื่อถนอมรักษาประวัติศาสตร์สิ่งทอกีฬาของแท้ดั้งเดิม'}
              </p>

              <p>
                {lang === 'EN'
                  ? 'Our mission is to bypass the temporary hype and connect collectors worldwide with verified relics that encapsulate legendary historical moments—whether it is an invincible campaign, a Scudetto vertical strap, or a World Cup geometric triumph. Every single yarn in our catalog has been carefully authenticated and graded by our curators.'
                  : 'ภารกิจของเราคือการก้าวข้ามกระแสและเชื่อมโยงนักสะสมทั่วโลกเข้ากับโบราณวัตถุสิ่งทอที่ได้รับการพิสูจน์แล้วว่าเปี่ยมคุณค่าทางประวัติศาสตร์ ไม่ว่าจะเป็นสถิติไร้พ่าย แถบลายทางสคูเด็ตโต หรือชัยชนะเรขาคณิตศึกฟุตบอลโลก ทุก ๆ เส้นด้ายในรายการสินค้าได้รับการตรวจสอบและจัดเกรดอย่างพิถีพิถันโดยผู้เชี่ยวชาญของเรา'}
              </p>

              <div className="grid grid-cols-1 sm:grid-cols-2 gap-4 pt-6 border-t border-white/10 text-xs font-mono">
                <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1.5">
                  <span className="text-[#e9c176] font-bold block">100% SPECIMEN INSPECTION</span>
                  <p className="text-neutral-400 font-sans leading-normal">
                    {lang === 'EN'
                      ? 'No reproduction fakes. We trace thread metrics, weave density, and print chemistry under professional lenses.'
                      : 'ไม่มีเสื้อเลียนแบบ เราแกะรอยประวัติเส้นด้าย ความหนาแน่นของผ้าทอ และเคมีงานสกรีนภายใต้เลนส์ตรวจสอบโดยละเอียด'}
                  </p>
                </div>

                <div className="p-4 bg-white/5 rounded-xl border border-white/10 space-y-1.5">
                  <span className="text-emerald-400 font-bold block">BANGKOK HQ HUB</span>
                  <p className="text-neutral-400 font-sans leading-normal">
                    {lang === 'EN'
                      ? 'Centrally located in Bangkok, Thailand, distributing historic garments worldwide with premium tracked courier partners.'
                      : 'ตั้งอยู่ใจกลางกรุงเทพมหานคร พร้อมจัดส่งเสื้อกีฬาประวัติศาสตร์ทั่วโลกด้วยพันธมิตรขนส่งด่วนที่ติดตามพัสดุได้สมบูรณ์'}
                  </p>
                </div>
              </div>
            </div>
          </div>
        )}
      </main>

      {/* Cart Right Drawer sidebar */}
      <CartDrawer
        isOpen={isCartOpen}
        onClose={() => setIsCartOpen(false)}
        cartItems={cart}
        onUpdateQuantity={handleUpdateQuantity}
        onRemoveItem={handleRemoveItem}
        onClearCart={handleClearCart}
        lang={lang}
      />

      {/* Profile Portfolio Drawer */}
      <CollectorProfile
        isOpen={isProfileOpen}
        onClose={() => setIsProfileOpen(false)}
        lang={lang}
      />

      {/* Detailed Spec product modal */}
      <ProductModal
        shirt={selectedShirt}
        onClose={() => setSelectedShirt(null)}
        onAddToCart={handleAddToCart}
        lang={lang}
      />

      {/* Standard Footer */}
      <Footer lang={lang} setActiveTab={setActiveTab} />
    </div>
  );
}
