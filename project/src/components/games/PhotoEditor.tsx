// Photo editor — user uploads a photo or uses webcam, then applies full-body space suit
// overlays (astronaut helmet, space suit, visor reflections) like Snapchat filters.
// Also includes small stickers as extras.
import { useState, useRef, useCallback, useEffect } from 'react';
import type { LangCode } from '../../data/planets';
import { Upload, Camera, Download, Trash2, X, Sparkles } from 'lucide-react';

type Props = { lang: LangCode };

type FilterType = 'helmet' | 'astronaut' | 'alien' | 'rocket' | 'none';

type Sticker = { id: number; emoji: string; x: number; y: number; size: number; rotation: number };

const FILTERS: Array<{ key: FilterType; emoji: string }> = [
  { key: 'helmet', emoji: '🧑' },
  { key: 'astronaut', emoji: '🧑‍🚀' },
  { key: 'alien', emoji: '👽' },
  { key: 'rocket', emoji: '🚀' },
  { key: 'none', emoji: '🚫' },
];

const STICKERS = ['⭐', '🌟', '✨', '🪐', '🛰️', '🌠', '☄️', '🛸', '🌙', '☀️', '🔥', '💫'];

const STR: Record<LangCode, Record<string, string>> = {
  en: { title: 'Space Photo Studio', desc: 'Upload or take a photo, then apply a space suit filter!', upload: 'Upload', camera: 'Camera', capture: 'Capture', download: 'Download', clear: 'Clear', filters: 'Suit Filters', stickers: 'Stickers', empty: 'Upload or take a photo to start', camError: 'Camera access failed. Please allow permission or upload a photo.', closeCam: 'Close', remove: 'Remove', filterOn: 'Filter active', clickFilter: 'Select a filter', rotate: 'Rotate', scale: 'Size' },
  de: { title: 'Weltraum-Photostudio', desc: 'Foto hochladen oder aufnehmen, dann Raumananzug-Filter anwenden!', upload: 'Hochladen', camera: 'Kamera', capture: 'Aufnehmen', download: 'Download', clear: 'Löschen', filters: 'Anzug-Filter', stickers: 'Sticker', empty: 'Foto hochladen oder aufnehmen zum Starten', camError: 'Kamerazugriff fehlgeschlagen. Bitte erlauben oder Foto hochladen.', closeCam: 'Schließen', remove: 'Entfernen', filterOn: 'Filter aktiv', clickFilter: 'Filter wählen', rotate: 'Drehen', scale: 'Größe' },
  fr: { title: 'Studio Photo Spatial', desc: 'Importez ou prenez une photo, puis appliquez un filtre spatial !', upload: 'Importer', camera: 'Caméra', capture: 'Capturer', download: 'Télécharger', clear: 'Effacer', filters: 'Filtres', stickers: 'Stickers', empty: 'Importez ou prenez une photo pour commencer', camError: "Accès caméra refusé. Autorisez ou importez une photo.", closeCam: 'Fermer', remove: 'Retirer', filterOn: 'Filtre actif', clickFilter: 'Choisir un filtre', rotate: 'Pivoter', scale: 'Taille' },
  ja: { title: 'スペース写真スタジオ', desc: '写真をアップロードまたは撮影して、宇宙服フィルターを適用！', upload: 'アップロード', camera: 'カメラ', capture: '撮影', download: 'ダウンロード', clear: 'クリア', filters: 'フィルター', stickers: 'ステッカー', empty: '開始するには写真をアップロードまたは撮影', camError: 'カメラにアクセスできません。許可するか写真をアップロード。', closeCam: '閉じる', remove: '削除', filterOn: 'フィルター適用中', clickFilter: 'フィルターを選択', rotate: '回転', scale: 'サイズ' },
  zh: { title: '太空照片工作室', desc: '上传或拍照，然后应用太空服滤镜！', upload: '上传', camera: '相机', capture: '拍摄', download: '下载', clear: '清除', filters: '滤镜', stickers: '贴纸', empty: '上传或拍照即可开始', camError: '无法访问摄像头。请授权或上传照片。', closeCam: '关闭', remove: '移除', filterOn: '滤镜已激活', clickFilter: '选择滤镜', rotate: '旋转', scale: '大小' },
  pt: { title: 'Estúdio de Fotos Espaciais', desc: 'Envie ou tire uma foto, depois aplique um filtro espacial!', upload: 'Enviar', camera: 'Câmera', capture: 'Capturar', download: 'Baixar', clear: 'Limpar', filters: 'Filtros', stickers: 'Stickers', empty: 'Envie ou tire uma foto para começar', camError: 'Acesso à câmera falhou. Autorize ou envie uma foto.', closeCam: 'Fechar', remove: 'Remover', filterOn: 'Filtro ativo', clickFilter: 'Escolher filtro', rotate: 'Girar', scale: 'Tamanho' },
  hi: { title: 'स्पेस फोटो स्टूडियो', desc: 'फ़ोटो अपलोड या लें, फिर स्पेस सूट फ़िल्टर लागू करें!', upload: 'अपलोड', camera: 'कैमरा', capture: 'कैप्चर', download: 'डाउनलोड', clear: 'साफ़', filters: 'फ़िल्टर', stickers: 'स्टिकर', empty: 'शुरू करने के लिए फ़ोटो अपलोड या लें', camError: 'कैमरा एक्सेस विफल। अनुमति दें या फ़ोटो अपलोड करें।', closeCam: 'बंद', remove: 'हटाएं', filterOn: 'फ़िल्टर सक्रिय', clickFilter: 'फ़िल्टर चुनें', rotate: 'घुमाएं', scale: 'आकार' },
};

