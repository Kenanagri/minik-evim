import React from 'react';
import { FURNITURE_MAP, TV_CHANNELS } from '../game/catalogs';

interface FurnitureSvgProps {
  defId: string;
  width?: number;
  height?: number;
  isOn?: boolean;
  tvChannel?: number;
  isThumbnail?: boolean;
}

const INK = '#4A3528';

export const FurnitureSvg: React.FC<FurnitureSvgProps> = ({
  defId,
  width,
  height,
  isOn = true,
  tvChannel = 0,
  isThumbnail = false,
}) => {
  const def = FURNITURE_MAP[defId];
  if (!def) return null;

  const w = width ?? def.width;
  const h = height ?? def.height;
  const { kind, color, secondaryColor, accentColor, pattern, styleVariant } = def;

  const renderTvScreen = (sx: number, sy: number, sw: number, sh: number) => {
    if (!isOn) {
      return (
        <g>
          <rect x={sx} y={sy} width={sw} height={sh} rx="5" fill="#2A2F3A" />
          <path d={`M${sx + 10} ${sy + sh - 8} L${sx + 38} ${sy + 10}`} stroke="#FFFFFF" strokeWidth="4" opacity="0.08" strokeLinecap="round" />
        </g>
      );
    }

    const ch = TV_CHANNELS[tvChannel % TV_CHANNELS.length];
    const clipId = `tv-clip-${defId}-${isThumbnail ? 'thumb' : 'stage'}`;

    return (
      <g>
        <defs>
          <clipPath id={clipId}>
            <rect x={sx} y={sy} width={sw} height={sh} rx="5" />
          </clipPath>
        </defs>
        <g clipPath={`url(#${clipId})`}>
          <rect x={sx} y={sy} width={sw} height={sh} fill={ch.bgColor} />
          {ch.id === 0 && (
            /* Çizgi Film */
            <g>
              <rect x={sx} y={sy + sh * 0.68} width={sw} height={sh * 0.35} fill="#88D498" />
              <circle cx={sx + 24} cy={sy + 18} r="10" fill="#FFE066" />
              <g style={{ transformOrigin: `${sx + sw * 0.5}px ${sy + sh * 0.62}px`, animation: isThumbnail ? undefined : 'petHop 1.1s ease-in-out infinite' }}>
                <circle cx={sx + sw * 0.5} cy={sy + sh * 0.52} r="14" fill="#F29F6D" stroke={INK} strokeWidth="1.5" />
                <circle cx={sx + sw * 0.42} cy={sy + sh * 0.36} r="5" fill="#F29F6D" stroke={INK} strokeWidth="1.2" />
                <circle cx={sx + sw * 0.58} cy={sy + sh * 0.36} r="5" fill="#F29F6D" stroke={INK} strokeWidth="1.2" />
                <circle cx={sx + sw * 0.46} cy={sy + sh * 0.5} r="1.8" fill={INK} />
                <circle cx={sx + sw * 0.54} cy={sy + sh * 0.5} r="1.8" fill={INK} />
                <path d={`M${sx + sw * 0.47} ${sy + sh * 0.56} Q${sx + sw * 0.5} ${sy + sh * 0.6} ${sx + sw * 0.53} ${sy + sh * 0.56}`} stroke={INK} strokeWidth="1.4" fill="none" />
              </g>
              <ellipse cx={sx + sw * 0.78} cy={sy + 20} rx="12" ry="6" fill="#FFFFFF" opacity="0.85" />
            </g>
          )}
          {ch.id === 1 && (
            /* Akvaryum */
            <g>
              <path d={`M${sx + 18} ${sy + sh} Q${sx + 12} ${sy + 44} ${sx + 20} ${sy + 26}`} stroke="#48C9B0" strokeWidth="5" fill="none" strokeLinecap="round" />
              <path d={`M${sx + sw - 22} ${sy + sh} Q${sx + sw - 14} ${sy + 48} ${sx + sw - 24} ${sy + 30}`} stroke="#52BE80" strokeWidth="5" fill="none" strokeLinecap="round" />
              <g style={{ animation: isThumbnail ? undefined : 'fishSwim 4.5s ease-in-out infinite', transformOrigin: `${sx + sw * 0.5}px ${sy + sh * 0.46}px` }}>
                <ellipse cx={sx + sw * 0.5} cy={sy + sh * 0.46} rx="13" ry="7" fill="#FF9F43" />
                <path d={`M${sx + sw * 0.5 - 12} ${sy + sh * 0.46} L${sx + sw * 0.5 - 21} ${sy + sh * 0.46 - 7} L${sx + sw * 0.5 - 21} ${sy + sh * 0.46 + 7} Z`} fill="#FF6B6B" />
                <circle cx={sx + sw * 0.5 + 7} cy={sy + sh * 0.44} r="1.8" fill={INK} />
              </g>
              <circle cx={sx + 44} cy={sy + 24} r="3" fill="#FFFFFF" opacity="0.65" style={{ animation: isThumbnail ? undefined : 'bubbleRise 2s infinite' }} />
              <circle cx={sx + 92} cy={sy + 40} r="2.2" fill="#FFFFFF" opacity="0.65" style={{ animation: isThumbnail ? undefined : 'bubbleRise 2.6s 0.7s infinite' }} />
            </g>
          )}
          {ch.id === 2 && (
            /* Yemek Şovu */
            <g>
              <rect x={sx} y={sy + sh * 0.62} width={sw} height={sh * 0.4} fill="#E09F7D" />
              <ellipse cx={sx + sw * 0.5} cy={sy + sh * 0.62} rx="28" ry="8" fill="#FFFFFF" stroke={INK} strokeWidth="1.5" />
              <path d={`M${sx + sw * 0.5 - 18} ${sy + sh * 0.6} L${sx + sw * 0.5 + 18} ${sy + sh * 0.6} L${sx + sw * 0.5 + 18} ${sy + sh * 0.34} L${sx + sw * 0.5 - 18} ${sy + sh * 0.34} Z`} fill="#F2849E" stroke={INK} strokeWidth="1.4" />
              <rect x={sx + sw * 0.5 - 18} y={sy + sh * 0.34} width="36" height="8" fill="#FFE3EC" />
              <circle cx={sx + sw * 0.5} cy={sy + sh * 0.27} r="5" fill="#E83F6F" />
              <path d={`M${sx + 24} ${sy + 24} Q${sx + 20} ${sy + 14} ${sx + 25} ${sy + 10}`} stroke="#FFF" strokeWidth="2.5" fill="none" strokeLinecap="round" style={{ animation: isThumbnail ? undefined : 'steamRise 1.6s infinite' }} />
            </g>
          )}
          {ch.id === 3 && (
            /* Müzik & Disko */
            <g>
              <circle cx={sx + 28} cy={sy + 26} r="22" fill="#FF6B9D" style={{ animation: isThumbnail ? undefined : 'discoFlash 0.9s infinite' }} />
              <circle cx={sx + sw - 28} cy={sy + 28} r="22" fill="#4CC9F0" style={{ animation: isThumbnail ? undefined : 'discoFlash 1.1s 0.3s infinite' }} />
              <rect x={sx + 18} y={sy + sh - 22} width="12" height="16" rx="3" fill="#FFD166" />
              <rect x={sx + 38} y={sy + sh - 34} width="12" height="28" rx="3" fill="#72EFDD" />
              <rect x={sx + 58} y={sy + sh - 26} width="12" height="20" rx="3" fill="#FF99C8" />
              <rect x={sx + 78} y={sy + sh - 38} width="12" height="32" rx="3" fill="#B388EB" />
              <rect x={sx + 98} y={sy + sh - 20} width="12" height="14" rx="3" fill="#FFE066" />
              <text x={sx + sw * 0.5} y={sy + 26} textAnchor="middle" fill="#FFFFFF" fontSize="18" fontWeight="bold" style={{ animation: isThumbnail ? undefined : 'tvPulse 0.8s infinite' }}>♪</text>
            </g>
          )}
          {ch.id === 4 && (
            /* Uzay */
            <g>
              <circle cx={sx + 20} cy={sy + 18} r="1.5" fill="#FFF" />
              <circle cx={sx + 52} cy={sy + 12} r="1.8" fill="#FFE066" />
              <circle cx={sx + 98} cy={sy + 22} r="1.6" fill="#FFF" />
              <circle cx={sx + 118} cy={sy + 44} r="1.4" fill="#FFF" />
              <circle cx={sx + sw * 0.72} cy={sy + sh * 0.42} r="14" fill="#E07A5F" />
              <ellipse cx={sx + sw * 0.72} cy={sy + sh * 0.42} rx="23" ry="5" fill="none" stroke="#FFD166" strokeWidth="3" transform={`rotate(-18 ${sx + sw * 0.72} ${sy + sh * 0.42})`} />
              <g style={{ transformOrigin: `${sx + 38}px ${sy + 42}px`, animation: isThumbnail ? undefined : 'petBob 1.6s ease-in-out infinite' }}>
                <path d={`M${sx + 30} ${sy + 48} L${sx + 48} ${sy + 30} L${sx + 44} ${sy + 48} Z`} fill="#FFFFFF" stroke="#E63946" strokeWidth="1.5" />
                <circle cx={sx + 30} cy={sy + 50} r="4" fill="#FFA940" />
              </g>
            </g>
          )}
          {ch.id === 5 && (
            /* Hava Durumu */
            <g>
              <circle cx={sx + 32} cy={sy + 28} r="13" fill="#FFD166" style={{ transformOrigin: `${sx + 32}px ${sy + 28}px`, animation: isThumbnail ? undefined : 'tvPulse 2.2s infinite' }} />
              <ellipse cx={sx + 68} cy={sy + 34} rx="18" ry="10" fill="#FFFFFF" />
              <circle cx={sx + 58} cy={sy + 28} r="9" fill="#FFFFFF" />
              <circle cx={sx + 74} cy={sy + 27} r="10" fill="#FFFFFF" />
              <text x={sx + sw - 22} y={sy + sh - 14} textAnchor="end" fill="#FFFFFF" fontSize="14" fontWeight="700">24°C</text>
              <path d={`M${sx} ${sy + sh - 12} Q${sx + 30} ${sy + sh - 22} ${sx + 60} ${sy + sh - 12} T${sx + sw} ${sy + sh - 12} L${sx + sw} ${sy + sh} L${sx} ${sy + sh} Z`} fill="#7CB518" />
            </g>
          )}
        </g>
      </g>
    );
  };

  const renderShape = () => {
    switch (kind) {
      case 'sofa':
        return (
          <g>
            {/* Legs */}
            <rect x="20" y="84" width="10" height="14" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <rect x="166" y="84" width="10" height="14" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            {/* Backrest */}
            <rect x="18" y="16" width="160" height="52" rx={styleVariant % 2 === 0 ? 22 : 10} fill={color} stroke={INK} strokeWidth="2.4" />
            {/* Pattern details */}
            {pattern === 'tufted' && (
              <>
                <circle cx="58" cy="36" r="2.6" fill={secondaryColor} />
                <circle cx="98" cy="36" r="2.6" fill={secondaryColor} />
                <circle cx="138" cy="36" r="2.6" fill={secondaryColor} />
              </>
            )}
            {pattern === 'stripe' && (
              <path d="M58 18 L58 64 M98 18 L98 64 M138 18 L138 64" stroke={secondaryColor} strokeWidth="3" opacity="0.35" />
            )}
            {/* Pillows */}
            <rect x="28" y="28" width="32" height="28" rx="9" fill={accentColor} stroke={INK} strokeWidth="1.8" transform="rotate(-8 44 42)" />
            <rect x="136" y="28" width="32" height="28" rx="9" fill={accentColor} stroke={INK} strokeWidth="1.8" transform="rotate(8 152 42)" />
            {/* Seat */}
            <rect x="14" y="54" width="168" height="32" rx="12" fill={color} stroke={INK} strokeWidth="2.4" />
            <line x1="98" y1="56" x2="98" y2="82" stroke={secondaryColor} strokeWidth="2" />
            {/* Armrests */}
            <rect x="6" y="42" width="24" height="44" rx="10" fill={secondaryColor} stroke={INK} strokeWidth="2.2" />
            <rect x="166" y="42" width="24" height="44" rx="10" fill={secondaryColor} stroke={INK} strokeWidth="2.2" />
          </g>
        );

      case 'armchair':
        return (
          <g>
            <rect x="20" y="84" width="9" height="14" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <rect x="83" y="84" width="9" height="14" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <rect x="16" y="14" width="80" height="54" rx={styleVariant % 2 === 0 ? 28 : 12} fill={color} stroke={INK} strokeWidth="2.4" />
            <rect x="34" y="30" width="44" height="26" rx="10" fill={accentColor} stroke={INK} strokeWidth="1.6" />
            <rect x="12" y="54" width="88" height="32" rx="11" fill={color} stroke={INK} strokeWidth="2.4" />
            <rect x="5" y="42" width="20" height="44" rx="9" fill={secondaryColor} stroke={INK} strokeWidth="2.2" />
            <rect x="87" y="42" width="20" height="44" rx="9" fill={secondaryColor} stroke={INK} strokeWidth="2.2" />
          </g>
        );

      case 'chair':
        return (
          <g>
            <rect x="18" y="64" width="7" height="28" rx="2.5" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <rect x="55" y="64" width="7" height="28" rx="2.5" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <rect x="18" y="10" width="44" height="44" rx={styleVariant % 2 === 0 ? 18 : 8} fill={color} stroke={INK} strokeWidth="2.2" />
            <rect x="12" y="52" width="56" height="16" rx="7" fill={color} stroke={INK} strokeWidth="2.2" />
            <rect x="20" y="50" width="40" height="7" rx="3.5" fill={accentColor} />
          </g>
        );

      case 'table':
        return (
          <g>
            <rect x="22" y="36" width="12" height="62" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2.2" />
            <rect x="154" y="36" width="12" height="62" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2.2" />
            <rect x="34" y="44" width="120" height="12" rx="2" fill={secondaryColor} opacity="0.65" />
            <rect x="8" y="24" width="172" height="20" rx="8" fill={color} stroke={INK} strokeWidth="2.4" />
            <rect x="14" y="27" width="160" height="5" rx="2.5" fill="#FFFFFF" opacity="0.3" />
            {pattern === 'stripe' && <rect x="74" y="24" width="40" height="42" rx="4" fill={accentColor} opacity="0.85" stroke={INK} strokeWidth="1.6" />}
          </g>
        );

      case 'coffeeTable':
        return (
          <g>
            <rect x="22" y="42" width="9" height="28" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <rect x="117" y="42" width="9" height="28" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <rect x="30" y="52" width="88" height="7" rx="2" fill={secondaryColor} stroke={INK} strokeWidth="1.5" />
            <rect x="10" y="28" width="128" height="18" rx={styleVariant % 2 === 0 ? 9 : 4} fill={color} stroke={INK} strokeWidth="2.4" />
            <rect x="18" y="31" width="112" height="4" rx="2" fill="#FFFFFF" opacity="0.3" />
            {/* Tiny vase accent */}
            <rect x="108" y="16" width="14" height="14" rx="5" fill={accentColor} stroke={INK} strokeWidth="1.5" />
            <circle cx="115" cy="12" r="4.5" fill="#F2849E" stroke={INK} strokeWidth="1.2" />
          </g>
        );

      case 'lamp':
        return (
          <g>
            {isOn && !isThumbnail && (
              <ellipse cx="41" cy="52" rx="56" ry="52" fill="#FFE58A" opacity="0.22" />
            )}
            <ellipse cx="41" cy="158" rx="24" ry="7" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <rect x="37" y="56" width="8" height="102" rx="3" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <path d="M18 58 L28 20 L54 20 L64 58 Z" fill={isOn ? color : secondaryColor} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            {isOn && <ellipse cx="41" cy="58" rx="20" ry="4" fill={accentColor} opacity="0.9" />}
          </g>
        );

      case 'chandelier':
        return (
          <g>
            {isOn && !isThumbnail && (
              <ellipse cx="58" cy="70" rx="76" ry="56" fill="#FFE58A" opacity="0.22" />
            )}
            <rect x="55" y="0" width="6" height="36" fill={secondaryColor} stroke={INK} strokeWidth="1.8" />
            <path d="M16 74 Q58 24 100 74 Z" fill={isOn ? color : secondaryColor} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="58" cy="74" r="11" fill={isOn ? accentColor : '#D1CCC4'} stroke={INK} strokeWidth="2" />
            {styleVariant >= 2 && (
              <>
                <circle cx="34" cy="74" r="6" fill={isOn ? accentColor : '#D1CCC4'} stroke={INK} strokeWidth="1.6" />
                <circle cx="82" cy="74" r="6" fill={isOn ? accentColor : '#D1CCC4'} stroke={INK} strokeWidth="1.6" />
              </>
            )}
          </g>
        );

      case 'bed':
        return (
          <g>
            {/* Headboard */}
            <rect x="8" y="14" width="38" height="102" rx="14" fill={secondaryColor} stroke={INK} strokeWidth="2.4" />
            {/* Frame */}
            <rect x="20" y="64" width="200" height="54" rx="10" fill={secondaryColor} stroke={INK} strokeWidth="2.4" />
            {/* Legs */}
            <rect x="22" y="114" width="12" height="14" rx="3" fill={INK} opacity="0.65" />
            <rect x="198" y="114" width="12" height="14" rx="3" fill={INK} opacity="0.65" />
            {/* Mattress */}
            <rect x="26" y="54" width="188" height="32" rx="10" fill="#FFFDF8" stroke={INK} strokeWidth="2.2" />
            {/* Pillow */}
            <rect x="34" y="38" width="46" height="28" rx="11" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="40" y="43" width="34" height="18" rx="7" fill={accentColor} opacity="0.35" />
            {/* Blanket */}
            <path d="M84 50 L210 50 Q218 50 218 62 L218 96 Q218 104 208 104 L84 104 Z" fill={color} stroke={INK} strokeWidth="2.2" />
            {/* Folded blanket cuff */}
            <rect x="78" y="49" width="24" height="56" rx="7" fill={accentColor} stroke={INK} strokeWidth="2" />
            {pattern === 'star' && (
              <>
                <circle cx="144" cy="74" r="4" fill="#FFD166" />
                <circle cx="178" cy="86" r="3.5" fill="#FFD166" />
              </>
            )}
            {pattern === 'stripe' && (
              <path d="M128 52 L128 102 M162 52 L162 102 M194 52 L194 102" stroke={secondaryColor} strokeWidth="4" opacity="0.3" />
            )}
          </g>
        );

      case 'rug':
        return (
          <g>
            <ellipse cx="115" cy="42" rx="108" ry="34" fill={color} stroke={INK} strokeWidth="2.2" />
            <ellipse cx="115" cy="42" rx="88" ry="25" fill="none" stroke={secondaryColor} strokeWidth="3.2" strokeDasharray={pattern === 'stripe' ? '10 6' : undefined} />
            <ellipse cx="115" cy="42" rx="58" ry="15" fill={accentColor} opacity="0.45" />
          </g>
        );

      case 'cabinet':
        return (
          <g>
            <rect x="14" y="144" width="12" height="10" rx="2" fill={INK} opacity="0.65" />
            <rect x="98" y="144" width="12" height="10" rx="2" fill={INK} opacity="0.65" />
            <rect x="8" y="10" width="108" height="136" rx="10" fill={color} stroke={INK} strokeWidth="2.4" />
            <line x1="62" y1="14" x2="62" y2="142" stroke={secondaryColor} strokeWidth="2.2" />
            <rect x="16" y="18" width="38" height="84" rx="5" fill={secondaryColor} opacity="0.2" />
            <rect x="70" y="18" width="38" height="84" rx="5" fill={secondaryColor} opacity="0.2" />
            {/* Handles */}
            <circle cx="53" cy="64" r="3.6" fill={accentColor} stroke={INK} strokeWidth="1.4" />
            <circle cx="71" cy="64" r="3.6" fill={accentColor} stroke={INK} strokeWidth="1.4" />
            {/* Lower drawer */}
            <rect x="14" y="108" width="96" height="30" rx="5" fill={secondaryColor} opacity="0.35" stroke={INK} strokeWidth="1.6" />
            <rect x="48" y="121" width="28" height="5" rx="2.5" fill={accentColor} stroke={INK} strokeWidth="1.2" />
          </g>
        );

      case 'shelf':
        return (
          <g>
            <rect x="8" y="64" width="116" height="12" rx="4" fill={color} stroke={INK} strokeWidth="2.2" />
            <rect x="20" y="76" width="8" height="12" rx="2" fill={secondaryColor} stroke={INK} strokeWidth="1.6" />
            <rect x="104" y="76" width="8" height="12" rx="2" fill={secondaryColor} stroke={INK} strokeWidth="1.6" />
            {/* Decor books */}
            <rect x="20" y="28" width="12" height="36" rx="2" fill={accentColor} stroke={INK} strokeWidth="1.6" />
            <rect x="33" y="34" width="11" height="30" rx="2" fill="#7EC8E3" stroke={INK} strokeWidth="1.6" />
            <rect x="45" y="24" width="12" height="40" rx="2" fill="#FFD166" stroke={INK} strokeWidth="1.6" />
            {/* Plant */}
            <rect x="82" y="42" width="26" height="22" rx="5" fill={secondaryColor} stroke={INK} strokeWidth="1.8" />
            <path d="M95 42 Q85 22 76 28 M95 42 Q95 16 95 24 M95 42 Q105 22 114 28" stroke="#5EB86E" strokeWidth="4.5" strokeLinecap="round" fill="none" />
          </g>
        );

      case 'painting':
        return (
          <g>
            <rect x="8" y="8" width="106" height="80" rx="6" fill={secondaryColor} stroke={INK} strokeWidth="2.4" />
            <rect x="18" y="18" width="86" height="60" rx="2" fill={color} stroke={INK} strokeWidth="1.6" />
            {styleVariant % 3 === 0 && (
              <>
                <circle cx="42" cy="36" r="10" fill={accentColor} />
                <path d="M18 68 L48 44 L72 64 L88 48 L104 68 L104 78 L18 78 Z" fill={secondaryColor} opacity="0.7" />
              </>
            )}
            {styleVariant % 3 === 1 && (
              <>
                <circle cx="61" cy="48" r="18" fill={accentColor} opacity="0.8" />
                <path d="M26 68 Q61 24 96 68" stroke={INK} strokeWidth="2" fill="none" />
              </>
            )}
            {styleVariant % 3 === 2 && (
              <>
                <rect x="28" y="28" width="26" height="26" rx="4" fill={accentColor} />
                <circle cx="78" cy="54" r="14" fill="#FFFFFF" opacity="0.8" />
              </>
            )}
          </g>
        );

      case 'tv':
        return (
          <g>
            {/* TV Stand */}
            <rect x="24" y="114" width="10" height="10" rx="2" fill={INK} opacity="0.7" />
            <rect x="142" y="114" width="10" height="10" rx="2" fill={INK} opacity="0.7" />
            <rect x="16" y="86" width="144" height="30" rx="6" fill={color} stroke={INK} strokeWidth="2.2" />
            <rect x="28" y="94" width="54" height="14" rx="3" fill={secondaryColor} opacity="0.5" />
            <rect x="94" y="94" width="54" height="14" rx="3" fill={secondaryColor} opacity="0.5" />
            {/* Neck */}
            <rect x="78" y="76" width="20" height="12" fill="#3B3A40" stroke={INK} strokeWidth="1.6" />
            {/* Screen bezel */}
            <rect x="14" y="8" width="148" height="72" rx="10" fill="#2F333D" stroke={INK} strokeWidth="2.6" />
            {renderTvScreen(21, 15, 134, 58)}
            {/* Power indicator */}
            <circle cx="152" cy="75" r="2.2" fill={isOn ? '#5EEB9C' : '#F25C54'} />
          </g>
        );

      case 'speaker':
        return (
          <g>
            <rect x="12" y="12" width="52" height="102" rx="12" fill={color} stroke={INK} strokeWidth="2.4" />
            <circle cx="38" cy="40" r="13" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <circle cx="38" cy="40" r="5" fill={accentColor} />
            <circle cx="38" cy="80" r="17" fill={secondaryColor} stroke={INK} strokeWidth="2" />
            <circle cx="38" cy="80" r="6" fill={accentColor} />
          </g>
        );

      case 'console':
        return (
          <g>
            <rect x="10" y="34" width="106" height="34" rx="10" fill={color} stroke={INK} strokeWidth="2.4" />
            <rect x="22" y="42" width="82" height="16" rx="4" fill={secondaryColor} />
            <circle cx="36" cy="50" r="5" fill={accentColor} />
            <circle cx="88" cy="50" r="4" fill="#FF6B6B" />
            <circle cx="76" cy="50" r="4" fill="#4ECDC4" />
          </g>
        );

      case 'fridgeMini':
        return (
          <g>
            <rect x="12" y="8" width="72" height="104" rx="12" fill={color} stroke={INK} strokeWidth="2.4" />
            <line x1="12" y1="42" x2="84" y2="42" stroke={INK} strokeWidth="2" />
            <rect x="22" y="18" width="7" height="16" rx="3.5" fill={accentColor} stroke={INK} strokeWidth="1.4" />
            <rect x="22" y="54" width="7" height="24" rx="3.5" fill={accentColor} stroke={INK} strokeWidth="1.4" />
            <circle cx="64" cy="26" r="4" fill="#F27488" />
          </g>
        );

      case 'computer':
        return (
          <g>
            {/* Desk legs */}
            <rect x="18" y="80" width="12" height="48" rx="4" fill={secondaryColor} stroke={INK} strokeWidth="2.2" />
            <rect x="152" y="80" width="12" height="48" rx="4" fill={secondaryColor} stroke={INK} strokeWidth="2.2" />
            {/* Side drawer */}
            <rect x="126" y="78" width="38" height="40" rx="5" fill={color} stroke={INK} strokeWidth="2" />
            <rect x="136" y="95" width="18" height="4" rx="2" fill={accentColor} />
            {/* Desktop surface */}
            <rect x="8" y="66" width="166" height="16" rx="6" fill={color} stroke={INK} strokeWidth="2.4" />
            {/* Monitor stand */}
            <rect x="82" y="54" width="18" height="14" rx="2" fill="#3B4252" stroke={INK} strokeWidth="1.6" />
            <rect x="68" y="62" width="46" height="5" rx="2.5" fill="#4C566A" stroke={INK} strokeWidth="1.4" />
            {/* Monitor bezel */}
            <rect x="44" y="8" width="94" height="52" rx="8" fill="#2E3440" stroke={INK} strokeWidth="2.5" />
            {/* Glowing playful screen */}
            <rect x="50" y="14" width="82" height="40" rx="4" fill="#7CC6FE" />
            {/* Mini game icons on screen */}
            <rect x="58" y="21" width="14" height="12" rx="2.5" fill="#E85D75" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="76" y="21" width="14" height="12" rx="2.5" fill="#FFD166" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="94" y="21" width="14" height="12" rx="2.5" fill="#43AA8B" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="112" y="21" width="14" height="12" rx="2.5" fill="#9B7EDE" stroke="#FFFFFF" strokeWidth="1.2" />
            <rect x="58" y="38" width="68" height="9" rx="3" fill="#FFFFFF" opacity="0.7" />
            {/* Keyboard & Mouse */}
            <rect x="58" y="70" width="48" height="7" rx="2.5" fill="#FFFFFF" stroke={INK} strokeWidth="1.4" />
            <ellipse cx="122" cy="73" rx="6" ry="4" fill={accentColor} stroke={INK} strokeWidth="1.4" />
            {/* Mini PC Tower */}
            <rect x="18" y="30" width="20" height="36" rx="4" fill="#3B4252" stroke={INK} strokeWidth="2" />
            <circle cx="28" cy="40" r="2.6" fill="#5EEB9C" />
            <rect x="22" y="48" width="12" height="4" rx="1.5" fill="#687285" />
            {/* Desk mug */}
            <rect x="148" y="52" width="12" height="14" rx="3" fill="#F2849E" stroke={INK} strokeWidth="1.5" />
            <text x="91" y="45" textAnchor="middle" fill="#2E3440" fontSize="6.5" fontWeight="800">OYUNLAR</text>
          </g>
        );
    }
  };

  return (
    <svg
      width={w}
      height={h}
      viewBox={`0 0 ${def.width} ${def.height}`}
      style={{ overflow: 'visible' }}
      aria-label={def.name}
    >
      {renderShape()}
    </svg>
  );
};
