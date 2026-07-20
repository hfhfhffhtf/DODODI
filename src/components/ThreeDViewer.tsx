import { useState, useRef, MouseEvent } from 'react';
import { Rotate3d, Sun, Search, Maximize2, Zap } from 'lucide-react';
import { FootballShirt } from '../types';
import { TRANSLATIONS } from '../data';

interface ThreeDViewerProps {
  shirt: FootballShirt;
  lang: 'EN' | 'TH';
}

type LightMode = 'moody' | 'turf' | 'gallery';

export default function ThreeDViewer({ shirt, lang }: ThreeDViewerProps) {
  const t = TRANSLATIONS[lang];
  const [rotationY, setRotationY] = useState(15);
  const [rotationX, setRotationX] = useState(5);
  const [isDragging, setIsDragging] = useState(false);
  const [lightMode, setLightMode] = useState<LightMode>('moody');
  const [zoomMode, setZoomMode] = useState(false);
  const [activeHotspot, setActiveHotspot] = useState<number | null>(null);

  const startX = useRef(0);
  const startY = useRef(0);

  const handleMouseDown = (e: MouseEvent) => {
    setIsDragging(true);
    startX.current = e.clientX;
    startY.current = e.clientY;
  };

  const handleMouseMove = (e: MouseEvent) => {
    if (!isDragging) return;
    const deltaX = e.clientX - startX.current;
    const deltaY = e.clientY - startY.current;

    setRotationY((prev) => (prev + deltaX * 0.5) % 360);
    setRotationX((prev) => Math.max(-30, Math.min(30, prev - deltaY * 0.5)));

    startX.current = e.clientX;
    startY.current = e.clientY;
  };

  const handleMouseUpOrLeave = () => {
    setIsDragging(false);
  };

  const resetView = () => {
    setRotationY(15);
    setRotationX(5);
    setZoomMode(false);
    setActiveHotspot(null);
  };

  // Coordinates and text for 1999 Manchester United hotspots
  const defaultHotspots = shirt.hotspots || [
    { x: 30, y: 25, titleEN: "Embroidery", titleTH: "ปักโลโก้แบรนด์", descEN: "Flawless authentic crest stitching.", descTH: "งานปักตราสัญลักษณ์ดั้งเดิมสภาพยอดเยี่ยม" },
    { x: 50, y: 55, titleEN: "Retro Sponsor", titleTH: "สปอนเซอร์ย้อนยุค", descEN: "Original high-contrast screen print.", descTH: "งานพิมพ์สกรีนสปอนเซอร์ดั้งเดิมที่คมชัด" },
    { x: 50, y: 15, titleEN: "Ribbed Collar", titleTH: "คอเสื้อแถบถัก", descEN: "Perfect structural integrity.", descTH: "รูปทรงคอเสื้อและเนื้อผ้าทอมีความสมบูรณ์แบบ" }
  ];

  // Dynamic style based on light mode
  const getLightingClass = () => {
    switch (lightMode) {
      case 'turf':
        return 'bg-gradient-to-b from-[#0d2c24]/40 via-[#131313] to-[#131313] border-emerald-500/20';
      case 'gallery':
        return 'bg-gradient-to-b from-[#412d00]/30 via-[#131313] to-[#131313] border-[#e9c176]/20';
      default:
        return 'bg-gradient-to-b from-neutral-900/50 via-[#131313] to-[#131313] border-white/5';
    }
  };

  const getSpotlightGlow = () => {
    switch (lightMode) {
      case 'turf':
        return 'bg-emerald-500/10 blur-[90px]';
      case 'gallery':
        return 'bg-[#e9c176]/15 blur-[90px]';
      default:
        return 'bg-neutral-500/5 blur-[90px]';
    }
  };

  return (
    <div
      id={`3d-viewer-${shirt.id}`}
      className={`relative w-full h-[520px] rounded-2xl border transition-all duration-700 overflow-hidden shadow-2xl flex flex-col items-center justify-between p-6 ${getLightingClass()}`}
    >
      {/* Background Spotlight Glow */}
      <div className={`absolute w-[300px] h-[300px] top-12 rounded-full transition-all duration-700 -z-10 ${getSpotlightGlow()}`} />

      {/* Header controls inside viewer */}
      <div className="w-full flex justify-between items-center z-10">
        <div className="flex items-center gap-2 bg-neutral-950/70 backdrop-blur-md px-3.5 py-1.5 rounded-full border border-white/10">
          <Sun className="w-3.5 h-3.5 text-[#e9c176]" />
          <span className="font-sans text-[11px] uppercase tracking-wider text-neutral-400 font-semibold">
            {lang === 'EN' ? 'Atmosphere:' : 'บรรยากาศ:'}
          </span>
          <div className="flex gap-1 ml-1">
            {(['moody', 'turf', 'gallery'] as LightMode[]).map((mode) => (
              <button
                key={mode}
                id={`btn-light-${mode}`}
                onClick={() => setLightMode(mode)}
                className={`text-[10px] font-mono uppercase px-2 py-0.5 rounded transition-all cursor-pointer ${
                  lightMode === mode
                    ? 'bg-[#e9c176] text-neutral-950 font-bold'
                    : 'text-neutral-400 hover:text-white'
                }`}
              >
                {mode}
              </button>
            ))}
          </div>
        </div>

        <button
          id="btn-zoom-toggle"
          onClick={() => setZoomMode(!zoomMode)}
          className={`flex items-center gap-1.5 px-3 py-1.5 rounded-full border backdrop-blur-md text-xs font-semibold cursor-pointer transition-all ${
            zoomMode
              ? 'bg-emerald-500/20 text-emerald-400 border-emerald-500/30'
              : 'bg-neutral-950/70 text-neutral-300 border-white/10 hover:border-[#e9c176]'
          }`}
        >
          <Search className="w-3.5 h-3.5" />
          {zoomMode ? (lang === 'EN' ? 'Interactive View' : 'มุมมองหมุน') : (lang === 'EN' ? 'Fabric Zoom' : 'ซูมเนื้อผ้า')}
        </button>
      </div>

      {/* Main Canvas Zone */}
      <div
        id="3d-interactive-stage"
        onMouseDown={handleMouseDown}
        onMouseMove={handleMouseMove}
        onMouseUp={handleMouseUpOrLeave}
        onMouseLeave={handleMouseUpOrLeave}
        className={`relative flex-1 w-full flex items-center justify-center cursor-grab active:cursor-grabbing select-none transition-all duration-500 ${
          zoomMode ? 'scale-[1.12]' : ''
        }`}
      >
        {/* Fabric Texture Layer (Zoom mode overlay) */}
        {zoomMode && (
          <div
            id="fabric-zoom-overlay"
            className="absolute inset-0 z-30 pointer-events-none rounded-xl border border-white/10 overflow-hidden flex items-center justify-center"
          >
            {/* Simulated weave grid */}
            <div className="absolute inset-0 bg-[radial-gradient(#ffffff08_1px,transparent_1px)] bg-[size:3px_3px] mix-blend-overlay" />
            <div className="absolute bottom-4 left-4 bg-black/80 backdrop-blur-md px-3 py-1.5 rounded border border-white/10 text-[10px] font-mono text-[#e9c176]">
              🔍 RETRO WEAVE ANALYSIS: 100% ORIGINAL COMBED POLYESTER
            </div>
          </div>
        )}

        {/* Floating Rotating Shirt */}
        <div
          id="3d-shirt-wrapper"
          style={{
            transform: `perspective(1000px) rotateY(${rotationY}deg) rotateX(${rotationX}deg)`,
            transition: isDragging ? 'none' : 'transform 0.5s ease-out',
          }}
          className="relative w-full h-full max-w-[320px] flex items-center justify-center pointer-events-none"
        >
          {/* Main Shirt Image with drop shadow */}
          <img
            src={shirt.image}
            alt={shirt.name}
            className="h-full max-h-[350px] object-contain drop-shadow-[0_25px_40px_rgba(0,0,0,0.8)] filter transition-transform duration-500"
          />

          {/* Interactive Hotspots Overlay (only in standard view mode) */}
          {!zoomMode &&
            defaultHotspots.map((spot, index) => (
              <button
                key={index}
                id={`hotspot-${index}`}
                onClick={(e) => {
                  e.stopPropagation();
                  setActiveHotspot(activeHotspot === index ? null : index);
                }}
                style={{ left: `${spot.x}%`, top: `${spot.y}%` }}
                className="absolute z-40 pointer-events-auto group/spot cursor-pointer"
              >
                {/* Outer pulsing ring */}
                <span className="absolute -inset-2.5 rounded-full bg-[#e9c176]/30 animate-ping" />
                {/* Core ring */}
                <span className="relative flex h-5 w-5 items-center justify-center rounded-full border border-[#e9c176] bg-neutral-950 text-[10px] font-bold text-[#e9c176] shadow-[0_0_15px_rgba(233,193,118,0.5)] group-hover/spot:bg-[#e9c176] group-hover/spot:text-neutral-950 transition-all">
                  {index + 1}
                </span>

                {/* Localized Hotspot tooltip */}
                {(activeHotspot === index || activeHotspot === null) && (
                  <div
                    className={`absolute left-1/2 -translate-x-1/2 bottom-7 w-48 p-3 rounded-lg bg-neutral-950/90 backdrop-blur-md border border-[#e9c176]/40 text-left transition-all duration-300 pointer-events-none ${
                      activeHotspot === index ? 'opacity-100 scale-100 translate-y-0' : 'opacity-0 scale-95 translate-y-2 group-hover/spot:opacity-100 group-hover/spot:scale-100 group-hover/spot:translate-y-0'
                    }`}
                  >
                    <p className="font-sans text-xs font-bold text-white flex items-center gap-1.5">
                      <Zap className="w-3 h-3 text-[#e9c176]" />
                      {lang === 'EN' ? spot.titleEN : spot.titleTH}
                    </p>
                    <p className="font-sans text-[10px] text-neutral-400 mt-1 leading-normal">
                      {lang === 'EN' ? spot.descEN : spot.descTH}
                    </p>
                  </div>
                )}
              </button>
            ))}
        </div>
      </div>

      {/* Footer controls inside viewer */}
      <div className="w-full flex flex-col items-center gap-3 z-10">
        {/* Interaction instruction text */}
        <p className="font-mono text-[10px] uppercase text-neutral-500 tracking-wider flex items-center gap-1">
          <Rotate3d className="w-3.5 h-3.5 text-neutral-500 animate-spin" />
          {lang === 'EN' ? 'Drag shirt to rotate in 3D studio' : 'ลากเมาส์ที่เสื้อเพื่อหมุนในสตูดิโอ 3 มิติ'}
        </p>

        {/* Interactive Buttons footer */}
        <div className="flex gap-2.5 w-full justify-between items-center bg-neutral-950/65 backdrop-blur-md border border-white/5 p-2 rounded-xl">
          <div className="flex gap-2">
            <button
              id="btn-rotate-left"
              onClick={() => setRotationY((prev) => prev - 45)}
              className="px-2.5 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-300 hover:text-white hover:border-neutral-600 cursor-pointer"
            >
              Rotate L
            </button>
            <button
              id="btn-rotate-right"
              onClick={() => setRotationY((prev) => prev + 45)}
              className="px-2.5 py-1.5 bg-neutral-900 border border-neutral-800 rounded-lg text-xs text-neutral-300 hover:text-white hover:border-neutral-600 cursor-pointer"
            >
              Rotate R
            </button>
          </div>

          <button
            id="btn-3d-reset"
            onClick={resetView}
            className="font-mono text-[10px] text-neutral-400 hover:text-[#e9c176] transition-colors cursor-pointer pr-1"
          >
            [ RESET VIEW ]
          </button>
        </div>
      </div>
    </div>
  );
}