// SVG filter overlay for the helmet — a transparent dome with reflective visor
function HelmetOverlay() {
  return (
    <svg viewBox="0 0 200 260" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full pointer-events-none">
      <defs>
        <radialGradient id="visorGrad" cx="50%" cy="35%" r="65%">
          <stop offset="0%" stopColor="rgba(180,210,255,0.9)" />
          <stop offset="40%" stopColor="rgba(80,130,210,0.85)" />
          <stop offset="100%" stopColor="rgba(20,40,90,0.9)" />
        </radialGradient>
        <linearGradient id="helmetRim" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#e2e8f0" />
          <stop offset="50%" stopColor="#cbd5e1" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
        <radialGradient id="visorGlow" cx="35%" cy="25%" r="30%">
          <stop offset="0%" stopColor="rgba(255,255,255,0.6)" />
          <stop offset="100%" stopColor="rgba(255,255,255,0)" />
        </radialGradient>
      </defs>
      {/* Suit collar */}
      <path d="M 40 220 Q 100 180 160 220 L 160 260 L 40 260 Z" fill="rgba(230,235,245,0.92)" stroke="rgba(100,110,130,0.5)" strokeWidth="1.5" />
      <path d="M 50 220 Q 100 195 150 220" fill="none" stroke="rgba(100,110,130,0.4)" strokeWidth="1" />
      {/* Suit chest panel */}
      <rect x="85" y="225" width="30" height="20" rx="4" fill="rgba(60,80,120,0.8)" />
      <circle cx="100" cy="232" r="3" fill="#22c55e" />
      <circle cx="92" cy="235" r="2" fill="#ef4444" />
      <circle cx="108" cy="235" r="2" fill="#fbbf24" />
      {/* Helmet glass dome */}
      <ellipse cx="100" cy="110" rx="72" ry="82" fill="url(#visorGrad)" stroke="url(#helmetRim)" strokeWidth="4" />
      {/* Visor reflection highlight */}
      <ellipse cx="80" cy="85" rx="30" ry="40" fill="url(#visorGlow)" />
      {/* Helmet rim top */}
      <path d="M 30 100 Q 100 20 170 100" fill="none" stroke="url(#helmetRim)" strokeWidth="4" />
      {/* Side fixtures */}
      <circle cx="32" cy="115" r="6" fill="url(#helmetRim)" />
      <circle cx="168" cy="115" r="6" fill="url(#helmetRim)" />
    </svg>
  );
}

