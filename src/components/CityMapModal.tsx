import React, { useState } from 'react';
import {
  ArrowLeft,
  Check,
  HeartPulse,
  Home,
  Scissors,
  ShoppingBasket,
  Sparkles,
  Stethoscope,
  Thermometer,
  Trash2,
} from 'lucide-react';
import {
  FOOD_CATALOG,
  HAIR_COLORS,
  HAIR_STYLE_LABELS,
} from '../game/catalogs';
import { sound } from '../game/sound';
import type { CharacterState, CityLocation } from '../game/types';
import { CharacterSvg } from './CharacterSvg';
import { FoodSvg } from './FoodSvg';

interface CityMapModalProps {
  character: CharacterState;
  muted: boolean;
  onClose: () => void;
  onUpdateAppearance: (patch: Partial<CharacterState['appearance']>) => void;
  onBringGroceriesHome: (foodIds: string[]) => void;
}

export const CityMapModal: React.FC<CityMapModalProps> = ({
  character,
  muted,
  onClose,
  onUpdateAppearance,
  onBringGroceriesHome,
}) => {
  const [location, setLocation] = useState<CityLocation>('map');

  // Kuaför state
  const [salonMsg, setSalonMsg] = useState('Yeni bir saç kesimi veya renk seç!');
  const [sparkling, setSparkling] = useState(false);

  // Klinik state
  const [checkedHeart, setCheckedHeart] = useState(false);
  const [checkedTemp, setCheckedTemp] = useState(false);
  const [appliedBandage, setAppliedBandage] = useState(false);
  const [clinicMsg, setClinicMsg] = useState('Muayene aletlerinden birine dokun!');
  const [activeTool, setActiveTool] = useState<'stethoscope' | 'thermometer' | 'bandage' | null>(null);

  // Market state
  const [basket, setBasket] = useState<string[]>([]);
  const [marketNotice, setMarketNotice] = useState('');

  const handleSalonStyle = (hairStyle: number) => {
    sound.sparkle(muted);
    onUpdateAppearance({ hairStyle });
    setSalonMsg(`Harika oldu! "${HAIR_STYLE_LABELS[hairStyle]}" çok yakıştı!`);
    setSparkling(true);
    window.setTimeout(() => setSparkling(false), 700);
  };

  const handleSalonColor = (hairColor: string) => {
    sound.sparkle(muted);
    onUpdateAppearance({ hairColor });
    setSalonMsg('Yeni saç rengin pırıl pırıl görünüyor!');
    setSparkling(true);
    window.setTimeout(() => setSparkling(false), 700);
  };

  const handleClinicTool = (tool: 'stethoscope' | 'thermometer' | 'bandage') => {
    setActiveTool(tool);
    if (tool === 'stethoscope') {
      sound.pop(muted);
      setCheckedHeart(true);
      setClinicMsg('Güm güm! Kalp atışı 88 bpm — Çok sağlıklı!');
    } else if (tool === 'thermometer') {
      sound.tvClick(muted);
      setCheckedTemp(true);
      setClinicMsg('Ateş ölçümü: 36.6°C — Hiç ateşin yok!');
    } else {
      sound.sparkle(muted);
      setAppliedBandage(true);
      setClinicMsg('Sevimli yara bandı yapıştırıldı! Geçmiş olsun!');
    }
  };

  const allChecked = checkedHeart && checkedTemp && appliedBandage;

  const handleAddToBasket = (foodId: string) => {
    sound.pop(muted);
    setBasket((prev) => [...prev, foodId]);
    setMarketNotice('Sepete eklendi! (Ücretsiz)');
    window.setTimeout(() => setMarketNotice(''), 900);
  };

  const handleCheckout = () => {
    if (basket.length === 0) return;
    sound.sparkle(muted);
    onBringGroceriesHome(basket);
    setBasket([]);
    onClose();
  };

  return (
    <div className="fixed inset-0 z-50 flex flex-col bg-[#EAF6FF]">
      {/* Top Bar */}
      <header className="flex h-14 shrink-0 items-center justify-between border-b-2 border-[#4A3528]/12 bg-[#FFFBF4] px-4 shadow-sm">
        <div className="flex items-center gap-2.5">
          {location !== 'map' ? (
            <button
              type="button"
              onClick={() => {
                sound.pop(muted);
                setLocation('map');
              }}
              className="flex cursor-pointer items-center gap-1.5 rounded-xl border border-[#4A3528]/15 bg-[#F3E7D6] px-3 py-1.5 text-sm font-extrabold text-[#4A3528] hover:bg-[#E7D4BC]"
            >
              <ArrowLeft className="h-4 w-4" />
              Harita
            </button>
          ) : (
            <h2 className="font-display text-lg font-bold text-[#4A3528]">
              Şehir Haritası
            </h2>
          )}
          {location === 'salon' && (
            <h2 className="font-display text-lg font-bold text-[#9B4F78]">Kuaför Salonu</h2>
          )}
          {location === 'clinic' && (
            <h2 className="font-display text-lg font-bold text-[#2F7CA3]">Klinik & Doktor</h2>
          )}
          {location === 'market' && (
            <h2 className="font-display text-lg font-bold text-[#3D8B5E]">Bakkal & Süpermarket</h2>
          )}
        </div>

        <button
          type="button"
          onClick={() => {
            sound.pop(muted);
            onClose();
          }}
          className="flex cursor-pointer items-center gap-1.5 rounded-xl bg-[#E07A5F] px-3.5 py-1.5 text-sm font-extrabold text-white shadow-sm hover:bg-[#CE674C]"
        >
          <Home className="h-4 w-4" />
          Eve Dön
        </button>
      </header>

      {/* Main Content */}
      <div className="relative flex min-h-0 flex-1 overflow-hidden">
        {/* ================= CITY MAP ================= */}
        {location === 'map' && (
          <div className="relative flex h-full w-full items-center justify-center overflow-hidden bg-[#BCE6FF]">
            <svg viewBox="0 0 1200 660" className="h-full w-full" preserveAspectRatio="xMidYMid slice">
              {/* Sunny sky & clouds */}
              <rect width="1200" height="660" fill="#A9E0FA" />
              <circle cx="1060" cy="100" r="52" fill="#FFE066" />
              <g fill="#FFFFFF" opacity="0.9">
                <ellipse cx="220" cy="108" rx="68" ry="28" />
                <circle cx="185" cy="96" r="28" />
                <circle cx="242" cy="92" r="32" />
                <ellipse cx="640" cy="84" rx="56" ry="24" />
                <circle cx="620" cy="74" r="24" />
              </g>

              {/* Rolling hills & grass */}
              <path d="M0 320 Q300 220 600 310 T1200 290 L1200 660 L0 660 Z" fill="#8FD694" />
              <path d="M0 390 Q360 330 720 400 T1200 360 L1200 660 L0 660 Z" fill="#78C67D" />

              {/* Winding town road */}
              <path d="M0 540 Q320 470 600 530 T1200 500 L1200 600 Q900 630 600 610 T0 620 Z" fill="#6D7A87" />
              <path d="M0 578 Q320 510 600 568 T1200 542" stroke="#FFF4C2" strokeWidth="6" strokeDasharray="24 20" fill="none" />

              {/* Cute trees */}
              {[100, 390, 740, 1110].map((tx, i) => (
                <g key={tx} transform={`translate(${tx}, ${345 + (i % 2) * 28})`}>
                  <rect x="-8" y="20" width="16" height="44" rx="4" fill="#8C6239" />
                  <circle cx="0" cy="0" r="32" fill="#4BA865" stroke="#367E4A" strokeWidth="3" />
                  <circle cx="-16" cy="12" r="20" fill="#5EBC77" />
                </g>
              ))}

              {/* Building 1: EVİM (Home) */}
              <g
                transform="translate(150, 300)"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  sound.pop(muted);
                  onClose();
                }}
              >
                <ellipse cx="90" cy="172" rx="92" ry="16" fill="#4A3528" opacity="0.16" />
                <rect x="20" y="64" width="140" height="106" rx="14" fill="#FFF3E1" stroke="#4A3528" strokeWidth="4" />
                <polygon points="4,72 90,8 176,72" fill="#E07A5F" stroke="#4A3528" strokeWidth="4" strokeLinejoin="round" />
                <rect x="68" y="106" width="44" height="64" rx="10" fill="#B5744B" stroke="#4A3528" strokeWidth="3" />
                <circle cx="102" cy="138" r="3.5" fill="#FFD166" />
                <rect x="34" y="88" width="28" height="28" rx="6" fill="#90D4F4" stroke="#4A3528" strokeWidth="3" />
                <rect x="118" y="88" width="28" height="28" rx="6" fill="#90D4F4" stroke="#4A3528" strokeWidth="3" />
                <rect x="38" y="178" width="104" height="32" rx="10" fill="#FFFFFF" stroke="#4A3528" strokeWidth="2.5" />
                <text x="90" y="199" textAnchor="middle" fontSize="16" fontWeight="800" fill="#4A3528">Evim</text>
              </g>

              {/* Building 2: KUAFÖR */}
              <g
                transform="translate(415, 270)"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  sound.sparkle(muted);
                  setLocation('salon');
                }}
              >
                <ellipse cx="96" cy="186" rx="96" ry="16" fill="#4A3528" opacity="0.16" />
                <rect x="16" y="46" width="160" height="136" rx="18" fill="#FFE6F0" stroke="#4A3528" strokeWidth="4" />
                <path d="M4 54 Q96 4 188 54 L180 78 Q96 60 12 78 Z" fill="#E86A9C" stroke="#4A3528" strokeWidth="4" strokeLinejoin="round" />
                {/* Big scissor sign */}
                <circle cx="96" cy="36" r="26" fill="#FFFFFF" stroke="#4A3528" strokeWidth="3.5" />
                <text x="96" y="45" textAnchor="middle" fontSize="26">✂️</text>
                <rect x="74" y="114" width="44" height="68" rx="10" fill="#F9B8D0" stroke="#4A3528" strokeWidth="3" />
                <rect x="30" y="96" width="34" height="44" rx="8" fill="#CBEAF7" stroke="#4A3528" strokeWidth="3" />
                <rect x="128" y="96" width="34" height="44" rx="8" fill="#CBEAF7" stroke="#4A3528" strokeWidth="3" />
                <rect x="32" y="192" width="128" height="32" rx="10" fill="#FFFFFF" stroke="#4A3528" strokeWidth="2.5" />
                <text x="96" y="213" textAnchor="middle" fontSize="16" fontWeight="800" fill="#9B3D68">Kuaför</text>
              </g>

              {/* Building 3: DOKTOR / KLİNİK */}
              <g
                transform="translate(680, 265)"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  sound.pop(muted);
                  setLocation('clinic');
                }}
              >
                <ellipse cx="96" cy="190" rx="96" ry="16" fill="#4A3528" opacity="0.16" />
                <rect x="14" y="40" width="164" height="146" rx="16" fill="#FFFFFF" stroke="#4A3528" strokeWidth="4" />
                <rect x="6" y="28" width="180" height="24" rx="8" fill="#52B0DC" stroke="#4A3528" strokeWidth="3.5" />
                {/* Red cross sign */}
                <circle cx="96" cy="30" r="26" fill="#FFFFFF" stroke="#4A3528" strokeWidth="3.5" />
                <rect x="90" y="15" width="12" height="30" rx="3" fill="#E64D5A" />
                <rect x="81" y="24" width="30" height="12" rx="3" fill="#E64D5A" />
                <rect x="74" y="118" width="44" height="68" rx="10" fill="#BFE7F7" stroke="#4A3528" strokeWidth="3" />
                <rect x="28" y="84" width="36" height="36" rx="6" fill="#DDF3FC" stroke="#4A3528" strokeWidth="3" />
                <rect x="128" y="84" width="36" height="36" rx="6" fill="#DDF3FC" stroke="#4A3528" strokeWidth="3" />
                <rect x="22" y="196" width="148" height="32" rx="10" fill="#FFFFFF" stroke="#4A3528" strokeWidth="2.5" />
                <text x="96" y="217" textAnchor="middle" fontSize="16" fontWeight="800" fill="#2A6F91">Klinik / Doktor</text>
              </g>

              {/* Building 4: SÜPERMARKET */}
              <g
                transform="translate(935, 290)"
                style={{ cursor: 'pointer' }}
                onClick={() => {
                  sound.pop(muted);
                  setLocation('market');
                }}
              >
                <ellipse cx="98" cy="176" rx="98" ry="16" fill="#4A3528" opacity="0.16" />
                <rect x="12" y="42" width="172" height="130" rx="14" fill="#FFF8E8" stroke="#4A3528" strokeWidth="4" />
                {/* Striped market awning */}
                <path d="M4 46 L192 46 L184 74 L12 74 Z" fill="#4AB57B" stroke="#4A3528" strokeWidth="3.5" />
                <rect x="34" y="46" width="24" height="28" fill="#FFFFFF" opacity="0.8" />
                <rect x="86" y="46" width="24" height="28" fill="#FFFFFF" opacity="0.8" />
                <rect x="138" y="46" width="24" height="28" fill="#FFFFFF" opacity="0.8" />
                <circle cx="98" cy="24" r="24" fill="#FFE066" stroke="#4A3528" strokeWidth="3.5" />
                <text x="98" y="33" textAnchor="middle" fontSize="24">🛒</text>
                <rect x="74" y="108" width="48" height="64" rx="8" fill="#C9F0D8" stroke="#4A3528" strokeWidth="3" />
                <rect x="26" y="96" width="38" height="44" rx="6" fill="#FFF3C4" stroke="#4A3528" strokeWidth="2.8" />
                <rect x="132" y="96" width="38" height="44" rx="6" fill="#FFD6E0" stroke="#4A3528" strokeWidth="2.8" />
                <rect x="18" y="182" width="160" height="32" rx="10" fill="#FFFFFF" stroke="#4A3528" strokeWidth="2.5" />
                <text x="98" y="203" textAnchor="middle" fontSize="16" fontWeight="800" fill="#2E734E">Süpermarket</text>
              </g>
            </svg>
          </div>
        )}

        {/* ================= KUAFÖR SALONU ================= */}
        {location === 'salon' && (
          <div className="flex h-full w-full flex-col gap-4 overflow-y-auto bg-gradient-to-b from-[#FFEAF3] to-[#FFF6FA] p-4 md:flex-row md:items-center md:justify-center md:p-8">
            {/* Mirror & Live Character Preview */}
            <div className="relative flex flex-col items-center justify-center rounded-3xl border-4 border-[#F2A6C4] bg-white px-10 py-6 shadow-lg md:min-w-[340px]">
              <div className="mb-2 flex items-center gap-1.5 text-sm font-extrabold text-[#9B4F78]">
                <Scissors className="h-4 w-4" />
                Kuaför Aynası · {character.name}
              </div>
              <div
                className={`relative flex items-center justify-center rounded-full border-4 border-[#E8DCE4] bg-[#F5F9FC] p-5 transition ${
                  sparkling ? 'scale-105 ring-4 ring-[#FFD166]/60' : ''
                }`}
              >
                <CharacterSvg character={character} size={175} />
                {sparkling && (
                  <Sparkles className="absolute top-3 right-3 h-8 w-8 animate-bounce text-[#F5A623]" />
                )}
              </div>
              <div className="mt-3 rounded-xl bg-[#FCEBF2] px-4 py-2 text-center text-sm font-bold text-[#8A3B63]">
                {salonMsg}
              </div>
            </div>

            {/* Hair Controls */}
            <div className="flex w-full max-w-xl flex-col gap-4 rounded-3xl border-2 border-[#4A3528]/12 bg-white/95 p-5 shadow-md">
              <div>
                <h3 className="font-display mb-2 text-base font-bold text-[#4A3528]">
                  Saç Kesimi & Modeller
                </h3>
                <div className="grid grid-cols-2 gap-2 sm:grid-cols-3">
                  {HAIR_STYLE_LABELS.map((lbl, idx) => (
                    <button
                      key={lbl}
                      type="button"
                      onClick={() => handleSalonStyle(idx)}
                      className={`cursor-pointer rounded-xl border-2 px-3 py-2.5 text-sm font-extrabold transition ${
                        character.appearance.hairStyle === idx
                          ? 'border-[#E86A9C] bg-[#E86A9C] text-white shadow-sm'
                          : 'border-[#4A3528]/12 bg-[#FFF8FB] text-[#4A3528] hover:border-[#E86A9C]'
                      }`}
                    >
                      {lbl}
                    </button>
                  ))}
                </div>
              </div>

              <div>
                <h3 className="font-display mb-2 text-base font-bold text-[#4A3528]">
                  Saç Boyası Renkleri
                </h3>
                <div className="flex flex-wrap gap-2.5">
                  {HAIR_COLORS.map((col) => (
                    <button
                      key={col}
                      type="button"
                      onClick={() => handleSalonColor(col)}
                      className={`h-12 w-12 cursor-pointer rounded-full border-4 transition ${
                        character.appearance.hairColor === col
                          ? 'scale-110 border-[#4A3528] shadow-md'
                          : 'border-white ring-2 ring-[#4A3528]/15 hover:scale-105'
                      }`}
                      style={{ backgroundColor: col }}
                      aria-label={`Saç rengi ${col}`}
                    />
                  ))}
                </div>
              </div>
            </div>
          </div>
        )}

        {/* ================= KLİNİK / DOKTOR ================= */}
        {location === 'clinic' && (
          <div className="flex h-full w-full flex-col items-center justify-center gap-5 overflow-y-auto bg-gradient-to-b from-[#E3F5FD] to-[#F7FCFF] p-4 md:flex-row md:p-8">
            {/* Patient Chair */}
            <div className="relative flex flex-col items-center rounded-3xl border-4 border-[#9AD2EC] bg-white px-10 py-6 shadow-lg md:min-w-[340px]">
              <div className="mb-2 flex items-center gap-1.5 text-sm font-extrabold text-[#2F7CA3]">
                <HeartPulse className="h-4 w-4" />
                Muayene Odası · {character.name}
              </div>
              <div className="relative flex items-center justify-center rounded-3xl bg-[#EBF7FC] px-8 py-4">
                <CharacterSvg character={character} size={175} />
                {appliedBandage && (
                  <div className="absolute right-8 bottom-20 rotate-12 rounded-md border-2 border-[#4A3528]/40 bg-[#F9D8B4] px-3 py-1 text-xs font-extrabold text-[#7D4B28] shadow-sm">
                    🩹
                  </div>
                )}
                {allChecked && (
                  <div className="absolute top-2 right-2 flex items-center gap-1 rounded-full bg-[#43AA8B] px-3 py-1 text-xs font-extrabold text-white shadow">
                    <Check className="h-4 w-4" />
                    Sağlıklı!
                  </div>
                )}
              </div>
              <div className="mt-3 rounded-xl bg-[#E8F6FC] px-4 py-2 text-center text-sm font-bold text-[#276687]">
                {clinicMsg}
              </div>
            </div>

            {/* Doctor Tools */}
            <div className="flex w-full max-w-md flex-col gap-3 rounded-3xl border-2 border-[#4A3528]/12 bg-white p-5 shadow-md">
              <h3 className="font-display text-lg font-bold text-[#4A3528]">
                Muayene Aletleri
              </h3>
              <button
                type="button"
                onClick={() => handleClinicTool('stethoscope')}
                className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 p-4 text-left transition ${
                  activeTool === 'stethoscope'
                    ? 'border-[#3B9BC4] bg-[#E8F6FC]'
                    : 'border-[#4A3528]/12 bg-[#FAFDFF] hover:border-[#3B9BC4]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#DDF1FA] text-[#2F7CA3]">
                    <Stethoscope className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-[#4A3528]">Stetoskop</div>
                    <div className="text-xs font-semibold text-[#6F6058]">Kalp atışını dinle</div>
                  </div>
                </div>
                {checkedHeart && <Check className="h-6 w-6 text-[#43AA8B]" />}
              </button>

              <button
                type="button"
                onClick={() => handleClinicTool('thermometer')}
                className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 p-4 text-left transition ${
                  activeTool === 'thermometer'
                    ? 'border-[#E8836B] bg-[#FFF1ED]'
                    : 'border-[#4A3528]/12 bg-[#FAFDFF] hover:border-[#E8836B]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDE4DF] text-[#C4533C]">
                    <Thermometer className="h-6 w-6" />
                  </div>
                  <div>
                    <div className="font-extrabold text-[#4A3528]">Ateş Ölçer</div>
                    <div className="text-xs font-semibold text-[#6F6058]">Vücut sıcaklığını kontrol et</div>
                  </div>
                </div>
                {checkedTemp && <Check className="h-6 w-6 text-[#43AA8B]" />}
              </button>

              <button
                type="button"
                onClick={() => handleClinicTool('bandage')}
                className={`flex cursor-pointer items-center justify-between rounded-2xl border-2 p-4 text-left transition ${
                  activeTool === 'bandage'
                    ? 'border-[#E8A938] bg-[#FFF8E6]'
                    : 'border-[#4A3528]/12 bg-[#FAFDFF] hover:border-[#E8A938]'
                }`}
              >
                <div className="flex items-center gap-3">
                  <div className="flex h-12 w-12 items-center justify-center rounded-xl bg-[#FDEEC7] text-2xl">
                    🩹
                  </div>
                  <div>
                    <div className="font-extrabold text-[#4A3528]">Yara Bandı</div>
                    <div className="text-xs font-semibold text-[#6F6058]">Sevimli bant yapıştır</div>
                  </div>
                </div>
                {appliedBandage && <Check className="h-6 w-6 text-[#43AA8B]" />}
              </button>
            </div>
          </div>
        )}

        {/* ================= BAKKAL & SÜPERMARKET ================= */}
        {location === 'market' && (
          <div className="flex h-full w-full flex-col gap-3 overflow-hidden bg-gradient-to-b from-[#EAF9EF] to-[#FFFBF4] p-4 md:flex-row">
            {/* Shelves */}
            <div className="doll-scroll flex-1 overflow-y-auto rounded-3xl border-2 border-[#4A3528]/12 bg-white/90 p-4 shadow-sm">
              <div className="mb-3 flex items-center justify-between">
                <h3 className="font-display text-base font-bold text-[#2E734E]">
                  Market Rafları · Her Şey Ücretsiz!
                </h3>
                {marketNotice && (
                  <span className="rounded-lg bg-[#43AA8B] px-2.5 py-1 text-xs font-extrabold text-white">
                    {marketNotice}
                  </span>
                )}
              </div>
              <div className="grid grid-cols-3 gap-2.5 sm:grid-cols-4 lg:grid-cols-6">
                {FOOD_CATALOG.map((food) => (
                  <button
                    key={food.id}
                    type="button"
                    onClick={() => handleAddToBasket(food.id)}
                    className="flex cursor-pointer flex-col items-center justify-between rounded-2xl border-2 border-[#4A3528]/10 bg-[#FFFDF9] p-2.5 transition hover:border-[#43AA8B] hover:bg-[#F1FBF5] active:scale-95"
                  >
                    <FoodSvg foodId={food.id} size={46} />
                    <span className="mt-1 w-full truncate text-center text-xs font-extrabold text-[#4A3528]">
                      {food.name}
                    </span>
                    <span className="mt-0.5 text-[10px] font-bold text-[#3D9970]">+ Sepete</span>
                  </button>
                ))}
              </div>
            </div>

            {/* Shopping Basket */}
            <div className="flex w-full shrink-0 flex-col rounded-3xl border-2 border-[#43AA8B]/40 bg-white p-4 shadow-md md:w-72">
              <div className="mb-2 flex items-center justify-between">
                <div className="flex items-center gap-2 font-extrabold text-[#2E734E]">
                  <ShoppingBasket className="h-5 w-5" />
                  Sepetim ({basket.length})
                </div>
                {basket.length > 0 && (
                  <button
                    type="button"
                    onClick={() => setBasket([])}
                    className="cursor-pointer rounded-lg p-1 text-[#B84333] hover:bg-[#FEECE6]"
                    aria-label="Sepeti boşalt"
                  >
                    <Trash2 className="h-4 w-4" />
                  </button>
                )}
              </div>

              <div className="doll-scroll flex min-h-[84px] flex-1 flex-wrap content-start gap-2 overflow-y-auto rounded-2xl bg-[#F4FBF6] p-2.5">
                {basket.length === 0 ? (
                  <p className="m-auto text-center text-xs font-semibold text-[#6F8778]">
                    Raflardaki yiyecek ve içeceklere dokunarak ücretsiz sepete doldur!
                  </p>
                ) : (
                  basket.map((fid, idx) => (
                    <button
                      key={`${fid}-${idx}`}
                      type="button"
                      onClick={() => setBasket((prev) => prev.filter((_, i) => i !== idx))}
                      className="cursor-pointer rounded-xl border border-[#4A3528]/10 bg-white p-1.5 hover:bg-[#FEECE6]"
                      title="Sepetten çıkar"
                    >
                      <FoodSvg foodId={fid} size={32} />
                    </button>
                  ))
                )}
              </div>

              <button
                type="button"
                disabled={basket.length === 0}
                onClick={handleCheckout}
                className={`mt-3 w-full cursor-pointer rounded-2xl py-3 text-sm font-extrabold text-white shadow-sm transition ${
                  basket.length === 0
                    ? 'cursor-not-allowed bg-[#BFD3C6]'
                    : 'bg-[#3D9970] hover:bg-[#31825D]'
                }`}
              >
                Eve Götür ({basket.length} Ürün)
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
