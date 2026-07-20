import { useState } from 'react';
import { Calendar, Shield, Sparkles, Star } from 'lucide-react';

interface TimelineEvent {
  year: string;
  titleEN: string;
  titleTH: string;
  descEN: string;
  descTH: string;
  badgeEN: string;
  badgeTH: string;
  shirtReference: string;
  loreEN: string;
  loreTH: string;
}

interface HistoryTimelineProps {
  lang: 'EN' | 'TH';
}

export default function HistoryTimeline({ lang }: HistoryTimelineProps) {
  const [selectedEvent, setSelectedEvent] = useState<number>(0);

  const events: TimelineEvent[] = [
    {
      year: "1990",
      titleEN: "West Germany Geometrics",
      titleTH: "เสื้อเรขาคณิตเยอรมนีตะวันตก",
      badgeEN: "WORLD CUP TRIUMPH",
      badgeTH: "แชมป์ฟุตบอลโลก 1990",
      descEN: "The tournament that established geometry patterns as the peak of football jersey design.",
      descTH: "ทัวร์นาเมนต์ที่สร้างมาตรฐานใหม่ให้กับดีไซน์เสื้อฟุตบอลในรูปเรขาคณิต",
      shirtReference: "West Germany 1990 Home Template",
      loreEN: "Lothar Matthäus lifted the legendary trophy in Rome wearing the most iconic chest ribbon design ever created. It remains an absolute standard of retro football fashion.",
      loreTH: "โลธาร์ มัทเทอุส ชูถ้วยรางวัลอันทรงเกียรติที่กรุงโรม พร้อมสวมใส่ชุดแข่งลายริบบิ้นที่โด่งดังที่สุดในโลก ปัจจุบันชุดแข่งนี้เป็นบรรทัดฐานของคำว่า เรโทร สตรีทแวร์"
    },
    {
      year: "1994",
      titleEN: "The Athens Demolition",
      titleTH: "ถล่มดรีมทีมที่เอเธนส์",
      badgeEN: "CHAMPIONS LEAGUE CHAMPION",
      badgeTH: "แชมป์เปียนส์ลีกมหากาพย์",
      descEN: "AC Milan defeats Cruyff's Barcelona Dream Team in stunning fashion.",
      descTH: "เอซี มิลาน เอาชนะดรีมทีมบาร์เซโลนาของโยฮัน ครัฟฟ์ อย่างล้นหลาม",
      shirtReference: "AC Milan Scudetto Home 1993/94",
      loreEN: "Despite being underdogs, Fabio Capello's Rossoneri played in their classic Motta-sponsored Lotto kits, destroying Barcelona 4-0. The match cemented Milan as tacticians of the era.",
      loreTH: "แม้จะถูกมองว่าเป็นรองทีมบาร์เซโลนา แต่ลูกทีมของ ฟาบิโอ คาเปลโล ภายใต้ชุดลายทางแดงดำแบรนด์ Lotto ถล่มไปยับเยิน 4-0 กลายเป็นตำนานจารึกแห่งถ้วยบิ๊กเอียร์"
    },
    {
      year: "1998",
      titleEN: "Samba Dominance",
      titleTH: "ระบำแซมบ้าเรืองรอง",
      badgeEN: "THE PHENOMENON SEASON",
      badgeTH: "ฤดูกาลยอดดาวยิงโล้นทองคำ",
      descEN: "Ronaldo 'Il Fenomeno' captivates the world in canary yellow.",
      descTH: "โรนัลโด โชว์เพลงแข้งสะกดใจแฟนบอลทั่วโลกในเสื้อเหลืองคานารี",
      shirtReference: "Brazil 1998 World Cup Home",
      loreEN: "Ronaldo's speed and unmatched skill in France 98 created a global sensation. The simple canary yellow shirt with green piping became the visual representation of speed itself.",
      loreTH: "ทักษะและความเร็วระดับปรากฏการณ์ของโรนัลโดที่ฝรั่งเศสปี 98 สร้างความคลั่งไคล้ไปทั่วโลก เสื้อสีเหลืองแถบเขียวจึงเปรียบเสมือนสัญลักษณ์ของเกมรุกที่น่าตื่นเต้นที่สุด"
    },
    {
      year: "1999",
      titleEN: "The Camp Nou Miracle",
      titleTH: "ปาฏิหาริย์แห่งคัมป์นู",
      badgeEN: "THE HISTORIC TREBLE",
      badgeTH: "ทริปเปิลแชมป์ประวัติศาสตร์",
      descEN: "Manchester United clinches three trophies in a dramatic 120 seconds.",
      descTH: "แมนเชสเตอร์ยูไนเต็ดคว้าสามแชมป์รวดในเวลาเพียง 2 นาทีสุดท้ายอันบีบหัวใจ",
      shirtReference: "Manchester United Home 1999",
      loreEN: "Trailing 1-0 in stoppage time against Bayern Munich, United scored two corner goals in dramatic fashion. Teddy Sheringham and Ole Gunnar Solskjaer sealed United's legendary Treble on that unforgettable night.",
      loreTH: "ขณะที่ตามหลังบาเยิร์นมิวนิกอยู่ 1-0 ยูไนเต็ดทำสองประตูช่วงทดเวลาบาดเจ็บจากลูกเตะมุม ส่งทีมผงาดคว้าสามแชมป์ยิ่งใหญ่อย่างน่าเหลือเชื่อที่สุดในประวัติศาสตร์"
    },
    {
      year: "2004",
      titleEN: "The Invincibles Era",
      titleTH: "ยุคสมัยไร้พ่ายอันเกรียงไกร",
      badgeEN: "49 GAMES UNDEFEATED",
      badgeTH: "สถิติไร้พ่าย 49 นัด",
      descEN: "Arsenal finishes the Premier League season without a single loss.",
      descTH: "อาร์เซนอลจบฤดูกาลพรีเมียร์ลีกโดยไม่แพ้ทีมใดเลยตลอดทั้งฤดูกาล",
      shirtReference: "Arsenal 2004/05 O2 Home Kit",
      loreEN: "Wenger's tactical genius combined with Henry's blistering speed led the Gunners to a flawless gold gold season. The Red kit with pristine white sleeves became a permanent emblem of invincibility.",
      loreTH: "อัจฉริยะภาพของอาร์เซน เวนเกอร์ ร่วมกับความคมของอองรี นำทัพปืนใหญ่คว้าแชมป์ทองคำไร้พ่ายในพรีเมียร์ลีกได้อย่างยิ่งใหญ่ เสื้อเหย้าแขนขาวของสโมสรกลายเป็นภาพจำอมตะตลอดกาล"
    }
  ];

  return (
    <div id="museum-timeline" className="space-y-12 py-8">
      {/* Intro */}
      <div className="text-center max-w-2xl mx-auto space-y-3">
        <span className="font-mono text-xs text-[#e9c176] uppercase tracking-[0.25em] font-bold flex justify-center items-center gap-1.5">
          <Star className="w-3.5 h-3.5 fill-[#e9c176]" />
          {lang === 'EN' ? 'Digital Museum Hub' : 'พิพิธภัณฑ์ประวัติศาสตร์ฟุตบอล'}
        </span>
        <h2 className="font-display-xl text-3xl text-white font-extrabold tracking-tight uppercase">
          {lang === 'EN' ? 'THE CHRONICLES OF FABRIC' : 'จดหมายเหตุผืนผ้าใบ'}
        </h2>
        <p className="font-sans text-xs sm:text-sm text-neutral-400 leading-relaxed">
          {lang === 'EN'
            ? 'Inspect the key historic turning points where design matched legendary moments. Click any season to read the curatorial brief.'
            : 'ตรวจสอบจุดเปลี่ยนสำคัญทางประวัติศาสตร์ฟุตบอลที่งานออกแบบเข้าคู่กับโมเมนต์สำคัญ คลิกเลือกฤดูกาลด้านล่างเพื่ออ่านบทสรุป'}
        </p>
      </div>

      {/* Horizontal timeline rail */}
      <div className="relative flex justify-between items-center max-w-4xl mx-auto px-6 py-4">
        {/* Connection Rail line */}
        <div className="absolute left-12 right-12 h-[2px] bg-white/10 z-0" />

        {events.map((evt, idx) => (
          <button
            key={idx}
            id={`timeline-node-${evt.year}`}
            onClick={() => setSelectedEvent(idx)}
            className="relative z-10 flex flex-col items-center group cursor-pointer"
          >
            {/* Year Badge Node */}
            <span
              className={`font-mono text-xs font-bold px-3 py-1.5 rounded-full border transition-all duration-300 ${
                selectedEvent === idx
                  ? 'bg-[#e9c176] text-neutral-950 border-[#e9c176] shadow-[0_0_15px_rgba(233,193,118,0.4)] scale-110'
                  : 'bg-white/5 text-neutral-400 border-white/10 backdrop-blur-md group-hover:text-white group-hover:border-white/20'
              }`}
            >
              {evt.year}
            </span>
          </button>
        ))}
      </div>

      {/* Selected Event Details Panel (Interactive Glassmorphic brief) */}
      <div
        id="timeline-brief-card"
        className="max-w-4xl mx-auto bg-white/5 border border-white/10 backdrop-blur-xl rounded-2xl p-6 sm:p-8 shadow-2xl flex flex-col md:flex-row gap-8 items-center"
      >
        {/* Left Side: Symbolic badge styling */}
        <div className="w-full md:w-1/3 text-center space-y-4">
          <div className="w-24 h-24 rounded-full bg-[#e9c176]/5 border border-[#e9c176]/20 flex items-center justify-center mx-auto text-[#e9c176] shadow-[0_0_20px_rgba(233,193,118,0.05)]">
            <Shield className="w-10 h-10 stroke-[1.25]" />
          </div>
          <div>
            <span className="inline-block bg-[#e9c176]/10 text-[#e9c176] border border-[#e9c176]/25 font-mono text-[9px] uppercase tracking-wider px-2.5 py-1 rounded-full font-bold">
              {lang === 'EN' ? events[selectedEvent].badgeEN : events[selectedEvent].badgeTH}
            </span>
            <p className="font-mono text-xs text-neutral-400 mt-2.5 font-semibold">
              {events[selectedEvent].shirtReference}
            </p>
          </div>
        </div>

        {/* Right Side: Detailed historical content */}
        <div className="flex-1 space-y-4">
          <div className="space-y-1">
            <span className="font-mono text-[10px] text-emerald-400 uppercase tracking-widest font-bold">
              {lang === 'EN' ? 'CURATORIAL DOSSIER' : 'บทความผู้เชี่ยวชาญ'}
            </span>
            <h4 className="font-sans text-xl font-extrabold text-white">
              {lang === 'EN' ? events[selectedEvent].titleEN : events[selectedEvent].titleTH}
            </h4>
          </div>

          <p className="font-sans text-sm text-neutral-300 leading-relaxed border-l-2 border-[#e9c176] pl-4">
            {lang === 'EN' ? events[selectedEvent].descEN : events[selectedEvent].descTH}
          </p>

          <p className="font-sans text-xs text-neutral-400 leading-relaxed pt-2">
            {lang === 'EN' ? events[selectedEvent].loreEN : events[selectedEvent].loreTH}
          </p>
        </div>
      </div>
    </div>
  );
}