function AstronautOverlay() {
  return (
    <svg viewBox="0 0 200 280" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full pointer-events-none">
      <defs>
        <linearGradient id="suitGrad" x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="100%" stopColor="#cbd5e1" />
        </linearGradient>
        <radialGradient id="astroVisor" cx="50%" cy="35%" r="60%">
          <stop offset="0%" stopColor="rgba(180,210,255,0.9)" />
          <stop offset="100%" stopColor="rgba(20,40,90,0.95)" />
        </radialGradient>
      </defs>
      {/* Body suit */}
      <path d="M 55 200 Q 50 220 55 270 L 145 270 Q 150 220 145 200 Q 130 180 100 180 Q 70 180 55 200 Z" fill="url(#suitGrad)" stroke="rgba(100,110,130,0.4)" strokeWidth="1.5" />
      {/* Chest control panel */}
      <rect x="78" y="210" width="44" height="28" rx="4" fill="rgba(40,60,100,0.85)" />
      <circle cx="88" cy="222" r="3" fill="#22c55e" />
      <circle cx="100" cy="222" r="3" fill="#ef4444" />
      <circle cx="112" cy="222" r="3" fill="#fbbf24" />
      <rect x="82" y="230" width="36" height="3" rx="1.5" fill="rgba(100,180,255,0.6)" />
      {/* Arms */}
      <path d="M 55 205 Q 30 230 35 265 L 50 265 Q 48 235 60 215 Z" fill="url(#suitGrad)" stroke="rgba(100,110,130,0.3)" strokeWidth="1" />
      <path d="M 145 205 Q 170 230 165 265 L 150 265 Q 152 235 140 215 Z" fill="url(#suitGrad)" stroke="rgba(100,110,130,0.3)" strokeWidth="1" />
      {/* Helmet */}
      <ellipse cx="100" cy="115" rx="60" ry="68" fill="url(#astroVisor)" stroke="rgba(226,232,240,0.9)" strokeWidth="4" />
      <ellipse cx="82" cy="90" rx="22" ry="30" fill="rgba(255,255,255,0.25)" />
      <path d="M 42 105 Q 100 40 158 105" fill="none" stroke="rgba(226,232,240,0.9)" strokeWidth="4" />
      {/* NASA-style badge */}
      <rect x="88" y="250" width="24" height="6" rx="2" fill="rgba(59,130,246,0.7)" />
    </svg>
  );
}

function AlienOverlay() {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full pointer-events-none">
      <defs>
        <radialGradient id="alienHead" cx="50%" cy="40%" r="60%">
          <stop offset="0%" stopColor="rgba(134,239,172,0.7)" />
          <stop offset="100%" stopColor="rgba(34,197,94,0.6)" />
        </radialGradient>
      </defs>
      {/* Alien head */}
      <ellipse cx="100" cy="75" rx="45" ry="55" fill="url(#alienHead)" stroke="rgba(134,239,172,0.5)" strokeWidth="2" />
      {/* Big black eyes */}
      <ellipse cx="75" cy="80" rx="14" ry="18" fill="rgba(10,20,15,0.85)" transform="rotate(-15 75 80)" />
      <ellipse cx="125" cy="80" rx="14" ry="18" fill="rgba(10,20,15,0.85)" transform="rotate(15 125 80)" />
      <ellipse cx="72" cy="74" rx="5" ry="6" fill="rgba(255,255,255,0.6)" />
      <ellipse cx="122" cy="74" rx="5" ry="6" fill="rgba(255,255,255,0.6)" />
      {/* Small slit mouth */}
      <path d="M 88 110 Q 100 116 112 110" fill="none" stroke="rgba(10,20,15,0.7)" strokeWidth="2" />
    </svg>
  );
}

