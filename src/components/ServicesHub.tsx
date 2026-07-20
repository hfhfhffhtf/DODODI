import { useState, FormEvent } from 'react';
import { Sparkles, HelpCircle, Shield, ArrowRight, Zap, CheckCircle2 } from 'lucide-react';
import { TRANSLATIONS } from '../data';

interface ServicesHubProps {
  lang: 'EN' | 'TH';
}

export default function ServicesHub({ lang }: ServicesHubProps) {
  const t = TRANSLATIONS[lang];
  const [sliderVal, setSliderVal] = useState(50);

  // Consignment Appraisal Calculator State
  const [consignBrand, setConsignBrand] = useState('Adidas');
  const [consignEra, setConsignEra] = useState('1990s');
  const [consignCondition, setConsignCondition] = useState(9);
  const [estimatedValue, setEstimatedValue] = useState<number | null>(null);
  const [consignSubmitted, setConsignSubmitted] = useState(false);

  // Sourcing form state
  const [sourced, setSourced] = useState(false);
  const [restored, setRestored] = useState(false);

  const calculateAppraisal = (e: FormEvent) => {
    e.preventDefault();
    let baseVal = 100;

    // Weight by Brand
    if (consignBrand === 'Nike') baseVal += 80;
    else if (consignBrand === 'Adidas') baseVal += 90;
    else if (consignBrand === 'Umbro') baseVal += 120;
    else baseVal += 50;

    // Weight by Era
    if (consignEra === '1970s') baseVal += 250;
    else if (consignEra === '1980s') baseVal += 180;
    else if (consignEra === '1990s') baseVal += 100;
    else baseVal += 30;

    // Weight by Condition
    baseVal = baseVal * (consignCondition / 10);

    setEstimatedValue(Math.round(baseVal));
  };

  return (
    <div id="services-suite" className="space-y-20 py-8">
      {/* Introduction */}
      <div className="text-center max-w-3xl mx-auto space-y-4">
        <span className="font-mono text-xs text-[#e9c176] uppercase tracking-[0.25em] font-bold">
          {lang === 'EN' ? 'Bespoke Sports Care' : 'บริการดูแลเสื้อกีฬาเฉพาะทาง'}
        </span>
        <h2 className="font-display-xl text-3xl sm:text-4xl text-white font-extrabold">
          {lang === 'EN' ? 'PRESERVE THE LEGACY' : 'อนุรักษ์มรดกลูกหนังทรงคุณค่า'}
        </h2>
        <p className="font-sans text-sm sm:text-base text-neutral-400 leading-relaxed">
          {lang === 'EN'
            ? 'We offer museum-grade restoration and global sourcing services for authentic football sportswear. Keep your treasures pristine or seek your holy grails.'
            : 'เราขอมอบบริการบูรณะเกรดพิพิธภัณฑ์และจัดหาเสื้อแข่งจากทั่วทุกมุมโลก รักษาเสื้อล้ำค่าของคุณให้อยู่ในสภาพสมบูรณ์หรือตามหาสุดยอดปรารถนา'}
        </p>
      </div>

      {/* Grid: Restoration Slider vs Booking */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12 items-center">
        {/* Interactive Before/After slider */}
        <div className="space-y-6">
          <div className="space-y-2">
            <h3 className="font-sans text-lg font-bold text-white flex items-center gap-2">
              <Sparkles className="w-5 h-5 text-[#e9c176]" />
              <span>{lang === 'EN' ? 'Interactive Restoration Slider' : 'แถบเปรียบเทียบผลลัพธ์การบูรณะ'}</span>
            </h3>
            <p className="text-neutral-400 text-xs">
              {lang === 'EN'
                ? 'Drag the slider to inspect sponsor restoration. Left shows dirty/peeling print, right shows velvet smooth restored print.'
                : 'เลื่อนแถบสไลด์เพื่อตรวจสอบก่อนและหลังการซ่อมแซมสปอนเซอร์ ฝั่งซ้ายคือรอยเปื้อนหลุดลอก ฝั่งขวาคือตัวสกรีนกำมะหยี่ที่นุ่มและสมบูรณ์'}
            </p>
          </div>

          <div className="relative h-[280px] rounded-2xl overflow-hidden border border-white/10 shadow-2xl select-none">
            {/* Base Image (Restored Right Side) */}
            <div className="absolute inset-0 bg-[#13112c]/40 backdrop-blur-md flex items-center justify-center p-8">
              <div className="text-center">
                <span className="bg-emerald-500/10 text-emerald-400 border border-emerald-500/20 text-[10px] font-mono px-3 py-1 rounded-full uppercase font-bold">
                  AFTER RESTORATION
                </span>
                <p className="font-sans text-3xl font-extrabold text-white mt-4 tracking-tighter uppercase">
                  SHARP Sponsor
                </p>
                <p className="text-emerald-400 text-xs font-mono mt-1">Velvet-Smooth & Bright Red</p>
              </div>
            </div>

            {/* overlay Image (Before Left Side) */}
            <div
              className="absolute inset-0 bg-black/50 backdrop-blur-md flex items-center justify-center p-8 border-r-2 border-[#e9c176]"
              style={{ clipPath: `polygon(0 0, ${sliderVal}% 0, ${sliderVal}% 100%, 0 100%)` }}
            >
              <div className="text-center">
                <span className="bg-red-500/10 text-red-400 border border-red-500/20 text-[10px] font-mono px-3 py-1 rounded-full uppercase font-bold">
                  BEFORE RESTORATION
                </span>
                <p className="font-sans text-3xl font-extrabold text-neutral-600 mt-4 tracking-tighter uppercase line-through decoration-red-500/30">
                  SHA_P Spo_sor
                </p>
                <p className="text-red-400 text-xs font-mono mt-1">Faded, Cracked & Peeling</p>
              </div>
            </div>

            {/* Input Slider overlay */}
            <input
              type="range"
              min="0"
              max="100"
              value={sliderVal}
              onChange={(e) => setSliderVal(Number(e.target.value))}
              className="absolute inset-0 w-full h-full opacity-0 cursor-ew-resize z-20"
            />
          </div>
        </div>

        {/* Restoration Request Form */}
        <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6 backdrop-blur-xl">
          <div className="space-y-1">
            <h3 className="font-sans text-base font-extrabold text-white uppercase tracking-tight">
              {lang === 'EN' ? 'Book Restoration Service' : 'จองคิวบริการบูรณะผ้า'}
            </h3>
            <p className="text-xs text-neutral-400">
              {lang === 'EN'
                ? 'Fill out your details to coordinate a white-glove shipping voucher for restoration care.'
                : 'กรอกข้อมูลส่วนตัวเพื่อรับคูปองจัดส่งพัสดุดูแลเป็นพิเศษไปยังสตูดิโอของเรา'}
            </p>
          </div>

          {restored ? (
            <div className="p-8 border border-emerald-500/20 bg-emerald-500/5 rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-white text-sm font-bold">RESTORATION REQUEST LOGGED</h4>
              <p className="text-neutral-400 text-xs leading-normal">
                {lang === 'EN'
                  ? 'Our lead conservator will email you within 24 hours to coordinate secure shipping.'
                  : 'หัวหน้าสไตลิสต์ผู้บูรณะผ้าจะส่งอีเมลหาคุณใน 24 ชั่วโมงเพื่อประสานงานการจัดส่ง'}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setRestored(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                    placeholder="John Doe"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                    placeholder="john@example.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Shirt Details & Era</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                  placeholder="e.g. Manchester United 1999 Home"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Requested Service</label>
                <select className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5">
                  <option>Archival Gentle Wash ($25)</option>
                  <option>Sponsor Peeling/Restoration ($45)</option>
                  <option>Stitch & Thread Repair ($30)</option>
                  <option>Complete Master Revitalize ($85)</option>
                </select>
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#e9c176] text-neutral-950 font-bold rounded-xl text-xs hover:brightness-110 shadow-lg transition-all cursor-pointer"
              >
                Book Restoration Ticket
              </button>
            </form>
          )}
        </div>
      </div>

      {/* appraisal calculator and private sourcing request split */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-12">
        {/* Instant appraisal calculator */}
        <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6 backdrop-blur-xl">
          <div className="space-y-1">
            <h3 className="font-sans text-base font-extrabold text-white uppercase tracking-tight">
              {lang === 'EN' ? 'Instant Appraisal Calculator' : 'ระบบคำนวณมูลค่าฝากขายด่วน'}
            </h3>
            <p className="text-xs text-neutral-400">
              {lang === 'EN'
                ? 'Check estimated consignment values based on historical auction indexes.'
                : 'ประเมินราคารับซื้อเบื้องต้นตามดัชนีราคาการประมูลเสื้อวินเทจสากล'}
            </p>
          </div>

          {consignSubmitted ? (
            <div className="p-8 border border-[#e9c176]/20 bg-[#e9c176]/5 rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-[#e9c176] mx-auto" />
              <h4 className="text-white text-sm font-bold">CONSIGNMENT PROCESS INITIATED</h4>
              <p className="text-neutral-400 text-xs leading-normal">
                {lang === 'EN'
                  ? 'We have recorded your estimation details. Our team will contact you shortly to complete authentication and secure the listing.'
                  : 'เราได้บันทึกรายละเอียดการประเมินราคาของคุณแล้ว ทีมงานของเราจะติดต่อกลับหาคุณโดยเร็วเพื่อส่งคู่มือการฝากขายเสร็จสมบูรณ์'}
              </p>
            </div>
          ) : (
            <form onSubmit={calculateAppraisal} className="space-y-4">
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Brand Maker</label>
                  <select
                    value={consignBrand}
                    onChange={(e) => setConsignBrand(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                  >
                    <option value="Nike">Nike</option>
                    <option value="Adidas">Adidas</option>
                    <option value="Umbro">Umbro</option>
                    <option value="Puma">Puma / Other</option>
                  </select>
                </div>

                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Historical Era</label>
                  <select
                    value={consignEra}
                    onChange={(e) => setConsignEra(e.target.value)}
                    className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                  >
                    <option value="1970s">1970s (Pre-sponsorship)</option>
                    <option value="1980s">1980s (Retro Classic)</option>
                    <option value="1990s">1990s (Grail Era)</option>
                    <option value="2000s">2000s (Modern Vintage)</option>
                  </select>
                </div>
              </div>

              <div>
                <div className="flex justify-between text-xs font-mono text-neutral-400 mb-1">
                  <span>Fabric Condition Rating</span>
                  <span className="text-[#e9c176] font-bold">{consignCondition}/10</span>
                </div>
                <input
                  type="range"
                  min="1"
                  max="10"
                  value={consignCondition}
                  onChange={(e) => setConsignCondition(Number(e.target.value))}
                  className="w-full h-1 bg-white/10 rounded-lg appearance-none cursor-pointer"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-white/5 border border-white/10 hover:bg-white/10 text-white font-bold rounded-xl text-xs transition-all cursor-pointer"
              >
                Estimate Consignment Value
              </button>
            </form>
          )}

          {estimatedValue !== null && !consignSubmitted && (
            <div className="p-4 bg-[#e9c176]/5 border border-[#e9c176]/20 rounded-xl flex items-center justify-between text-xs">
              <div className="space-y-0.5">
                <span className="text-neutral-500 font-mono block text-[9px] uppercase">ESTIMATED VALUATION</span>
                <span className="text-white font-mono text-lg font-bold">${estimatedValue} - ${Math.round(estimatedValue * 1.3)}</span>
              </div>
              <button
                type="button"
                onClick={() => setConsignSubmitted(true)}
                className="px-3 py-2 bg-[#e9c176] text-neutral-950 rounded-lg font-bold hover:brightness-110 transition-all flex items-center gap-1 cursor-pointer"
              >
                <span>Consign Now</span>
                <ArrowRight className="w-3.5 h-3.5" />
              </button>
            </div>
          )}
        </div>

        {/* Private Sourcing request form */}
        <div className="bg-white/5 border border-white/10 p-6 sm:p-8 rounded-2xl shadow-xl space-y-6 backdrop-blur-xl">
          <div className="space-y-1">
            <h3 className="font-sans text-base font-extrabold text-white uppercase tracking-tight">
              {lang === 'EN' ? 'Private Sourcing Request' : 'ยื่นเรื่องฝากหาเสื้อลับ'}
            </h3>
            <p className="text-xs text-neutral-400">
              {lang === 'EN'
                ? 'Seeking a particular Grail that is currently unlisted? Task our curators to search global private networks.'
                : 'ตามหาเสื้อตัวแรร์ที่ในร้านไม่มีในขณะนี้ใช่หรือไม่? จ้างวานผู้เชี่ยวชาญของเราเพื่อเสาะหาผ่านเครือข่ายส่วนตัวระดับสากล'}
            </p>
          </div>

          {sourced ? (
            <div className="p-8 border border-emerald-500/20 bg-emerald-500/5 rounded-xl text-center space-y-3">
              <CheckCircle2 className="w-8 h-8 text-emerald-400 mx-auto" />
              <h4 className="text-white text-sm font-bold">SOURCING MISSION DEPLOYED</h4>
              <p className="text-neutral-400 text-xs leading-normal">
                {lang === 'EN'
                  ? 'We have tasked our European and South American contacts. Sourcing status will report to your portfolio.'
                  : 'เราได้มอบหมายงานผู้ติดต่อของเราในยุโรปและอเมริกาใต้แล้ว สถานะการค้นหาจะรายงานไปยังพอร์ตสะสมของคุณ'}
              </p>
            </div>
          ) : (
            <form
              onSubmit={(e) => {
                e.preventDefault();
                setSourced(true);
              }}
              className="space-y-4"
            >
              <div className="grid grid-cols-2 gap-4">
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Your Name</label>
                  <input
                    type="text"
                    required
                    className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                    placeholder="e.g. Gary Neville"
                  />
                </div>
                <div>
                  <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Email</label>
                  <input
                    type="email"
                    required
                    className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                    placeholder="gary@reds.com"
                  />
                </div>
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Grail Shirt Description & Size Needed</label>
                <input
                  type="text"
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                  placeholder="e.g. Barcelona 1997/98 Away (Ronaldo #9), Size Large"
                />
              </div>

              <div>
                <label className="block text-[10px] font-mono text-neutral-400 uppercase mb-1">Max Budget (USD)</label>
                <input
                  type="number"
                  required
                  className="w-full bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] text-xs rounded-lg text-white p-2.5"
                  placeholder="e.g. $500"
                />
              </div>

              <button
                type="submit"
                className="w-full py-3 bg-[#e9c176] text-neutral-950 font-bold rounded-xl text-xs hover:brightness-110 shadow-lg transition-all cursor-pointer"
              >
                Deploy Sourcing Mission
              </button>
            </form>
          )}
        </div>
      </div>
    </div>
  );
}
