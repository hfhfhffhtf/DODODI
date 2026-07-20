import { useState } from 'react';
import { X, Award, ShieldCheck, Trophy, Sparkles, Folder, Calendar } from 'lucide-react';
import { TRANSLATIONS } from '../data';

interface CollectorProfileProps {
  isOpen: boolean;
  onClose: () => void;
  lang: 'EN' | 'TH';
}

interface Achievement {
  id: string;
  titleEN: string;
  titleTH: string;
  descEN: string;
  descTH: string;
  unlocked: boolean;
  points: number;
}

export default function CollectorProfile({ isOpen, onClose, lang }: CollectorProfileProps) {
  const t = TRANSLATIONS[lang];
  const [verifyCode, setVerifyCode] = useState('');
  const [verifyResult, setVerifyResult] = useState<string | null>(null);

  if (!isOpen) return null;

  // Custom Achievements
  const achievements: Achievement[] = [
    {
      id: 'invincible',
      titleEN: "Invincibles Custodian",
      titleTH: "ผู้ดูแลสถิติไร้พ่าย",
      descEN: "Inspected or acquired the 2004 Arsenal home shirt.",
      descTH: "ตรวจสอบหรือครอบครองเสื้อเหย้าปี 2004 ของอาร์เซนอล",
      unlocked: true,
      points: 150
    },
    {
      id: 'triple-1999',
      titleEN: "Treble Connoisseur",
      titleTH: "ผู้ชื่นชมทริปเปิลแชมป์",
      descEN: "Explored the 1999 Manchester United interactive 3D studio.",
      descTH: "สำรวจสตูดิโอ 3 มิติเชิงโต้ตอบของแมนเชสเตอร์ ยูไนเต็ด ปี 1999",
      unlocked: true,
      points: 200
    },
    {
      id: 'restoration-rookie',
      titleEN: "Archival Conservator",
      titleTH: "ผู้พิทักษ์มรดกสิ่งทอ",
      descEN: "Calculated restoration values or booked a vintage repair.",
      descTH: "คำนวณมูลค่าการบูรณะหรือจองบริการซ่อมแซมเสื้อวินเทจ",
      unlocked: false,
      points: 100
    },
    {
      id: 'samba',
      titleEN: "Samba Historian",
      titleTH: "นักประวัติศาสตร์แซมบ้า",
      descEN: "Acquired or examined Brazil's World Cup collections.",
      descTH: "ซื้อหรือตรวจสอบคอลเลกชันฟุตบอลโลกของบราซิล",
      unlocked: false,
      points: 120
    }
  ];

  const totalPoints = achievements
    .filter((a) => a.unlocked)
    .reduce((acc, curr) => acc + curr.points, 0);

  return (
    <div className="fixed inset-0 z-50 overflow-hidden" id="profile-modal-overlay">
      {/* Background Backdrop blur */}
      <div className="absolute inset-0 bg-black/70 backdrop-blur-md transition-opacity" onClick={onClose} />

      <div className="absolute inset-y-0 right-0 max-w-full flex pl-10">
        <div className="w-screen max-w-md bg-[#0f172a]/70 backdrop-blur-xl border-l border-white/10 shadow-2xl flex flex-col">
          {/* Header */}
          <div className="px-6 py-5 border-b border-white/10 flex justify-between items-center bg-white/5 backdrop-blur-md">
            <h2 className="text-lg font-bold text-white flex items-center gap-2">
              <Trophy className="w-5 h-5 text-[#e9c176]" />
              <span>{lang === 'EN' ? 'Collector Portfolio' : 'แฟ้มผลงานนักสะสม'}</span>
            </h2>
            <button
              id="btn-close-profile"
              onClick={onClose}
              className="p-1.5 rounded-full hover:bg-white/10 text-neutral-400 hover:text-white transition-colors cursor-pointer"
            >
              <X className="w-5 h-5" />
            </button>
          </div>

          <div className="flex-1 overflow-y-auto p-6 space-y-6">
            {/* Collector Stadium Pass Badge */}
            <div className="relative bg-white/5 p-5 rounded-2xl border border-white/15 shadow-xl overflow-hidden backdrop-blur-xl">
              <div className="absolute top-0 right-0 w-24 h-24 bg-[#e9c176]/5 rounded-full blur-xl pointer-events-none" />
              <div className="flex justify-between items-start mb-4">
                <div>
                  <span className="bg-[#e9c176]/10 text-[#e9c176] text-[9px] font-mono uppercase tracking-widest px-2.5 py-1 rounded-full border border-[#e9c176]/20 font-bold">
                    {lang === 'EN' ? 'PRESTIGE COLLECTOR' : 'ระดับผู้สะสมทรงเกียรติ'}
                  </span>
                  <h3 className="text-white font-sans text-base font-extrabold mt-2.5">
                    Eric Cantona Jr.
                  </h3>
                  <p className="text-neutral-500 font-mono text-[10px] uppercase mt-0.5">
                    MEMBER ID: VME-1999-COLL
                  </p>
                </div>

                <div className="text-right">
                  <span className="block text-[10px] text-neutral-500 font-mono">CORE SCORE</span>
                  <span className="text-xl font-mono font-extrabold text-[#e9c176]">{totalPoints} pts</span>
                </div>
              </div>

              <div className="grid grid-cols-2 gap-3 pt-3 border-t border-white/10 text-xs font-mono text-neutral-400">
                <div className="flex items-center gap-1.5">
                  <Folder className="w-3.5 h-3.5 text-neutral-500" />
                  <span>3 Grails Owned</span>
                </div>
                <div className="flex items-center gap-1.5">
                  <Calendar className="w-3.5 h-3.5 text-neutral-500" />
                  <span>Joined Jul 2024</span>
                </div>
              </div>
            </div>

            {/* Locked Locker Room Badges */}
            <div className="space-y-4">
              <div className="flex justify-between items-center">
                <h4 className="text-xs font-bold text-neutral-400 uppercase tracking-wider font-mono flex items-center gap-1.5">
                  <Award className="w-4 h-4 text-[#e9c176]" />
                  <span>{lang === 'EN' ? 'My Digital Locker' : 'ตู้นิรภัยสะสมดิจิทัล'}</span>
                </h4>
                <span className="text-[10px] text-neutral-500 font-mono">
                  {achievements.filter((a) => a.unlocked).length}/{achievements.length} UNLOCKED
                </span>
              </div>

              <div className="space-y-3">
                {achievements.map((achievement) => (
                  <div
                    key={achievement.id}
                    id={`achievement-${achievement.id}`}
                    className={`p-4 rounded-xl border flex items-start gap-3.5 transition-all duration-300 backdrop-blur-md ${
                      achievement.unlocked
                        ? 'bg-white/10 border-[#e9c176]/25 hover:border-[#e9c176]/50 shadow-md'
                        : 'bg-white/5 border-white/5 opacity-55'
                    }`}
                  >
                    <div
                      className={`w-9 h-9 rounded-lg flex items-center justify-center flex-shrink-0 border ${
                        achievement.unlocked
                          ? 'bg-[#e9c176]/15 text-[#e9c176] border-[#e9c176]/30 shadow-[0_0_10px_rgba(233,193,118,0.15)]'
                          : 'bg-white/5 text-neutral-600 border-white/10'
                      }`}
                    >
                      <Sparkles className="w-4 h-4" />
                    </div>

                    <div className="flex-1 space-y-1">
                      <div className="flex justify-between items-center">
                        <h5 className={`text-xs font-bold ${achievement.unlocked ? 'text-white' : 'text-neutral-500'}`}>
                          {lang === 'EN' ? achievement.titleEN : achievement.titleTH}
                        </h5>
                        <span className="font-mono text-[9px] bg-white/10 px-2 py-0.5 rounded text-neutral-400">
                          +{achievement.points} pts
                        </span>
                      </div>
                      <p className="text-[11px] text-neutral-400 leading-normal">
                        {lang === 'EN' ? achievement.descEN : achievement.descTH}
                      </p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            {/* Authenticator simulated tool */}
            <div className="bg-white/5 border border-white/10 rounded-xl p-4 space-y-3 backdrop-blur-md">
              <h5 className="text-xs font-bold text-[#e9c176] uppercase tracking-wider font-mono flex items-center gap-1.5">
                <ShieldCheck className="w-4.5 h-4.5" />
                <span>{lang === 'EN' ? 'Mee-Point Authenticator' : 'ระบบตรวจสอบของแท้ Mee-Point'}</span>
              </h5>
              <p className="text-[11px] text-neutral-400 leading-relaxed">
                {lang === 'EN'
                  ? 'Have a retro shirt in your closet? Enter the code on the laundry label to test it against our historical manufacturer registers.'
                  : 'มีเสื้อแข่งวินเทจที่บ้านไหม? ป้อนรหัสบนป้ายซักผ้าเพื่อนำมาตรวจสอบความสอดคล้องกับฐานข้อมูลประวัติผู้ผลิตของเรา'}
              </p>
              <div className="flex gap-2">
                <input
                  type="text"
                  placeholder="e.g. 115201-442"
                  value={verifyCode}
                  onChange={(e) => setVerifyCode(e.target.value)}
                  className="bg-white/5 border border-white/10 focus:border-[#e9c176] focus:ring-[#e9c176] rounded-lg text-xs font-mono text-white p-2.5 flex-1"
                />
                <button
                  type="button"
                  onClick={() => {
                    if (!verifyCode.trim()) return;
                    setVerifyResult(
                      lang === 'EN'
                        ? `Code "${verifyCode}" analyzed against manufacturer registers: 100% Verified Authentic!`
                        : `วิเคราะห์รหัส "${verifyCode}" แล้ว: ผลลัพธ์ เสื้อปี 1999 ของแท้ดั้งเดิม 100%!`
                    );
                  }}
                  className="px-3 py-2 bg-[#e9c176] hover:brightness-110 text-neutral-950 rounded-lg text-xs font-bold transition-all cursor-pointer"
                >
                  Verify
                </button>
              </div>

              {verifyResult && (
                <div className="p-3 bg-emerald-500/10 border border-emerald-500/20 text-emerald-400 text-[11px] rounded-lg font-mono">
                  {verifyResult}
                </div>
              )}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