function RocketOverlay() {
  return (
    <svg viewBox="0 0 200 200" preserveAspectRatio="xMidYMid meet" className="absolute inset-0 w-full h-full pointer-events-none">
      <defs>
        <linearGradient id="rocketBody" x1="0" y1="0" x2="1" y2="0">
          <stop offset="0%" stopColor="#f1f5f9" />
          <stop offset="50%" stopColor="#e2e8f0" />
          <stop offset="100%" stopColor="#94a3b8" />
        </linearGradient>
      </defs>
      <path d="M 100 20 Q 80 50 78 110 L 78 140 L 122 140 L 122 110 Q 120 50 100 20 Z" fill="url(#rocketBody)" stroke="rgba(100,110,130,0.5)" strokeWidth="1.5" />
      <circle cx="100" cy="75" r="12" fill="rgba(30,58,138,0.8)" />
      <circle cx="100" cy="75" r="8" fill="rgba(96,165,250,0.7)" />
      <path d="M 78 120 L 60 155 L 78 140 Z" fill="rgba(239,68,68,0.7)" />
      <path d="M 122 120 L 140 155 L 122 140 Z" fill="rgba(239,68,68,0.7)" />
      <path d="M 85 140 Q 100 170 115 140" fill="rgba(251,146,60,0.8)" />
      <path d="M 90 155 Q 100 180 110 155" fill="rgba(239,68,68,0.6)" />
    </svg>
  );
}

function RenderFilter({ filter }: { filter: FilterType }) {
  switch (filter) {
    case 'helmet': return <HelmetOverlay />;
    case 'astronaut': return <AstronautOverlay />;
    case 'alien': return <AlienOverlay />;
    case 'rocket': return <RocketOverlay />;
    default: return null;
  }
}

const FILTER_STYLE: Record<FilterType, { top: string; left: string; width: string; height: string }> = {
  helmet: { top: '0%', left: '25%', width: '50%', height: '65%' },
  astronaut: { top: '0%', left: '20%', width: '60%', height: '85%' },
  alien: { top: '0%', left: '30%', width: '40%', height: '40%' },
  rocket: { top: '5%', left: '35%', width: '30%', height: '45%' },
  none: { top: '0', left: '0', width: '0', height: '0' },
};

