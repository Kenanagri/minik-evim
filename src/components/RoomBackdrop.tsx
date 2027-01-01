import React from 'react';
import { ROOM_MAP } from '../game/catalogs';
import type { RoomId } from '../game/types';

interface RoomBackdropProps {
  room: RoomId;
  isNight: boolean;
}

const INK = '#4A3528';

export const RoomBackdrop: React.FC<RoomBackdropProps> = ({ room, isNight }) => {
  const meta = ROOM_MAP[room];

  const skyTop = isNight ? '#1D2B4F' : '#8FD3F4';
  const skyBot = isNight ? '#354873' : '#D4F0FF';

  return (
    <g>
      {/* Wall Gradient */}
      <defs>
        <linearGradient id={`wall-${room}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={meta.wallTop} />
          <stop offset="100%" stopColor={meta.wallBottom} />
        </linearGradient>
        <linearGradient id={`sky-${room}-${isNight}`} x1="0" y1="0" x2="0" y2="1">
          <stop offset="0%" stopColor={skyTop} />
          <stop offset="100%" stopColor={skyBot} />
        </linearGradient>
        <pattern id={`wood-${room}`} width="160" height="44" patternUnits="userSpaceOnUse">
          <rect width="160" height="44" fill={meta.floorColor} />
          <line x1="0" y1="44" x2="160" y2="44" stroke={meta.floorStripe} strokeWidth="2.5" />
          <line x1="80" y1="0" x2="80" y2="22" stroke={meta.floorStripe} strokeWidth="2" opacity="0.6" />
          <line x1="20" y1="22" x2="20" y2="44" stroke={meta.floorStripe} strokeWidth="2" opacity="0.6" />
        </pattern>
        <pattern id="tile-kitchen" width="56" height="56" patternUnits="userSpaceOnUse">
          <rect width="56" height="56" fill={meta.floorColor} />
          <rect x="0" y="0" width="28" height="28" fill={meta.floorStripe} opacity="0.65" />
          <rect x="28" y="28" width="28" height="28" fill={meta.floorStripe} opacity="0.65" />
        </pattern>
        <pattern id="wall-tile-bath" width="48" height="32" patternUnits="userSpaceOnUse">
          <rect width="48" height="32" fill="none" stroke="#B7D7E8" strokeWidth="1.4" opacity="0.65" />
        </pattern>
      </defs>

      {/* Main Wall */}
      <rect x="0" y="0" width="1200" height="460" fill={`url(#wall-${room})`} />

      {/* Subtle room wall wainscoting / wallpaper pattern */}
      {room === 'living' && (
        <g opacity="0.45">
          {[120, 240, 360, 480, 600, 720, 840, 960, 1080].map((x) => (
            <line key={x} x1={x} y1="0" x2={x} y2="335" stroke="#E8CCA9" strokeWidth="2" />
          ))}
        </g>
      )}
      {room === 'bathroom' && (
        <rect x="0" y="200" width="1200" height="260" fill="url(#wall-tile-bath)" />
      )}
      {room === 'bedroom' && (
        <g opacity="0.28">
          {[120, 290, 460, 630, 800, 970, 1110].map((x, i) => (
            <g key={x}>
              <circle cx={x} cy={80 + (i % 2) * 48} r="5" fill="#B388EB" />
              <circle cx={x + 65} cy={175 + (i % 2) * 32} r="3.5" fill="#F29CB8" />
            </g>
          ))}
        </g>
      )}

      {/* Lower wall wainscot paneling */}
      <rect x="0" y="335" width="1200" height="125" fill={meta.wallBottom} />
      <rect x="0" y="330" width="1200" height="12" fill={meta.baseboard} stroke={INK} strokeWidth="1.4" strokeOpacity="0.25" />

      {/* Side room walls for dollhouse depth */}
      <polygon points="0,0 54,48 54,460 0,680" fill="#000000" opacity="0.04" />
      <polygon points="1200,0 1146,48 1146,460 1200,680" fill="#000000" opacity="0.04" />

      {/* Floor */}
      <rect
        x="0"
        y="460"
        width="1200"
        height="220"
        fill={room === 'kitchen' || room === 'bathroom' ? 'url(#tile-kitchen)' : `url(#wood-${room})`}
      />
      {/* Baseboard */}
      <rect x="0" y="446" width="1200" height="16" fill={meta.baseboard} stroke={INK} strokeWidth="2" strokeOpacity="0.3" />

      {/* Window (Salon, Yatak Odası, Mutfak) */}
      {room !== 'bathroom' && (
        <g transform="translate(110, 92)">
          <rect x="0" y="0" width="196" height="176" rx="18" fill={`url(#sky-${room}-${isNight})`} stroke={INK} strokeWidth="4" />
          {/* Sky details */}
          {isNight ? (
            <g>
              <circle cx="142" cy="48" r="18" fill="#FFF3B0" />
              <circle cx="150" cy="42" r="15" fill="#1D2B4F" />
              <circle cx="48" cy="42" r="2.6" fill="#FFFFFF" />
              <circle cx="76" cy="70" r="2" fill="#FFF3B0" />
              <circle cx="112" cy="34" r="2.2" fill="#FFFFFF" />
              <circle cx="52" cy="112" r="2" fill="#FFFFFF" />
            </g>
          ) : (
            <g>
              <circle cx="146" cy="48" r="20" fill="#FFE066" />
              <ellipse cx="64" cy="58" rx="26" ry="12" fill="#FFFFFF" opacity="0.9" />
              <circle cx="52" cy="52" r="12" fill="#FFFFFF" opacity="0.9" />
              <circle cx="74" cy="50" r="13" fill="#FFFFFF" opacity="0.9" />
              <path d="M0 144 Q55 112 110 144 T196 138 L196 176 L0 176 Z" fill="#90D495" />
            </g>
          )}
          {/* Mullions */}
          <line x1="98" y1="0" x2="98" y2="176" stroke="#FFFFFF" strokeWidth="8" />
          <line x1="0" y1="88" x2="196" y2="88" stroke="#FFFFFF" strokeWidth="8" />
          <rect x="0" y="0" width="196" height="176" rx="18" fill="none" stroke={INK} strokeWidth="4" />
          {/* Curtains */}
          <path d="M-14 -8 Q18 90 -8 192 L24 192 Q28 96 16 -8 Z" fill={meta.accent} stroke={INK} strokeWidth="2.5" opacity="0.92" />
          <path d="M210 -8 Q178 90 204 192 L172 192 Q168 96 180 -8 Z" fill={meta.accent} stroke={INK} strokeWidth="2.5" opacity="0.92" />
          <rect x="-24" y="-14" width="244" height="10" rx="5" fill="#9C6F4C" stroke={INK} strokeWidth="2" />
          {/* Windowsill */}
          <rect x="-10" y="170" width="216" height="14" rx="5" fill="#FFFFFF" stroke={INK} strokeWidth="2.4" />
        </g>
      )}

      {/* Room-specific built-in architecture */}
      {room === 'kitchen' && (
        <g>
          {/* Built-in Fridge */}
          <g transform="translate(86, 286)">
            <rect x="0" y="0" width="112" height="196" rx="18" fill="#A9DEF9" stroke={INK} strokeWidth="3" />
            <line x1="0" y1="74" x2="112" y2="74" stroke={INK} strokeWidth="2.6" />
            <rect x="16" y="24" width="9" height="32" rx="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <rect x="16" y="96" width="9" height="44" rx="4.5" fill="#FFFFFF" stroke={INK} strokeWidth="2" />
            <circle cx="80" cy="36" r="5" fill="#FF99C8" />
            <rect x="68" y="48" width="16" height="12" rx="2" fill="#FFE066" stroke={INK} strokeWidth="1.2" />
          </g>
          {/* Built-in Kitchen Counter + Stove */}
          <g transform="translate(216, 356)">
            <rect x="0" y="0" width="380" height="122" rx="8" fill="#F3E7D3" stroke={INK} strokeWidth="3" />
            <rect x="-6" y="-8" width="392" height="18" rx="6" fill="#FFFFFF" stroke={INK} strokeWidth="2.6" />
            {/* Cabinet doors */}
            <rect x="16" y="26" width="76" height="78" rx="6" fill="#E3D2BA" stroke={INK} strokeWidth="2" />
            <rect x="108" y="26" width="76" height="78" rx="6" fill="#E3D2BA" stroke={INK} strokeWidth="2" />
            {/* Oven */}
            <rect x="210" y="22" width="144" height="84" rx="8" fill="#4E5866" stroke={INK} strokeWidth="2.4" />
            <rect x="228" y="44" width="108" height="46" rx="5" fill="#2A3038" stroke={INK} strokeWidth="2" />
            <circle cx="242" cy="32" r="4.5" fill="#FFFFFF" />
            <circle cx="262" cy="32" r="4.5" fill="#FFFFFF" />
            <circle cx="282" cy="32" r="4.5" fill="#FFFFFF" />
            <circle cx="302" cy="32" r="4.5" fill="#FFFFFF" />
            {/* Cute pot on stove */}
            <rect x="246" y="-32" width="60" height="26" rx="6" fill="#E87A5F" stroke={INK} strokeWidth="2.2" />
            <ellipse cx="276" cy="-32" rx="30" ry="5" fill="#F5A68E" stroke={INK} strokeWidth="2" />
          </g>
        </g>
      )}

      {room === 'bathroom' && (
        <g>
          {/* Mirror & Vanity */}
          <g transform="translate(130, 128)">
            <ellipse cx="78" cy="74" rx="68" ry="86" fill="#CBEAF7" stroke={INK} strokeWidth="4" />
            <ellipse cx="78" cy="74" rx="58" ry="76" fill="#E6F6FD" />
            <path d="M46 42 L96 108 M58 28 L108 94" stroke="#FFFFFF" strokeWidth="8" strokeLinecap="round" opacity="0.7" />
          </g>
          <g transform="translate(108, 326)">
            <rect x="0" y="0" width="200" height="148" rx="12" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <ellipse cx="100" cy="4" rx="64" ry="14" fill="#DDF3FC" stroke={INK} strokeWidth="2.6" />
            <path d="M100 -34 L100 -6 Q100 0 92 0" stroke="#9EAAB5" strokeWidth="8" strokeLinecap="round" fill="none" />
            <circle cx="80" cy="76" r="5" fill="#6BA8C4" />
            <circle cx="120" cy="76" r="5" fill="#6BA8C4" />
            <line x1="100" y1="22" x2="100" y2="140" stroke="#D5E4ED" strokeWidth="2.4" />
          </g>
          {/* Cozy Clawfoot Bathtub */}
          <g transform="translate(590, 344)">
            <ellipse cx="136" cy="40" rx="120" ry="26" fill="#FFFFFF" stroke={INK} strokeWidth="3" />
            <path d="M24 38 L248 38 C248 112, 212 128, 136 128 C60 128, 24 112, 24 38 Z" fill="#FFFFFF" stroke={INK} strokeWidth="3.2" />
            {/* Bubbles */}
            <circle cx="76" cy="36" r="16" fill="#EBF8FF" stroke="#B7E2F5" strokeWidth="2" />
            <circle cx="108" cy="28" r="19" fill="#FFFFFF" stroke="#B7E2F5" strokeWidth="2" />
            <circle cx="144" cy="34" r="15" fill="#EBF8FF" stroke="#B7E2F5" strokeWidth="2" />
            <circle cx="176" cy="28" r="17" fill="#FFFFFF" stroke="#B7E2F5" strokeWidth="2" />
            <circle cx="204" cy="38" r="13" fill="#EBF8FF" stroke="#B7E2F5" strokeWidth="2" />
            {/* Rubber duck! */}
            <g transform="translate(128, 6)">
              <ellipse cx="16" cy="20" rx="13" ry="9" fill="#FFD166" stroke={INK} strokeWidth="2" />
              <circle cx="23" cy="11" r="7" fill="#FFD166" stroke={INK} strokeWidth="2" />
              <path d="M29 10 L35 12 L29 14 Z" fill="#F4845F" stroke={INK} strokeWidth="1.2" />
              <circle cx="25" cy="9" r="1.4" fill={INK} />
            </g>
            {/* Feet */}
            <path d="M56 122 L46 138 M216 122 L226 138" stroke="#D4A359" strokeWidth="8" strokeLinecap="round" />
          </g>
          {/* Floating soap bubble accents */}
          <circle cx="710" cy="250" r="10" fill="#FFFFFF" opacity="0.55" style={{ animation: 'bubbleRise 3.2s infinite' }} />
          <circle cx="745" cy="220" r="7" fill="#FFFFFF" opacity="0.55" style={{ animation: 'bubbleRise 2.7s 1s infinite' }} />
        </g>
      )}

      {/* Subtle night cozy overlay (lamps still glow brightly above) */}
      {isNight && (
        <rect x="0" y="0" width="1200" height="680" fill="#18223D" opacity="0.28" pointerEvents="none" />
      )}
    </g>
  );
};
