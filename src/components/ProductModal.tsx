import { useState } from 'react';
import { X, Award, Sparkles, ShoppingBag, ShieldCheck, Tag } from 'lucide-react';
import { FootballShirt } from '../types';
import { TRANSLATIONS } from '../data';

interface ProductModalProps {
  shirt: FootballShirt | null;
  onClose: () => void;
  onAddToCart: (shirt: FootballShirt, size: 'S' | 'M' | 'L' | 'XL') => void;
  lang: 'EN' | 'TH';
}

type SizeType = 'S' | 'M' | 'L' | 'XL';

export default function ProductModal({ shirt, onClose, onAddToCart, lang }: ProductModalProps) {
  const t = TRANSLATIONS[lang];
  const [selectedSize, setSelectedSize] = useState<SizeType>('M');
  const [added, setAdded] = useState(false);

  if (!shirt) return null;

  const handleAddToCart = () => {
    onAddToCart(shirt, selectedSize);
    setAdded(true);
    setTimeout(() => {
      setAdded(false);
    }, 2000);
  };

  const sizes: SizeType[] = ['S', 'M', 'L', 'XL'];

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4 overflow-y-auto" id="product-modal-container">
      {/* Backdrop blur */}
      <div className="fixed inset-0 bg-black/75 backdrop-blur-md transition-opacity" onClick={onClose} />

      {/* Main modal panel */}
      <div className="relative bg-neutral-950 border border-neutral-800 rounded-2xl w-full max-w-4xl max-h-[90vh] overflow-y-auto shadow-2xl flex flex-col md:flex-row z-10">
        {/* Close Button */}
        <button
          id="btn-close-modal"
          onClick={onClose}
          className="absolute top-4 right-4 z-20 p-2 rounded-full bg-neutral-900 border border-neutral-800 text-neutral-400 hover:text-white hover:border-neutral-600 transition-all cursor-pointer"
        >
          <X className="w-4 h-4" />
        </button>

        {/* Column 1: Image Showcase with Glow background */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between items-center bg-gradient-to-b from-neutral-900/30 to-transparent border-b md:border-b-0 md:border-r border-neutral-900 relative">
          <div className="absolute top-6 left-6 z-10 flex flex-wrap gap-1.5">
            {shirt.status.map((badge) => (
              <span
                key={badge}
                className="bg-[#e9c176]/10 text-[#e9c176] border border-[#e9c176]/30 px-3 py-1 rounded-full text-[10px] font-mono uppercase tracking-wider font-semibold"
              >
                {lang === 'EN' ? badge : t[`${badge.toLowerCase().replace(' ', '')}Badge` as keyof typeof t] || badge}
              </span>
            ))}
          </div>

          <div className="flex-1 w-full flex items-center justify-center min-h-[250px] relative">
            {/* Subtle stadium glow */}
            <div className="absolute w-44 h-44 bg-emerald-500/5 blur-[50px] rounded-full pointer-events-none" />
            <img
              src={shirt.image}
              alt={shirt.name}
              className="w-full max-h-[300px] object-contain filter drop-shadow-[0_20px_35px_rgba(0,0,0,0.85)] hover:scale-105 transition-transform duration-500"
            />
          </div>

          <div className="w-full text-center mt-4">
            <p className="font-mono text-[10px] text-neutral-500 uppercase tracking-widest">
              {lang === 'EN' ? 'Tactile Gallery Artifact No.' : 'รหัสโบราณวัตถุสิ่งทอที่'} VME-{shirt.id.toUpperCase()}
            </p>
          </div>
        </div>

        {/* Column 2: Detailed Curatorial Specs */}
        <div className="w-full md:w-1/2 p-6 sm:p-8 flex flex-col justify-between space-y-6">
          <div className="space-y-4">
            <div className="space-y-1">
              <p className="font-mono text-xs text-[#e9c176] uppercase tracking-widest font-semibold">
                {shirt.manufacturer} • {shirt.year}
              </p>
              <h3 className="font-sans text-2xl font-extrabold text-white leading-tight">
                {shirt.name}
              </h3>
            </div>

            {/* Scorecard grids */}
            <div className="grid grid-cols-3 gap-2 py-3.5 border-y border-neutral-900">
              <div className="text-center p-2 bg-neutral-900/40 rounded-lg border border-white/5">
                <span className="block text-[10px] text-neutral-500 uppercase font-mono">{t.ratingLabel}</span>
                <span className="font-mono text-xs font-extrabold text-[#e9c176]">{shirt.rating}</span>
              </div>
              <div className="text-center p-2 bg-neutral-900/40 rounded-lg border border-white/5">
                <span className="block text-[10px] text-neutral-500 uppercase font-mono">{t.manufacturerLabel}</span>
                <span className="font-mono text-xs font-semibold text-white">{shirt.manufacturer}</span>
              </div>
              <div className="text-center p-2 bg-neutral-900/40 rounded-lg border border-white/5">
                <span className="block text-[10px] text-neutral-500 uppercase font-mono">{t.yearLabel}</span>
                <span className="font-mono text-xs font-semibold text-white truncate max-w-full block">
                  {shirt.year.split(' ')[0]}
                </span>
              </div>
            </div>

            {/* Localized Descriptions */}
            <div className="space-y-3 font-sans text-sm leading-relaxed text-neutral-400">
              <p>{lang === 'EN' ? shirt.descriptionEN : shirt.descriptionTH}</p>
              {shirt.historyEN && (
                <div className="bg-neutral-900/30 p-3.5 rounded-xl border border-neutral-800 space-y-1.5">
                  <span className="text-[10px] text-[#e9c176] uppercase tracking-wider font-mono font-bold flex items-center gap-1.5">
                    <Sparkles className="w-3.5 h-3.5" />
                    {lang === 'EN' ? 'Historical Lore' : 'เรื่องเล่าทางประวัติศาสตร์'}
                  </span>
                  <p className="text-xs text-neutral-400 leading-normal">
                    {lang === 'EN' ? shirt.historyEN : shirt.historyTH}
                  </p>
                </div>
              )}
            </div>
          </div>

          <div className="space-y-4 pt-4 border-t border-neutral-900">
            {/* Size Picker */}
            <div className="space-y-2">
              <div className="flex justify-between items-center text-xs text-neutral-400">
                <span className="uppercase tracking-wider font-mono font-bold flex items-center gap-1">
                  <Tag className="w-3.5 h-3.5" />
                  {t.size}
                </span>
                <span className="text-neutral-500 underline cursor-pointer hover:text-white">
                  {lang === 'EN' ? 'Size Guide' : 'คู่มือขนาดเสื้อ'}
                </span>
              </div>
              <div className="grid grid-cols-4 gap-2">
                {sizes.map((sz) => (
                  <button
                    key={sz}
                    id={`btn-size-${sz}`}
                    onClick={() => setSelectedSize(sz)}
                    className={`py-2.5 rounded-lg text-xs font-mono font-bold border transition-all cursor-pointer ${
                      selectedSize === sz
                        ? 'bg-[#e9c176] text-neutral-950 border-[#e9c176]'
                        : 'bg-neutral-900 text-neutral-400 border-neutral-800 hover:text-white hover:border-neutral-600'
                    }`}
                  >
                    {sz}
                  </button>
                ))}
              </div>
            </div>

            {/* Add to Cart Actions */}
            <div className="flex justify-between items-center gap-4 pt-2">
              <div className="flex flex-col">
                <span className="text-[10px] text-neutral-500 uppercase font-mono">
                  {lang === 'EN' ? 'ACQUISITION PRICE' : 'ราคาจัดหา'}
                </span>
                <span className="text-white text-xl font-mono font-extrabold">${shirt.price.toFixed(2)}</span>
              </div>

              <button
                id="btn-modal-add-cart"
                onClick={handleAddToCart}
                className={`flex-1 py-3.5 px-6 rounded-xl font-bold text-xs flex items-center justify-center gap-2 shadow-lg transition-all cursor-pointer ${
                  added
                    ? 'bg-emerald-500 text-white'
                    : 'bg-[#e9c176] text-neutral-950 hover:brightness-110'
                }`}
              >
                {added ? (
                  <>
                    <ShieldCheck className="w-4.5 h-4.5" />
                    <span>{lang === 'EN' ? 'SECURED IN CART' : 'เพิ่มในตะกร้าสำเร็จ'}</span>
                  </>
                ) : (
                  <>
                    <ShoppingBag className="w-4.5 h-4.5" />
                    <span>{lang === 'EN' ? 'ACQUIRE THIS ARTIFACT' : 'สั่งซื้อชิ้นประวัติศาสตร์นี้'}</span>
                  </>
                )}
              </button>
            </div>

            {/* Certifications footer in modal */}
            <div className="flex gap-2 bg-neutral-900/30 p-3 rounded-lg text-[10px] text-neutral-500 leading-normal">
              <Award className="w-4 h-4 flex-shrink-0 text-[#e9c176] mt-0.5" />
              <span>
                {lang === 'EN'
                  ? 'Guaranteed 100% authentic original manufactured kit. Monitored by our physical curator team. High-end collector graded.'
                  : 'รับประกันเสื้อกีฬาลิขสิทธิ์แท้ผู้ผลิตดั้งเดิม 100% ผ่านการตรวจสอบโดยผู้เชี่ยวชาญ ได้รับการจัดหมวดหมู่เกรดนักสะสมระดับสูง'}
              </span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
