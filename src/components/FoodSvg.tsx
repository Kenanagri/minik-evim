import React from 'react';
import { FOOD_MAP } from '../game/catalogs';

interface FoodSvgProps {
  foodId: string;
  size?: number;
  bites?: number;
  className?: string;
}

const STROKE = '#4A3528';

export const FoodSvg: React.FC<FoodSvgProps> = ({ foodId, size = 46, bites = 0, className }) => {
  const f = FOOD_MAP[foodId];
  if (!f) return null;

  const renderShape = () => {
    switch (foodId) {
      case 'pizza':
        return (
          <g>
            <path d="M8 38 L24 8 L40 38 Q24 44 8 38 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M8 38 Q24 44 40 38 L42 42 Q24 48 6 42 Z" fill={f.accentColor} stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="20" cy="28" r="3.4" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.2" />
            <circle cx="29" cy="31" r="3.4" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.2" />
            <circle cx="24" cy="20" r="2.8" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.2" />
            <path d="M16 34 Q18 32 20 34" stroke="#69B578" strokeWidth="2" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'burger':
        return (
          <g>
            <rect x="8" y="31" width="32" height="8" rx="4" fill={f.color} stroke={STROKE} strokeWidth="2" />
            <rect x="6" y="25" width="36" height="7" rx="3" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.8" />
            <path d="M7 25 L14 29 L22 25 L30 29 L41 25" fill="#FFD166" stroke={STROKE} strokeWidth="1.2" />
            <path d="M6 23 Q12 19 18 23 Q24 19 30 23 Q36 19 42 23" fill="none" stroke={f.accentColor} strokeWidth="3.5" strokeLinecap="round" />
            <path d="M8 22 C8 10, 40 10, 40 22 Z" fill={f.color} stroke={STROKE} strokeWidth="2" />
            <ellipse cx="18" cy="15" rx="1.4" ry="0.9" fill="#FFF3D1" />
            <ellipse cx="25" cy="13" rx="1.4" ry="0.9" fill="#FFF3D1" />
            <ellipse cx="31" cy="16" rx="1.4" ry="0.9" fill="#FFF3D1" />
          </g>
        );
      case 'soup':
        return (
          <g>
            <path d="M7 22 Q7 40 24 40 Q41 40 41 22 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2.2" />
            <ellipse cx="24" cy="22" rx="17" ry="6" fill={f.color} stroke={STROKE} strokeWidth="2" />
            <circle cx="20" cy="21" r="2.2" fill={f.accentColor} />
            <circle cx="27" cy="23" r="1.8" fill={f.accentColor} />
            <path d="M18 14 Q16 10 19 7" stroke="#E2D5C5" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M27 13 Q25 9 28 6" stroke="#E2D5C5" strokeWidth="2" strokeLinecap="round" fill="none" />
            <path d="M35 20 L43 10" stroke="#9C6F4C" strokeWidth="3" strokeLinecap="round" />
          </g>
        );
      case 'sushi':
        return (
          <g>
            <rect x="6" y="30" width="36" height="8" rx="3" fill="#E8DFD3" stroke={STROKE} strokeWidth="2" />
            <rect x="11" y="18" width="26" height="14" rx="5" fill={f.color} stroke={STROKE} strokeWidth="2" />
            <rect x="11" y="14" width="26" height="9" rx="4" fill={f.accentColor} stroke={STROKE} strokeWidth="2" />
            <rect x="20" y="14" width="8" height="18" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.4" />
            <path d="M14 17 Q17 15 19 18" stroke="#FFE3DF" strokeWidth="1.6" strokeLinecap="round" fill="none" />
          </g>
        );
      case 'ramen':
        return (
          <g>
            <path d="M6 21 Q6 41 24 41 Q42 41 42 21 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2.2" />
            <ellipse cx="24" cy="21" rx="18" ry="6" fill={f.color} stroke={STROKE} strokeWidth="2" />
            <path d="M12 21 Q18 17 24 21 Q30 17 36 21" stroke="#E5A23A" strokeWidth="2.4" fill="none" />
            <ellipse cx="30" cy="19" rx="5" ry="3.5" fill={f.accentColor} stroke={STROKE} strokeWidth="1.2" />
            <circle cx="30" cy="19" r="2" fill="#F6B93B" />
            <line x1="8" y1="15" x2="36" y2="8" stroke="#7A4F32" strokeWidth="2.4" strokeLinecap="round" />
            <line x1="11" y1="18" x2="39" y2="12" stroke="#9C6B43" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'taco':
        return (
          <g>
            <path d="M6 34 C6 12, 42 12, 42 34 Z" fill="#8C5332" stroke={STROKE} strokeWidth="2" />
            <path d="M9 28 Q16 20 24 26 Q32 19 39 27" fill="none" stroke={f.accentColor} strokeWidth="4.5" strokeLinecap="round" />
            <circle cx="18" cy="23" r="3" fill="#E85D5D" />
            <circle cx="30" cy="22" r="3" fill="#E85D5D" />
            <path d="M7 34 C7 18, 41 18, 41 34 Q24 38 7 34 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" />
            <circle cx="17" cy="30" r="1.1" fill="#C98A2E" />
            <circle cx="28" cy="29" r="1.1" fill="#C98A2E" />
          </g>
        );
      case 'fries':
        return (
          <g>
            <rect x="14" y="8" width="5" height="20" rx="2" fill={f.color} stroke={STROKE} strokeWidth="1.6" transform="rotate(-10 16 18)" />
            <rect x="20" y="6" width="5" height="22" rx="2" fill={f.accentColor} stroke={STROKE} strokeWidth="1.6" />
            <rect x="26" y="7" width="5" height="21" rx="2" fill={f.color} stroke={STROKE} strokeWidth="1.6" transform="rotate(8 28 18)" />
            <rect x="30" y="10" width="5" height="18" rx="2" fill={f.accentColor} stroke={STROKE} strokeWidth="1.6" transform="rotate(16 32 18)" />
            <path d="M11 22 L37 22 L33 41 Q24 43 15 41 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M19 30 Q24 34 29 30" stroke="#FFD166" strokeWidth="2.4" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'sandwich':
        return (
          <g>
            <path d="M7 33 L24 11 L41 33 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M8 31 L40 31" stroke={f.secondaryColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M10 34 L38 34" stroke={f.accentColor} strokeWidth="3" strokeLinecap="round" />
            <path d="M8 37 L40 37" stroke="#F4D35E" strokeWidth="3" strokeLinecap="round" />
            <rect x="7" y="37" width="34" height="5" rx="2" fill={f.color} stroke={STROKE} strokeWidth="2" />
          </g>
        );
      case 'pancake':
        return (
          <g>
            <ellipse cx="24" cy="36" rx="18" ry="6" fill="#FFFFFF" stroke={STROKE} strokeWidth="2" />
            <ellipse cx="24" cy="32" rx="14" ry="5" fill={f.color} stroke={STROKE} strokeWidth="1.8" />
            <ellipse cx="24" cy="26" rx="14" ry="5" fill={f.color} stroke={STROKE} strokeWidth="1.8" />
            <ellipse cx="24" cy="20" rx="14" ry="5" fill={f.color} stroke={STROKE} strokeWidth="1.8" />
            <path d="M15 20 Q24 25 33 20 Q32 27 29 25 Q26 30 23 24 Q19 29 17 23 Z" fill={f.secondaryColor} />
            <rect x="20" y="13" width="8" height="6" rx="1.5" fill={f.accentColor} stroke={STROKE} strokeWidth="1.4" />
          </g>
        );
      case 'croissant':
        return (
          <g>
            <path d="M7 33 Q10 14 24 14 Q38 14 41 33 Q34 26 24 29 Q14 26 7 33 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M16 17 Q17 25 15 29" stroke={f.accentColor} strokeWidth="1.8" fill="none" />
            <path d="M24 14 L24 29" stroke={f.accentColor} strokeWidth="1.8" fill="none" />
            <path d="M32 17 Q31 25 33 29" stroke={f.accentColor} strokeWidth="1.8" fill="none" />
            <ellipse cx="22" cy="19" rx="4" ry="1.8" fill={f.secondaryColor} opacity="0.65" />
          </g>
        );
      case 'eggtoast':
        return (
          <g>
            <path d="M10 17 Q10 10 18 11 L30 11 Q38 10 38 17 L37 38 Q24 41 11 38 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" />
            <rect x="13" y="15" width="22" height="21" rx="3" fill="#FBEBD2" />
            <path d="M15 27 C13 21, 21 17, 26 20 C32 18, 36 25, 32 31 C27 36, 17 34, 15 27 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.5" />
            <circle cx="24" cy="26" r="5.5" fill={f.accentColor} stroke={STROKE} strokeWidth="1.4" />
            <circle cx="22" cy="24" r="1.5" fill="#FFF7CC" />
          </g>
        );
      case 'salad':
        return (
          <g>
            <path d="M6 25 Q6 41 24 41 Q42 41 42 25 Z" fill="#FFFFFF" stroke={STROKE} strokeWidth="2.2" />
            <circle cx="15" cy="23" r="6" fill={f.color} stroke={STROKE} strokeWidth="1.6" />
            <circle cx="24" cy="19" r="7" fill="#82CC6E" stroke={STROKE} strokeWidth="1.6" />
            <circle cx="33" cy="23" r="6" fill={f.color} stroke={STROKE} strokeWidth="1.6" />
            <circle cx="19" cy="24" r="3.5" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.2" />
            <circle cx="29" cy="24" r="3" fill={f.accentColor} stroke={STROKE} strokeWidth="1.2" />
          </g>
        );
      case 'watermelon':
        return (
          <g>
            <path d="M6 21 A18 18 0 0 0 42 21 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M10 21 A14 14 0 0 0 38 21 Z" fill={f.color} stroke="#FFF6F0" strokeWidth="2" />
            <circle cx="18" cy="26" r="1.5" fill={f.accentColor} />
            <circle cx="24" cy="29" r="1.5" fill={f.accentColor} />
            <circle cx="30" cy="26" r="1.5" fill={f.accentColor} />
            <circle cx="24" cy="24" r="1.3" fill={f.accentColor} />
          </g>
        );
      case 'apple':
        return (
          <g>
            <path d="M24 14 Q24 8 27 7" stroke={f.accentColor} strokeWidth="2.6" strokeLinecap="round" fill="none" />
            <ellipse cx="30" cy="12" rx="6" ry="3.2" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.4" transform="rotate(-20 30 12)" />
            <path d="M24 16 C16 12, 8 19, 10 29 C12 38, 19 42, 24 39 C29 42, 36 38, 38 29 C40 19, 32 12, 24 16 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" />
            <ellipse cx="16" cy="24" rx="2.6" ry="5" fill="#FF9E9E" opacity="0.65" transform="rotate(15 16 24)" />
          </g>
        );
      case 'strawberry':
        return (
          <g>
            <path d="M14 16 C10 24, 15 39, 24 41 C33 39, 38 24, 34 16 C28 13, 20 13, 14 16 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" />
            <path d="M14 17 Q24 23 34 17 L30 12 L24 16 L18 12 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.6" strokeLinejoin="round" />
            <circle cx="19" cy="25" r="1.3" fill={f.accentColor} />
            <circle cx="29" cy="25" r="1.3" fill={f.accentColor} />
            <circle cx="24" cy="30" r="1.3" fill={f.accentColor} />
            <circle cx="21" cy="35" r="1.2" fill={f.accentColor} />
            <circle cx="27" cy="35" r="1.2" fill={f.accentColor} />
          </g>
        );
      case 'banana':
        return (
          <g>
            <path d="M12 35 C20 40, 36 34, 37 14 C37 11, 34 9, 32 12 C28 26, 20 30, 11 30 C8 30, 8 33, 12 35 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M33 11 L35 7" stroke={f.secondaryColor} strokeWidth="3" strokeLinecap="round" />
            <circle cx="10" cy="32" r="2" fill={f.secondaryColor} />
          </g>
        );
      case 'grapes':
        return (
          <g>
            <path d="M24 11 Q26 6 29 6" stroke="#6E4B31" strokeWidth="2.4" fill="none" strokeLinecap="round" />
            <ellipse cx="19" cy="11" rx="5" ry="3" fill={f.accentColor} stroke={STROKE} strokeWidth="1.3" transform="rotate(-18 19 11)" />
            <circle cx="17" cy="19" r="5" fill={f.color} stroke={STROKE} strokeWidth="1.6" />
            <circle cx="24" cy="19" r="5" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.6" />
            <circle cx="31" cy="19" r="5" fill={f.color} stroke={STROKE} strokeWidth="1.6" />
            <circle cx="20" cy="27" r="5" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.6" />
            <circle cx="28" cy="27" r="5" fill={f.color} stroke={STROKE} strokeWidth="1.6" />
            <circle cx="24" cy="35" r="5" fill={f.color} stroke={STROKE} strokeWidth="1.6" />
          </g>
        );
      case 'orange':
        return (
          <g>
            <circle cx="24" cy="26" r="14" fill={f.color} stroke={STROKE} strokeWidth="2.2" />
            <ellipse cx="29" cy="11" rx="6" ry="3" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.4" transform="rotate(-18 29 11)" />
            <ellipse cx="18" cy="20" rx="3" ry="5" fill={f.accentColor} opacity="0.55" transform="rotate(25 18 20)" />
            <circle cx="29" cy="29" r="1.2" fill="#D9731A" />
            <circle cx="32" cy="24" r="1" fill="#D9731A" />
          </g>
        );
      case 'cake':
        return (
          <g>
            <ellipse cx="24" cy="39" rx="18" ry="5" fill="#FFFFFF" stroke={STROKE} strokeWidth="1.8" />
            <path d="M9 36 L39 36 L39 20 L11 16 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M10 28 L39 29" stroke={f.secondaryColor} strokeWidth="4" />
            <path d="M11 16 L39 20 L39 14 L22 9 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
            <circle cx="25" cy="12" r="4" fill={f.accentColor} stroke={STROKE} strokeWidth="1.5" />
            <path d="M25 8 Q27 5 29 6" stroke="#5EB86E" strokeWidth="2" fill="none" strokeLinecap="round" />
          </g>
        );
      case 'icecream':
        return (
          <g>
            <path d="M16 24 L24 44 L32 24 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
            <path d="M19 30 L29 30 M21 36 L27 36" stroke="#A87442" strokeWidth="1.4" />
            <circle cx="24" cy="19" r="9.5" fill={f.accentColor} stroke={STROKE} strokeWidth="2" />
            <circle cx="24" cy="12" r="8" fill={f.color} stroke={STROKE} strokeWidth="2" />
            <circle cx="24" cy="5.5" r="2.6" fill="#E63946" stroke={STROKE} strokeWidth="1.3" />
          </g>
        );
      case 'donut':
        return (
          <g>
            <circle cx="24" cy="24" r="16" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2.2" />
            <path d="M9 22 C9 12, 39 12, 39 22 C37 26, 33 24, 30 27 C26 24, 21 28, 17 24 C13 27, 10 24, 9 22 Z" fill={f.color} stroke={STROKE} strokeWidth="1.8" />
            <circle cx="24" cy="24" r="5.5" fill="#FFF5E8" stroke={STROKE} strokeWidth="2" />
            <line x1="16" y1="15" x2="19" y2="17" stroke={f.accentColor} strokeWidth="2" strokeLinecap="round" />
            <line x1="29" y1="14" x2="31" y2="17" stroke="#7CC6FE" strokeWidth="2" strokeLinecap="round" />
            <line x1="24" y1="12" x2="26" y2="13" stroke="#FFFFFF" strokeWidth="2" strokeLinecap="round" />
          </g>
        );
      case 'cupcake':
        return (
          <g>
            <path d="M13 25 L35 25 L32 41 Q24 43 16 41 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <path d="M20 26 L21 41 M28 26 L27 41" stroke="#C87544" strokeWidth="1.4" />
            <path d="M11 25 C10 15, 38 15, 37 25 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" />
            <path d="M16 17 C16 10, 32 10, 32 17 Z" fill={f.color} stroke={STROKE} strokeWidth="1.8" />
            <circle cx="24" cy="9" r="3" fill={f.accentColor} stroke={STROKE} strokeWidth="1.4" />
          </g>
        );
      case 'cookie':
        return (
          <g>
            <circle cx="24" cy="24" r="15" fill={f.color} stroke={STROKE} strokeWidth="2.2" />
            <circle cx="18" cy="18" r="2.6" fill={f.secondaryColor} />
            <circle cx="29" cy="19" r="2.4" fill={f.secondaryColor} />
            <circle cx="22" cy="27" r="2.8" fill={f.secondaryColor} />
            <circle cx="31" cy="29" r="2.1" fill={f.secondaryColor} />
            <circle cx="16" cy="29" r="1.9" fill={f.secondaryColor} />
          </g>
        );
      case 'milk':
        return (
          <g>
            <rect x="13" y="13" width="22" height="29" rx="2" fill={f.color} stroke={STROKE} strokeWidth="2.2" />
            <path d="M13 13 L18 7 L30 7 L35 13 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2" strokeLinejoin="round" />
            <rect x="13" y="24" width="22" height="10" fill={f.secondaryColor} />
            <circle cx="24" cy="29" r="3" fill="#FFFFFF" />
          </g>
        );
      case 'juice':
      case 'lemonade':
      case 'smoothie':
        return (
          <g>
            <line x1="27" y1="6" x2="23" y2="22" stroke="#E85D75" strokeWidth="3" strokeLinecap="round" />
            <path d="M13 14 L35 14 L32 41 Q24 43 16 41 Z" fill={f.color} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <ellipse cx="24" cy="14" rx="11" ry="3.2" fill={f.secondaryColor} stroke={STROKE} strokeWidth="1.8" />
            <circle cx="34" cy="13" r="5" fill={f.accentColor} stroke={STROKE} strokeWidth="1.6" />
          </g>
        );
      case 'hotchoco':
      case 'coffee':
        return (
          <g>
            <path d="M34 22 C42 22, 42 34, 34 34" fill="none" stroke={f.secondaryColor} strokeWidth="4" strokeLinecap="round" />
            <path d="M10 18 L35 18 L33 38 Q22.5 42 12 38 Z" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2.2" strokeLinejoin="round" />
            <ellipse cx="22.5" cy="18" rx="12.5" ry="3.6" fill={f.color} stroke={STROKE} strokeWidth="1.8" />
            <path d="M18 13 Q16 9 19 6 M26 12 Q24 8 27 5" stroke="#D5C8BC" strokeWidth="2" fill="none" strokeLinecap="round" />
            {foodId === 'hotchoco' && (
              <>
                <rect x="17" y="15" width="4" height="3.5" rx="1" fill="#FFFFFF" />
                <rect x="23" y="16" width="4" height="3.5" rx="1" fill="#FFFFFF" />
              </>
            )}
          </g>
        );
      case 'tea':
        return (
          <g>
            <ellipse cx="24" cy="39" rx="16" ry="4" fill={f.secondaryColor} stroke={STROKE} strokeWidth="2" />
            <path d="M16 14 C16 20, 11 26, 13 33 Q24 41 35 33 C37 26, 32 20, 32 14 Z" fill={f.color} stroke={STROKE} strokeWidth="2" />
            <ellipse cx="24" cy="14" rx="8" ry="2.4" fill="#E87A5F" stroke={STROKE} strokeWidth="1.6" />
            <path d="M22 10 Q20 6 23 3" stroke="#D8CBC0" strokeWidth="1.8" fill="none" strokeLinecap="round" />
          </g>
        );
      default:
        return <circle cx="24" cy="24" r="14" fill={f.color} stroke={STROKE} strokeWidth="2" />;
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 48 48"
      className={className}
      style={{ overflow: 'visible' }}
      aria-label={f.name}
    >
      <g opacity={bites >= 2 ? 0.6 : 1} transform={bites >= 1 ? 'scale(0.88)' : undefined} style={{ transformOrigin: '24px 28px' }}>
        {renderShape()}
        {bites >= 1 && (
          <circle cx="34" cy="20" r="6" fill="#FFF5E8" opacity="0.88" />
        )}
      </g>
    </svg>
  );
};