export default function PhotoEditor({ lang }: Props) {
  const s = STR[lang];
  const [photo, setPhoto] = useState<string | null>(null);
  const [filter, setFilter] = useState<FilterType>('none');
  const [filterPos, setFilterPos] = useState(FILTER_STYLE.helmet);
  const [filterScale, setFilterScale] = useState(1);
  const [stickers, setStickers] = useState<Sticker[]>([]);
  const [selected, setSelected] = useState<number | null>(null);
  const [camActive, setCamActive] = useState(false);
  const [camError, setCamError] = useState(false);
  const [nextId, setNextId] = useState(1);
  const fileRef = useRef<HTMLInputElement | null>(null);
  const videoRef = useRef<HTMLVideoElement | null>(null);
  const streamRef = useRef<MediaStream | null>(null);
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const stageRef = useRef<HTMLDivElement | null>(null);

  useEffect(() => {
    setFilterPos(FILTER_STYLE[filter]);
  }, [filter]);

  const setPhotoAndReset = (dataUrl: string) => {
    setPhoto(dataUrl);
    setFilter('none');
    setFilterScale(1);
    setStickers([]);
    setSelected(null);
  };

  const onUpload = (file?: File) => {
    if (!file) return;
    const reader = new FileReader();
    reader.onload = () => { if (typeof reader.result === 'string') setPhotoAndReset(reader.result); };
    reader.readAsDataURL(file);
  };

  const startCam = async () => {
    setCamError(false);
    try {
      const stream = await navigator.mediaDevices.getUserMedia({ video: { facingMode: 'user' } });
      streamRef.current = stream;
      setCamActive(true);
      setTimeout(() => { if (videoRef.current) { videoRef.current.srcObject = stream; videoRef.current.play().catch(() => undefined); } }, 100);
    } catch { setCamError(true); }
  };

  const stopCam = useCallback(() => {
    if (streamRef.current) { streamRef.current.getTracks().forEach((t) => t.stop()); streamRef.current = null; }
    setCamActive(false);
  }, []);

  const capture = () => {
    const video = videoRef.current; const canvas = canvasRef.current;
    if (!video || !canvas) return;
    canvas.width = video.videoWidth || 640; canvas.height = video.videoHeight || 480;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    ctx.drawImage(video, 0, 0, canvas.width, canvas.height);
    setPhotoAndReset(canvas.toDataURL('image/png'));
    stopCam();
  };

  const applyFilterToCanvas = (ctx: CanvasRenderingContext2D, w: number, h: number) => {
    const pos = filterPos;
    const fx = (parseFloat(pos.left) / 100) * w;
    const fy = (parseFloat(pos.top) / 100) * h;
    const fw = (parseFloat(pos.width) / 100) * w * filterScale;
    const fh = (parseFloat(pos.height) / 100) * h * filterScale;

    if (filter === 'helmet') {
      // Draw helmet visor
      ctx.save();
      ctx.fillStyle = 'rgba(80,130,210,0.7)';
      ctx.beginPath();
      ctx.ellipse(fx + fw / 2, fy + fh / 2, fw / 2, fh / 2, 0, 0, Math.PI * 2);
      ctx.fill();
      // Rim
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = Math.max(2, fw / 50);
      ctx.stroke();
      // Highlight
      ctx.fillStyle = 'rgba(255,255,255,0.2)';
      ctx.beginPath();
      ctx.ellipse(fx + fw * 0.3, fy + fh * 0.3, fw * 0.15, fh * 0.2, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.restore();
    } else if (filter === 'astronaut') {
      ctx.save();
      // Body suit
      ctx.fillStyle = 'rgba(241,245,249,0.8)';
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.2, fy + fh * 0.6);
      ctx.quadraticCurveTo(fx + fw * 0.1, fy + fh * 0.8, fx + fw * 0.15, fy + fh);
      ctx.lineTo(fx + fw * 0.85, fy + fh);
      ctx.quadraticCurveTo(fx + fw * 0.9, fy + fh * 0.8, fx + fw * 0.8, fy + fh * 0.6);
      ctx.quadraticCurveTo(fx + fw * 0.5, fy + fh * 0.5, fx + fw * 0.2, fy + fh * 0.6);
      ctx.fill();
      ctx.strokeStyle = 'rgba(100,110,130,0.4)';
      ctx.lineWidth = 2;
      ctx.stroke();
      // Helmet
      ctx.fillStyle = 'rgba(80,130,210,0.75)';
      ctx.beginPath();
      ctx.ellipse(fx + fw / 2, fy + fh * 0.3, fw * 0.35, fh * 0.3, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.strokeStyle = '#e2e8f0';
      ctx.lineWidth = 3;
      ctx.stroke();
      // Chest panel
      ctx.fillStyle = 'rgba(40,60,100,0.8)';
      ctx.fillRect(fx + fw * 0.35, fy + fh * 0.75, fw * 0.3, fh * 0.12);
      ctx.fillStyle = '#22c55e'; ctx.beginPath(); ctx.arc(fx + fw * 0.42, fy + fh * 0.79, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#ef4444'; ctx.beginPath(); ctx.arc(fx + fw * 0.5, fy + fh * 0.79, 3, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = '#fbbf24'; ctx.beginPath(); ctx.arc(fx + fw * 0.58, fy + fh * 0.79, 3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (filter === 'alien') {
      ctx.save();
      ctx.fillStyle = 'rgba(134,239,172,0.6)';
      ctx.beginPath();
      ctx.ellipse(fx + fw / 2, fy + fh * 0.4, fw * 0.45, fh * 0.5, 0, 0, Math.PI * 2);
      ctx.fill();
      ctx.fillStyle = 'rgba(10,20,15,0.85)';
      ctx.beginPath(); ctx.ellipse(fx + fw * 0.35, fy + fh * 0.4, fw * 0.12, fh * 0.15, -0.3, 0, Math.PI * 2); ctx.fill();
      ctx.beginPath(); ctx.ellipse(fx + fw * 0.65, fy + fh * 0.4, fw * 0.12, fh * 0.15, 0.3, 0, Math.PI * 2); ctx.fill();
      ctx.restore();
    } else if (filter === 'rocket') {
      ctx.save();
      ctx.fillStyle = 'rgba(241,245,249,0.8)';
      ctx.beginPath();
      ctx.moveTo(fx + fw / 2, fy);
      ctx.quadraticCurveTo(fx + fw * 0.3, fy + fh * 0.4, fx + fw * 0.3, fy + fh * 0.7);
      ctx.lineTo(fx + fw * 0.3, fy + fh * 0.85);
      ctx.lineTo(fx + fw * 0.7, fy + fh * 0.85);
      ctx.lineTo(fx + fw * 0.7, fy + fh * 0.7);
      ctx.quadraticCurveTo(fx + fw * 0.7, fy + fh * 0.4, fx + fw / 2, fy);
      ctx.fill();
      ctx.fillStyle = 'rgba(30,58,138,0.8)';
      ctx.beginPath(); ctx.arc(fx + fw / 2, fy + fh * 0.35, fw * 0.08, 0, Math.PI * 2); ctx.fill();
      ctx.fillStyle = 'rgba(239,68,68,0.7)';
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.3, fy + fh * 0.85);
      ctx.lineTo(fx + fw * 0.1, fy + fh);
      ctx.lineTo(fx + fw * 0.3, fy + fh * 0.85);
      ctx.fill();
      ctx.beginPath();
      ctx.moveTo(fx + fw * 0.7, fy + fh * 0.85);
      ctx.lineTo(fx + fw * 0.9, fy + fh);
      ctx.lineTo(fx + fw * 0.7, fy + fh * 0.85);
      ctx.fill();
      ctx.restore();
    }
  };

  const downloadPhoto = async () => {
    if (!photo) return;
    const img = new Image();
    img.src = photo;
    await img.decode().catch(() => undefined);
    const canvas = canvasRef.current; if (!canvas) return;
    canvas.width = img.width || 800; canvas.height = img.height || 600;
    const ctx = canvas.getContext('2d'); if (!ctx) return;
    ctx.drawImage(img, 0, 0, canvas.width, canvas.height);
    applyFilterToCanvas(ctx, canvas.width, canvas.height);
    for (const st of stickers) {
      ctx.save();
      ctx.translate((st.x / 100) * canvas.width, (st.y / 100) * canvas.height);
      ctx.rotate((st.rotation * Math.PI) / 180);
      ctx.font = `${Math.round(st.size * (canvas.width / 600))}px sans-serif`;
      ctx.textAlign = 'center'; ctx.textBaseline = 'middle';
      ctx.fillText(st.emoji, 0, 0);
      ctx.restore();
    }
    const link = document.createElement('a');
    link.download = 'zenith-space-photo.png';
    link.href = canvas.toDataURL('image/png');
    link.click();
  };

  const addSticker = (emoji: string) => {
    setStickers((prev) => [...prev, { id: nextId, emoji, x: 50, y: 50, size: 48, rotation: 0 }]);
    setNextId((n) => n + 1);
  };

  const moveSticker = (id: number, x: number, y: number) => {
    setStickers((prev) => prev.map((st) => (st.id === id ? { ...st, x: Math.max(0, Math.min(100, x)), y: Math.max(0, Math.min(100, y)) } : st)));
  };

  const updateSticker = (id: number, patch: Partial<Sticker>) => {
    setStickers((prev) => prev.map((st) => (st.id === id ? { ...st, ...patch } : st)));
  };

  const removeSticker = (id: number) => {
    setStickers((prev) => prev.filter((st) => st.id !== id));
    if (selected === id) setSelected(null);
  };

  const handleDrag = (e: React.PointerEvent, id: number) => {
    e.preventDefault(); e.stopPropagation();
    setSelected(id);
    const stage = stageRef.current; if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const startX = e.clientX; const startY = e.clientY;
    const sticker = stickers.find((st) => st.id === id); if (!sticker) return;
    const origX = sticker.x; const origY = sticker.y;
    const onMove = (me: PointerEvent) => {
      const dx = ((me.clientX - startX) / rect.width) * 100;
      const dy = ((me.clientY - startY) / rect.height) * 100;
      moveSticker(id, origX + dx, origY + dy);
    };
    const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  // Drag filter overlay
  const handleFilterDrag = (e: React.PointerEvent) => {
    if (filter === 'none') return;
    e.preventDefault(); e.stopPropagation();
    const stage = stageRef.current; if (!stage) return;
    const rect = stage.getBoundingClientRect();
    const startX = e.clientX; const startY = e.clientY;
    const origPos = { ...filterPos };
    const onMove = (me: PointerEvent) => {
      const dx = ((me.clientX - startX) / rect.width) * 100;
      const dy = ((me.clientY - startY) / rect.height) * 100;
      setFilterPos((prev) => ({
        ...prev,
        top: `${Math.max(-10, Math.min(90, parseFloat(origPos.top) + dy))}%`,
        left: `${Math.max(-10, Math.min(90, parseFloat(origPos.left) + dx))}%`,
      }));
    };
    const onUp = () => { window.removeEventListener('pointermove', onMove); window.removeEventListener('pointerup', onUp); };
    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
  };

  return (
    <div>
      <canvas ref={canvasRef} className="hidden" />
      <p className="text-sm text-space-400 mb-4">{s.desc}</p>

      {camError && <div className="mb-3 text-xs text-error-400 bg-error-600/10 rounded-lg p-2">{s.camError}</div>}

      <div className="flex flex-wrap gap-2 mb-4">
        <button onClick={() => fileRef.current?.click()} className="btn-ghost text-sm flex items-center gap-1.5"><Upload size={14} /> {s.upload}</button>
        {!camActive ? (
          <button onClick={startCam} className="btn-ghost text-sm flex items-center gap-1.5"><Camera size={14} /> {s.camera}</button>
        ) : (
          <>
            <button onClick={capture} className="btn-primary text-sm flex items-center gap-1.5"><Camera size={14} /> {s.capture}</button>
            <button onClick={stopCam} className="btn-ghost text-sm flex items-center gap-1.5"><X size={14} /> {s.closeCam}</button>
          </>
        )}
        {photo && (
          <>
            <button onClick={downloadPhoto} className="btn-primary text-sm flex items-center gap-1.5"><Download size={14} /> {s.download}</button>
            <button onClick={() => setPhotoAndReset('')} className="btn-ghost text-sm flex items-center gap-1.5"><Trash2 size={14} /> {s.clear}</button>
          </>
        )}
        <input ref={fileRef} type="file" accept="image/*" className="hidden" onChange={(e) => onUpload(e.target.files?.[0])} />
      </div>

      {camActive && (
        <div className="relative rounded-xl overflow-hidden border border-white/10 mb-4 bg-black">
          <video ref={videoRef} className="w-full h-auto max-h-[300px] object-cover" playsInline muted />
        </div>
      )}

      <div className="flex flex-col md:flex-row gap-4">
        <div className="flex-1">
          {/* Stage with filter overlay */}
          <div
            ref={stageRef}
            className="relative w-full aspect-[4/3] rounded-xl overflow-hidden border border-white/10 bg-space-900 flex items-center justify-center"
            onClick={() => setSelected(null)}
          >
            {photo ? (
              <>
                <img src={photo} alt="Editing" className="absolute inset-0 w-full h-full object-cover" draggable={false} />
                {/* Full-body filter overlay */}
                {filter !== 'none' && (
                  <div
                    onPointerDown={handleFilterDrag}
                    className="absolute cursor-move select-none"
                    style={{
                      top: filterPos.top, left: filterPos.left,
                      width: filterPos.width, height: filterPos.height,
                      transform: `scale(${filterScale})`,
                      transformOrigin: 'center',
                      touchAction: 'none',
                    }}
                  >
                    <RenderFilter filter={filter} />
                  </div>
                )}
                {/* Stickers */}
                {stickers.map((st) => (
                  <div
                    key={st.id}
                    onPointerDown={(e) => handleDrag(e, st.id)}
                    onClick={(e) => { e.stopPropagation(); setSelected(st.id); }}
                    className={`absolute cursor-move select-none ${selected === st.id ? 'ring-2 ring-primary-400 rounded-lg' : ''}`}
                    style={{ left: `${st.x}%`, top: `${st.y}%`, transform: `translate(-50%, -50%) rotate(${st.rotation}deg)`, fontSize: `${st.size}px`, lineHeight: 1, touchAction: 'none' }}
                  >
                    {st.emoji}
                  </div>
                ))}
              </>
            ) : (
              <div className="text-space-500 text-sm text-center px-6">{s.empty}</div>
            )}
          </div>

          {/* Filter position & scale controls */}
          {photo && filter !== 'none' && (
            <div className="mt-3 flex flex-wrap items-center gap-3 bg-space-800/50 rounded-xl p-3">
              <span className="text-xs text-space-400 flex items-center gap-1.5"><Sparkles size={12} /> {s.scale}:
                <input type="range" min={0.5} max={2} step={0.05} value={filterScale} onChange={(e) => setFilterScale(Number(e.target.value))} className="w-24 accent-primary-500" />
                <span className="text-space-500 w-10">{filterScale.toFixed(1)}x</span>
              </span>
            </div>
          )}

          {/* Sticker controls */}
          {selected !== null && (
            <div className="mt-3 flex flex-wrap items-center gap-3 bg-space-800/50 rounded-xl p-3">
              {(() => {
                const st = stickers.find((s2) => s2.id === selected); if (!st) return null;
                return (
                  <>
                    <span className="text-sm text-space-300 flex items-center gap-1.5">{s.rotate}:
                      <input type="range" min={0} max={360} value={st.rotation} onChange={(e) => updateSticker(st.id, { rotation: Number(e.target.value) })} className="w-24 accent-primary-500" />
                      <span className="text-xs text-space-500 w-10">{st.rotation}°</span>
                    </span>
                    <span className="text-sm text-space-300 flex items-center gap-1.5">{s.scale}:
                      <input type="range" min={24} max={120} value={st.size} onChange={(e) => updateSticker(st.id, { size: Number(e.target.value) })} className="w-24 accent-primary-500" />
                      <span className="text-xs text-space-500 w-10">{st.size}px</span>
                    </span>
                    <button onClick={() => removeSticker(st.id)} className="btn-ghost !p-2 text-error-400" title={s.remove}><Trash2 size={14} /></button>
                  </>
                );
              })()}
            </div>
          )}
        </div>

        {/* Sidebar: filter picker + stickers */}
        <div className="w-full md:w-52 shrink-0 space-y-4">
          {/* Suit filters */}
          <div>
            <div className="text-xs text-space-400 mb-2 flex items-center gap-1.5"><Sparkles size={12} /> {s.filters}</div>
            <div className="grid grid-cols-5 md:grid-cols-3 gap-2">
              {FILTERS.map((f) => (
                <button
                  key={f.key}
                  onClick={() => setFilter(f.key)}
                  disabled={!photo}
                  className={`aspect-square rounded-lg border flex items-center justify-center text-2xl transition-all disabled:opacity-30 disabled:cursor-not-allowed ${
                    filter === f.key ? 'border-accent-400 bg-accent-600/20' : 'border-white/10 bg-space-800/60 hover:border-accent-400/40'
                  }`}
                >
                  {f.emoji}
                </button>
              ))}
            </div>
          </div>

          {/* Stickers */}
          <div>
            <div className="text-xs text-space-400 mb-2">{s.stickers}</div>
            <div className="grid grid-cols-4 md:grid-cols-3 gap-2">
              {STICKERS.map((emoji, i) => (
                <button
                  key={i}
                  onClick={() => addSticker(emoji)}
                  disabled={!photo}
                  className="aspect-square rounded-lg bg-space-800/60 border border-white/10 hover:border-accent-400/40 text-xl flex items-center justify-center transition-all disabled:opacity-30 disabled:cursor-not-allowed"
                >
                  {emoji}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>
    </div>
  );
}
