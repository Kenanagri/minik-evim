import React from 'react';
import { CLOTHING_MAP } from '../game/catalogs';
import type { CharacterState, ClothingItem } from '../game/types';
import { FoodSvg } from './FoodSvg';

const INK = '#4A3528';

interface CharacterSvgProps {
  character: CharacterState;
  size?: number;
  isSelected?: boolean;
  onFoodClick?: () => void;
}

/* Crisp standalone thumbnail renderer for wardrobe items */
export const ClothingThumbSvg: React.FC<{ item: ClothingItem; size?: number }> = ({
  item,
  size = 48,
}) => {
  const { category, color, secondaryColor, accentColor, pattern, styleVariant } = item;
  return (
    <svg width={size} height={size} viewBox="0 0 64 64" aria-label={item.name}>
      {category === 'dress' && (
        <g>
          <path d="M22 14 L42 14 L46 28 L54 54 Q32 60 10 54 L18 28 Z" fill={color} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <path d="M18 28 L46 28 L46 33 L18 33 Z" fill={secondaryColor} />
          {pattern === 'dot' && (
            <>
              <circle cx="25" cy="43" r="3" fill={secondaryColor} />
              <circle cx="38" cy="46" r="3" fill={secondaryColor} />
              <circle cx="32" cy="39" r="2.5" fill={secondaryColor} />
            </>
          )}
          {pattern === 'star' && <text x="32" y="48" textAnchor="middle" fill={accentColor || '#FFD166'} fontSize="16">★</text>}
          {pattern === 'heart' && <text x="32" y="48" textAnchor="middle" fill={accentColor || '#E6396A'} fontSize="16">♥</text>}
          {pattern === 'stripe' && (
            <path d="M15 41 L49 41 M13 49 L51 49" stroke={secondaryColor} strokeWidth="3.5" />
          )}
          {pattern === 'floral' && <circle cx="32" cy="44" r="5" fill={secondaryColor} stroke={accentColor || '#7CB518'} strokeWidth="2" />}
        </g>
      )}
      {category === 'top' && (
        <g>
          <path d="M20 14 L10 24 L17 32 L20 27 L20 52 L44 52 L44 27 L47 32 L54 24 L44 14 Q32 20 20 14 Z" fill={color} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          {pattern === 'stripe' && <path d="M20 30 L44 30 M20 40 L44 40" stroke={secondaryColor} strokeWidth="4" />}
          {pattern === 'heart' && <text x="32" y="40" textAnchor="middle" fill={secondaryColor} fontSize="15">♥</text>}
          {pattern === 'star' && <text x="32" y="40" textAnchor="middle" fill={secondaryColor} fontSize="15">★</text>}
          {pattern === 'dot' && (
            <>
              <circle cx="27" cy="33" r="2.5" fill={secondaryColor} />
              <circle cx="37" cy="39" r="2.5" fill={secondaryColor} />
            </>
          )}
        </g>
      )}
      {category === 'pants' && (
        <g>
          <path d="M18 12 L46 12 L48 54 L35 54 L32 30 L29 54 L16 54 Z" fill={color} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="18" y1="20" x2="46" y2="20" stroke={secondaryColor} strokeWidth="2.5" />
        </g>
      )}
      {category === 'skirt' && (
        <g>
          <path d="M19 16 L45 16 L54 50 Q32 56 10 50 Z" fill={color} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="19" y="14" width="26" height="6" rx="2" fill={secondaryColor} stroke={INK} strokeWidth="1.8" />
          {pattern === 'plaid' && (
            <path d="M25 20 L22 50 M39 20 L42 50 M15 36 L49 36" stroke={secondaryColor} strokeWidth="2.5" opacity="0.6" />
          )}
        </g>
      )}
      {category === 'pajama' && (
        <g>
          <path d="M20 12 L10 24 L17 30 L20 26 L18 54 L30 54 L32 42 L34 54 L46 54 L44 26 L47 30 L54 24 L44 12 Q32 18 20 12 Z" fill={color} stroke={INK} strokeWidth="2.3" strokeLinejoin="round" />
          <circle cx="28" cy="30" r="3" fill={secondaryColor} />
          <circle cx="38" cy="38" r="2.6" fill={secondaryColor} />
          <circle cx="26" cy="44" r="2.4" fill={secondaryColor} />
        </g>
      )}
      {category === 'coat' && (
        <g>
          <path d="M18 12 L8 26 L16 32 L19 27 L16 54 L48 54 L45 27 L48 32 L56 26 L46 12 Q32 18 18 12 Z" fill={color} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <line x1="32" y1="16" x2="32" y2="54" stroke={secondaryColor} strokeWidth="2.4" />
          <circle cx="27" cy="28" r="2" fill={secondaryColor} />
          <circle cx="27" cy="38" r="2" fill={secondaryColor} />
        </g>
      )}
      {category === 'shoes' && (
        <g>
          <path d="M10 38 Q12 24 22 24 L28 32 Q42 32 54 38 L54 46 L10 46 Z" fill={color} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          <rect x="10" y="42" width="44" height="6" rx="2.5" fill={secondaryColor} stroke={INK} strokeWidth="1.6" />
        </g>
      )}
      {category === 'hat' && (
        <g>
          {styleVariant === 3 ? (
            <path d="M12 44 L16 20 L26 32 L32 16 L38 32 L48 20 L52 44 Z" fill={color} stroke={INK} strokeWidth="2.4" strokeLinejoin="round" />
          ) : styleVariant === 1 ? (
            <>
              <ellipse cx="32" cy="42" rx="26" ry="7" fill={color} stroke={INK} strokeWidth="2.2" />
              <path d="M16 40 C16 18, 48 18, 48 40 Z" fill={color} stroke={INK} strokeWidth="2.2" />
              <rect x="16" y="34" width="32" height="5" fill={secondaryColor} />
            </>
          ) : styleVariant === 6 ? (
            <>
              <path d="M14 40 C14 24, 50 24, 50 40" fill="none" stroke={color} strokeWidth="6" strokeLinecap="round" />
              <ellipse cx="22" cy="28" rx="9" ry="5" fill={secondaryColor} stroke={INK} strokeWidth="1.8" transform="rotate(-20 22 28)" />
              <ellipse cx="42" cy="28" rx="9" ry="5" fill={secondaryColor} stroke={INK} strokeWidth="1.8" transform="rotate(20 42 28)" />
            </>
          ) : (
            <>
              <path d="M12 42 C12 18, 52 18, 52 42 Z" fill={color} stroke={INK} strokeWidth="2.4" />
              <rect x="10" y="38" width="44" height="7" rx="3.5" fill={secondaryColor} stroke={INK} strokeWidth="1.8" />
              <circle cx="32" cy="18" r="5" fill={secondaryColor} stroke={INK} strokeWidth="1.8" />
            </>
          )}
        </g>
      )}
      {category === 'glasses' && (
        <g>
          <circle cx="20" cy="34" r="11" fill={secondaryColor} fillOpacity="0.65" stroke={color} strokeWidth="3.6" />
          <circle cx="44" cy="34" r="11" fill={secondaryColor} fillOpacity="0.65" stroke={color} strokeWidth="3.6" />
          <line x1="31" y1="34" x2="33" y2="34" stroke={color} strokeWidth="3.6" />
        </g>
      )}
      {category === 'bag' && (
        <g>
          <path d="M22 26 C22 10, 42 10, 42 26" fill="none" stroke={secondaryColor} strokeWidth="3.5" />
          <rect x="14" y="24" width="36" height="28" rx="10" fill={color} stroke={INK} strokeWidth="2.4" />
          <path d="M14 34 Q32 42 50 34" fill="none" stroke={secondaryColor} strokeWidth="2.6" />
          <circle cx="32" cy="38" r="3" fill="#FFD166" stroke={INK} strokeWidth="1.2" />
        </g>
      )}
      {category === 'jewelry' && (
        <g>
          <path d="M14 18 Q32 46 50 18" fill="none" stroke={color} strokeWidth="3.5" strokeLinecap="round" />
          <circle cx="32" cy="40" r="8" fill={secondaryColor} stroke={INK} strokeWidth="2" />
          <circle cx="32" cy="40" r="3" fill={color} />
        </g>
      )}
    </svg>
  );
};

export const CharacterSvg: React.FC<CharacterSvgProps> = ({
  character,
  size = 190,
  isSelected = false,
  onFoodClick,
}) => {
  const { appearance, outfit, pose, facing, heldFoodId, eatBites, isEating } = character;
  const { skin, hairStyle, hairColor, eyeStyle, eyeColor, mouthStyle, blush } = appearance;

  const dress = outfit.dress ? CLOTHING_MAP[outfit.dress] : null;
  const top = outfit.top ? CLOTHING_MAP[outfit.top] : null;
  const pants = outfit.pants ? CLOTHING_MAP[outfit.pants] : null;
  const skirt = outfit.skirt ? CLOTHING_MAP[outfit.skirt] : null;
  const pajama = outfit.pajama ? CLOTHING_MAP[outfit.pajama] : null;
  const coat = outfit.coat ? CLOTHING_MAP[outfit.coat] : null;
  const shoes = outfit.shoes ? CLOTHING_MAP[outfit.shoes] : null;
  const hat = outfit.hat ? CLOTHING_MAP[outfit.hat] : null;
  const glasses = outfit.glasses ? CLOTHING_MAP[outfit.glasses] : null;
  const bag = outfit.bag ? CLOTHING_MAP[outfit.bag] : null;
  const jewelry = outfit.jewelry ? CLOTHING_MAP[outfit.jewelry] : null;

  const isSleeping = pose === 'sleep';
  const isSitting = pose === 'sit';
  const isWalking = pose === 'walk';

  /* Back Hair Layer */
  const renderBackHair = () => {
    switch (hairStyle) {
      case 0: // Küt Saç
        return <path d="M24 54 C20 18, 96 18, 92 54 L94 82 Q58 92 22 82 Z" fill={hairColor} stroke={INK} strokeWidth="2.4" />;
      case 1: // At Kuyruğu
        return (
          <g>
            <path d="M78 44 C104 42, 108 76, 94 92 C86 80, 84 62, 74 52 Z" fill={hairColor} stroke={INK} strokeWidth="2.2" />
            <circle cx="80" cy="48" r="5" fill="#F2849E" stroke={INK} strokeWidth="1.5" />
          </g>
        );
      case 2: // Çift Topuz
        return (
          <g>
            <circle cx="28" cy="28" r="14" fill={hairColor} stroke={INK} strokeWidth="2.2" />
            <circle cx="88" cy="28" r="14" fill={hairColor} stroke={INK} strokeWidth="2.2" />
            <circle cx="34" cy="36" r="4" fill="#F2849E" stroke={INK} strokeWidth="1.2" />
            <circle cx="82" cy="36" r="4" fill="#F2849E" stroke={INK} strokeWidth="1.2" />
          </g>
        );
      case 3: // Dalgalı Uzun
        return <path d="M22 48 C18 14, 98 14, 94 48 C98 76, 98 102, 86 114 Q58 122 30 114 C18 102, 18 76, 22 48 Z" fill={hairColor} stroke={INK} strokeWidth="2.4" />;
      case 5: // Kıvırcık Afro
        return (
          <g>
            <circle cx="30" cy="38" r="16" fill={hairColor} stroke={INK} strokeWidth="2" />
            <circle cx="86" cy="38" r="16" fill={hairColor} stroke={INK} strokeWidth="2" />
            <circle cx="42" cy="22" r="16" fill={hairColor} stroke={INK} strokeWidth="2" />
            <circle cx="74" cy="22" r="16" fill={hairColor} stroke={INK} strokeWidth="2" />
            <circle cx="58" cy="18" r="18" fill={hairColor} stroke={INK} strokeWidth="2" />
          </g>
        );
      case 6: // Örgülü İkili
        return (
          <g>
            <path d="M22 54 Q14 78 24 102" stroke={hairColor} strokeWidth="14" strokeLinecap="round" fill="none" />
            <path d="M94 54 Q102 78 92 102" stroke={hairColor} strokeWidth="14" strokeLinecap="round" fill="none" />
            <circle cx="24" cy="98" r="4.5" fill="#F2849E" stroke={INK} strokeWidth="1.3" />
            <circle cx="92" cy="98" r="4.5" fill="#F2849E" stroke={INK} strokeWidth="1.3" />
          </g>
        );
      case 9: // Yarım Toplu
        return (
          <g>
            <path d="M24 52 C20 20, 96 20, 92 52 L92 98 Q58 106 24 98 Z" fill={hairColor} stroke={INK} strokeWidth="2.2" />
            <circle cx="58" cy="20" r="11" fill={hairColor} stroke={INK} strokeWidth="2" />
          </g>
        );
      default:
        return null;
    }
  };

  /* Front Hair Bangs */
  const renderFrontHair = () => {
    switch (hairStyle) {
      case 4: // Kısa Dalgalı
        return (
          <path
            d="M25 50 C25 18, 91 18, 91 50 C86 38, 76 34, 68 42 C60 32, 48 34, 42 44 C34 38, 28 42, 25 50 Z"
            fill={hairColor}
            stroke={INK}
            strokeWidth="2.2"
          />
        );
      case 8: // Dikenli Kısa
        return (
          <path
            d="M25 50 C24 22, 42 12, 52 24 L58 11 L68 23 C80 14, 93 24, 91 50 C82 36, 68 38, 58 34 C46 38, 34 36, 25 50 Z"
            fill={hairColor}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        );
      default: // Soft rounded bangs
        return (
          <path
            d="M24 52 C24 18, 92 18, 92 52 C84 36, 72 34, 65 44 C59 34, 52 34, 45 44 C38 35, 29 38, 24 52 Z"
            fill={hairColor}
            stroke={INK}
            strokeWidth="2.2"
            strokeLinejoin="round"
          />
        );
    }
  };

  /* Eyes */
  const renderEyes = () => {
    if (isSleeping) {
      return (
        <g>
          <path d="M39 58 Q45 64 51 58" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          <path d="M65 58 Q71 64 77 58" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
        </g>
      );
    }
    switch (eyeStyle) {
      case 1: // Mutlu
        return (
          <g>
            <path d="M39 58 Q45 50 51 58" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
            <path d="M65 58 Q71 50 77 58" stroke={INK} strokeWidth="3" fill="none" strokeLinecap="round" />
          </g>
        );
      case 2: // Kırpık
        return (
          <g>
            <circle cx="45" cy="57" r="5" fill={eyeColor} stroke={INK} strokeWidth="1.5" />
            <circle cx="46.5" cy="55.3" r="1.8" fill="#FFFFFF" />
            <path d="M65 57 Q71 52 77 57" stroke={INK} strokeWidth="2.8" fill="none" strokeLinecap="round" />
          </g>
        );
      case 3: // Yıldızlı
        return (
          <g>
            <circle cx="45" cy="57" r="5.6" fill={eyeColor} stroke={INK} strokeWidth="1.4" />
            <circle cx="71" cy="57" r="5.6" fill={eyeColor} stroke={INK} strokeWidth="1.4" />
            <text x="45" y="60.5" textAnchor="middle" fill="#FFE066" fontSize="8">★</text>
            <text x="71" y="60.5" textAnchor="middle" fill="#FFE066" fontSize="8">★</text>
          </g>
        );
      case 4: // Uykulu
        return (
          <g>
            <path d="M39 56 L51 56 A6 5.5 0 0 1 39 56 Z" fill={eyeColor} stroke={INK} strokeWidth="1.6" />
            <path d="M65 56 L77 56 A6 5.5 0 0 1 65 56 Z" fill={eyeColor} stroke={INK} strokeWidth="1.6" />
          </g>
        );
      case 6: // Kedi Göz
        return (
          <g>
            <ellipse cx="45" cy="57" rx="5.2" ry="5.6" fill={eyeColor} stroke={INK} strokeWidth="1.6" />
            <path d="M40 53 L36 50" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <ellipse cx="71" cy="57" rx="5.2" ry="5.6" fill={eyeColor} stroke={INK} strokeWidth="1.6" />
            <path d="M76 53 L80 50" stroke={INK} strokeWidth="2" strokeLinecap="round" />
            <circle cx="46.5" cy="55" r="1.7" fill="#FFFFFF" />
            <circle cx="72.5" cy="55" r="1.7" fill="#FFFFFF" />
          </g>
        );
      case 7: // Büyük Parlak
        return (
          <g>
            <ellipse cx="45" cy="56" rx="6.2" ry="7" fill={eyeColor} stroke={INK} strokeWidth="1.8" />
            <ellipse cx="71" cy="56" rx="6.2" ry="7" fill={eyeColor} stroke={INK} strokeWidth="1.8" />
            <circle cx="47" cy="53.5" r="2.5" fill="#FFFFFF" />
            <circle cx="73" cy="53.5" r="2.5" fill="#FFFFFF" />
            <circle cx="43.5" cy="59" r="1.2" fill="#FFFFFF" />
            <circle cx="69.5" cy="59" r="1.2" fill="#FFFFFF" />
          </g>
        );
      default: // Parlak / Sevimli
        return (
          <g>
            <ellipse cx="45" cy="57" rx="5" ry="5.6" fill={eyeColor} stroke={INK} strokeWidth="1.6" />
            <ellipse cx="71" cy="57" rx="5" ry="5.6" fill={eyeColor} stroke={INK} strokeWidth="1.6" />
            <circle cx="46.6" cy="54.8" r="2" fill="#FFFFFF" />
            <circle cx="72.6" cy="54.8" r="2" fill="#FFFFFF" />
          </g>
        );
    }
  };

  /* Mouth */
  const renderMouth = () => {
    if (isEating) {
      return <ellipse cx="58" cy="70" rx="5.5" ry="4.5" fill="#D96B78" stroke={INK} strokeWidth="1.8" />;
    }
    if (isSleeping) {
      return <circle cx="58" cy="71" r="2.6" fill="#E88B99" stroke={INK} strokeWidth="1.4" />;
    }
    switch (mouthStyle) {
      case 1: // Geniş Gülüş
        return <path d="M49 67 Q58 78 67 67 Z" fill="#E86A7D" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />;
      case 2: // Şaşkın
        return <circle cx="58" cy="70" r="3.6" fill="#E86A7D" stroke={INK} strokeWidth="1.8" />;
      case 3: // Kedi Ağzı
        return <path d="M51 69 Q54.5 73 58 69 Q61.5 73 65 69" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />;
      case 4: // Öpücük
        return <path d="M55 68 Q59 70 55 72 Q59 74 55 75" stroke="#E06377" strokeWidth="2" fill="none" strokeLinecap="round" />;
      case 5: // Dil Çıkar
        return (
          <g>
            <path d="M51 68 Q58 73 65 68" stroke={INK} strokeWidth="2" fill="none" strokeLinecap="round" />
            <path d="M55 70 Q58 76 61 70 Z" fill="#F27488" stroke={INK} strokeWidth="1.2" />
          </g>
        );
      case 6: // Düz
        return <line x1="53" y1="70" x2="63" y2="70" stroke={INK} strokeWidth="2.2" strokeLinecap="round" />;
      case 7: // Neşeli
        return <path d="M50 67 Q58 76 66 67" stroke={INK} strokeWidth="2.4" fill="none" strokeLinecap="round" />;
      default:
        return <path d="M52 68 Q58 73.5 64 68" stroke={INK} strokeWidth="2.2" fill="none" strokeLinecap="round" />;
    }
  };

  /* Hat Layer */
  const renderHat = () => {
    if (!hat) return null;
    switch (hat.styleVariant) {
      case 1: // Güneş Hasırı
        return (
          <g>
            <ellipse cx="58" cy="27" rx="44" ry="8" fill={hat.color} stroke={INK} strokeWidth="2.2" />
            <path d="M30 27 C30 2, 86 2, 86 27 Z" fill={hat.color} stroke={INK} strokeWidth="2.2" />
            <rect x="30" y="20" width="56" height="6" fill={hat.secondaryColor} />
          </g>
        );
      case 2: // Mavi Kep
        return (
          <g>
            <path d="M26 32 C26 6, 90 6, 90 32 Z" fill={hat.color} stroke={INK} strokeWidth="2.2" />
            <path d="M54 30 L99 30 Q98 37 54 37 Z" fill={hat.secondaryColor} stroke={INK} strokeWidth="2" />
          </g>
        );
      case 3: // Altın Taç
        return (
          <g>
            <path d="M34 26 L38 6 L49 18 L58 2 L67 18 L78 6 L82 26 Z" fill={hat.color} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <circle cx="58" cy="18" r="3" fill={hat.secondaryColor} />
          </g>
        );
      case 5: // Kedi Kulaklı
        return (
          <g>
            <path d="M30 30 L28 10 L46 21 Z" fill={hat.color} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M86 30 L88 10 L70 21 Z" fill={hat.color} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
            <path d="M34 26 L33 16 L42 22 Z" fill={hat.secondaryColor} />
            <path d="M82 26 L83 16 L74 22 Z" fill={hat.secondaryColor} />
            <path d="M26 32 C28 18, 88 18, 90 32" fill="none" stroke={hat.color} strokeWidth="6" strokeLinecap="round" />
          </g>
        );
      case 6: // Fiyonk Bant
        return (
          <g>
            <path d="M26 34 C30 22, 86 22, 90 34" fill="none" stroke={hat.color} strokeWidth="6" strokeLinecap="round" />
            <ellipse cx="44" cy="21" rx="11" ry="6" fill={hat.secondaryColor} stroke={INK} strokeWidth="1.8" transform="rotate(-18 44 21)" />
            <ellipse cx="72" cy="21" rx="11" ry="6" fill={hat.secondaryColor} stroke={INK} strokeWidth="1.8" transform="rotate(18 72 21)" />
            <circle cx="58" cy="23" r="4.5" fill={hat.color} stroke={INK} strokeWidth="1.6" />
          </g>
        );
      default: // Bere / Ponpon
        return (
          <g>
            <path d="M24 34 C24 6, 92 6, 92 34 Z" fill={hat.color} stroke={INK} strokeWidth="2.2" />
            <rect x="22" y="29" width="72" height="9" rx="4.5" fill={hat.secondaryColor} stroke={INK} strokeWidth="2" />
            <circle cx="58" cy="8" r="6" fill={hat.secondaryColor} stroke={INK} strokeWidth="1.8" />
          </g>
        );
    }
  };

  /* Glasses Layer */
  const renderGlasses = () => {
    if (!glasses || isSleeping) return null;
    return (
      <g>
        <line x1="54" y1="57" x2="62" y2="57" stroke={glasses.color} strokeWidth="3" />
        <line x1="25" y1="55" x2="36" y2="56" stroke={glasses.color} strokeWidth="2.2" />
        <line x1="80" y1="56" x2="91" y2="55" stroke={glasses.color} strokeWidth="2.2" />
        {glasses.styleVariant === 1 ? (
          <>
            <path d="M36 53 C36 47, 45 48, 45 54 C45 48, 54 47, 54 53 C54 61, 45 65, 45 65 C45 65, 36 61, 36 53 Z" fill={glasses.secondaryColor} fillOpacity="0.65" stroke={glasses.color} strokeWidth="2.4" />
            <path d="M62 53 C62 47, 71 48, 71 54 C71 48, 80 47, 80 53 C80 61, 71 65, 71 65 C71 65, 62 61, 62 53 Z" fill={glasses.secondaryColor} fillOpacity="0.65" stroke={glasses.color} strokeWidth="2.4" />
          </>
        ) : glasses.styleVariant === 2 || glasses.styleVariant === 4 ? (
          <>
            <rect x="35" y="49" width="20" height="14" rx={glasses.styleVariant === 4 ? 2 : 5} fill={glasses.secondaryColor} fillOpacity="0.8" stroke={glasses.color} strokeWidth="2.6" />
            <rect x="61" y="49" width="20" height="14" rx={glasses.styleVariant === 4 ? 2 : 5} fill={glasses.secondaryColor} fillOpacity="0.8" stroke={glasses.color} strokeWidth="2.6" />
          </>
        ) : (
          <>
            <circle cx="45" cy="57" r="9.5" fill={glasses.secondaryColor} fillOpacity="0.48" stroke={glasses.color} strokeWidth="2.8" />
            <circle cx="71" cy="57" r="9.5" fill={glasses.secondaryColor} fillOpacity="0.48" stroke={glasses.color} strokeWidth="2.8" />
          </>
        )}
      </g>
    );
  };

  return (
    <svg
      width={size}
      height={size * 1.38}
      viewBox="0 0 116 168"
      style={{ overflow: 'visible' }}
      aria-label={character.name}
    >
      {/* Subtle selection ring underneath active doll */}
      {isSelected && !isSleeping && (
        <ellipse cx="58" cy="156" rx="32" ry="9" fill="#FF9F43" opacity="0.28" stroke="#E07A5F" strokeWidth="2.2" />
      )}
      {!isSleeping && <ellipse cx="58" cy="156" rx="26" ry="6.5" fill={INK} opacity="0.14" />}

      <g
        transform={
          isSleeping
            ? 'translate(22, 134) rotate(-86) scale(0.92)'
            : facing === -1
              ? 'translate(116 0) scale(-1 1)'
              : undefined
        }
        style={{
          transformOrigin: isSleeping ? undefined : '58px 152px',
          animation: isWalking ? 'petBob 0.36s ease-in-out infinite' : undefined,
        }}
      >
        {/* Back Hair */}
        {renderBackHair()}

        {/* Legs & Shoes */}
        <g transform={isSitting ? 'translate(0, -10)' : undefined}>
          {/* Left & right legs */}
          <rect x="40" y="118" width="14" height={isSitting ? 22 : 34} rx="6.5" fill={pajama ? pajama.color : pants ? pants.color : skin} stroke={INK} strokeWidth="2.2" />
          <rect x="62" y="118" width="14" height={isSitting ? 22 : 34} rx="6.5" fill={pajama ? pajama.color : pants ? pants.color : skin} stroke={INK} strokeWidth="2.2" />
          {shoes && (
            <>
              <ellipse cx="47" cy={isSitting ? 140 : 151} rx="10.5" ry="6.5" fill={shoes.color} stroke={INK} strokeWidth="2.2" />
              <ellipse cx="69" cy={isSitting ? 140 : 151} rx="10.5" ry="6.5" fill={shoes.color} stroke={INK} strokeWidth="2.2" />
              <path d={`M37 ${isSitting ? 142 : 153} L57 ${isSitting ? 142 : 153}`} stroke={shoes.secondaryColor} strokeWidth="2.6" strokeLinecap="round" />
              <path d={`M59 ${isSitting ? 142 : 153} L79 ${isSitting ? 142 : 153}`} stroke={shoes.secondaryColor} strokeWidth="2.6" strokeLinecap="round" />
            </>
          )}
        </g>

        {/* Torso & Base Skin */}
        <rect x="34" y="84" width="48" height="42" rx="14" fill={skin} stroke={INK} strokeWidth="2.2" />

        {/* Arms */}
        <rect x="21" y="87" width="14" height="32" rx="7" fill={pajama ? pajama.color : coat ? coat.color : top ? top.color : dress ? dress.color : skin} stroke={INK} strokeWidth="2.2" transform="rotate(14 28 96)" />
        <circle cx="24" cy="116" r="6" fill={skin} stroke={INK} strokeWidth="2" />
        <rect
          x="81"
          y="87"
          width="14"
          height="32"
          rx="7"
          fill={pajama ? pajama.color : coat ? coat.color : top ? top.color : dress ? dress.color : skin}
          stroke={INK}
          strokeWidth="2.2"
          transform={heldFoodId ? 'rotate(-55 88 94)' : 'rotate(-14 88 96)'}
        />
        <circle cx={heldFoodId ? 105 : 92} cy={heldFoodId ? 102 : 116} r="6" fill={skin} stroke={INK} strokeWidth="2" />

        {/* Pajama layer */}
        {pajama && (
          <g>
            <rect x="33" y="84" width="50" height="44" rx="12" fill={pajama.color} stroke={INK} strokeWidth="2.2" />
            <circle cx="47" cy="99" r="3.5" fill={pajama.secondaryColor} />
            <circle cx="67" cy="109" r="3.2" fill={pajama.secondaryColor} />
            <circle cx="54" cy="116" r="2.8" fill={pajama.secondaryColor} />
          </g>
        )}

        {/* Pants waist band */}
        {!pajama && !dress && pants && (
          <rect x="35" y="114" width="46" height="14" rx="4" fill={pants.color} stroke={INK} strokeWidth="2" />
        )}

        {/* Skirt */}
        {!pajama && !dress && skirt && (
          <g>
            <path d="M35 110 L81 110 L90 135 Q58 143 26 135 Z" fill={skirt.color} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="35" y="109" width="46" height="6" rx="2" fill={skirt.secondaryColor} stroke={INK} strokeWidth="1.5" />
            {skirt.pattern === 'plaid' && (
              <path d="M46 115 L44 136 M70 115 L72 136 M32 126 L84 126" stroke={skirt.secondaryColor} strokeWidth="2" opacity="0.65" />
            )}
          </g>
        )}

        {/* Top / Shirt */}
        {!pajama && !dress && top && (
          <g>
            <rect x="33" y="84" width="50" height="33" rx="10" fill={top.color} stroke={INK} strokeWidth="2.2" />
            {top.pattern === 'stripe' && (
              <path d="M34 96 L82 96 M34 106 L82 106" stroke={top.secondaryColor} strokeWidth="3.5" />
            )}
            {top.pattern === 'heart' && <text x="58" y="106" textAnchor="middle" fill={top.secondaryColor} fontSize="14">♥</text>}
            {top.pattern === 'star' && <text x="58" y="106" textAnchor="middle" fill={top.secondaryColor} fontSize="14">★</text>}
          </g>
        )}

        {/* Dress */}
        {!pajama && dress && (
          <g>
            <path d="M35 84 L81 84 L83 108 L93 137 Q58 146 23 137 L33 108 Z" fill={dress.color} stroke={INK} strokeWidth="2.2" strokeLinejoin="round" />
            <rect x="33" y="105" width="50" height="6" rx="3" fill={dress.secondaryColor} />
            {dress.pattern === 'dot' && (
              <>
                <circle cx="44" cy="123" r="3" fill={dress.secondaryColor} />
                <circle cx="58" cy="128" r="3" fill={dress.secondaryColor} />
                <circle cx="72" cy="122" r="3" fill={dress.secondaryColor} />
              </>
            )}
            {dress.pattern === 'star' && <text x="58" y="128" textAnchor="middle" fill={dress.accentColor || '#FFD166'} fontSize="16">★</text>}
            {dress.pattern === 'heart' && <text x="58" y="128" textAnchor="middle" fill={dress.accentColor || '#E6396A'} fontSize="16">♥</text>}
            {dress.pattern === 'stripe' && (
              <path d="M29 122 L87 122 M26 130 L90 130" stroke={dress.secondaryColor} strokeWidth="3.5" />
            )}
            {dress.pattern === 'plaid' && (
              <path d="M46 111 L43 137 M70 111 L73 137 M29 126 L87 126" stroke={dress.secondaryColor} strokeWidth="2" opacity="0.6" />
            )}
          </g>
        )}

        {/* Coat overlay */}
        {!pajama && coat && (
          <g>
            <path d="M31 84 L48 84 L48 134 L27 134 Z" fill={coat.color} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
            <path d="M68 84 L85 84 L89 134 L68 134 Z" fill={coat.color} stroke={INK} strokeWidth="2.1" strokeLinejoin="round" />
            <circle cx="42" cy="100" r="2.2" fill={coat.secondaryColor} />
            <circle cx="42" cy="112" r="2.2" fill={coat.secondaryColor} />
          </g>
        )}

        {/* Jewelry (Necklace / Bow) */}
        {jewelry && (
          <g>
            <path d="M44 85 Q58 97 72 85" fill="none" stroke={jewelry.color} strokeWidth="2.8" />
            <circle cx="58" cy="93" r="4" fill={jewelry.secondaryColor} stroke={INK} strokeWidth="1.4" />
          </g>
        )}

        {/* Crossbody Bag */}
        {bag && (
          <g>
            <line x1="40" y1="85" x2="78" y2="118" stroke={bag.secondaryColor} strokeWidth="3.5" />
            <rect x="69" y="110" width="22" height="19" rx="6" fill={bag.color} stroke={INK} strokeWidth="2" />
            <circle cx="80" cy="119" r="2.2" fill="#FFD166" />
          </g>
        )}

        {/* Neck & Big Cute Chibi Head */}
        <rect x="52" y="76" width="12" height="12" rx="4" fill={skin} />
        <ellipse cx="26" cy="59" rx="6.5" ry="7.5" fill={skin} stroke={INK} strokeWidth="2" />
        <ellipse cx="90" cy="59" rx="6.5" ry="7.5" fill={skin} stroke={INK} strokeWidth="2" />
        <ellipse cx="58" cy="53" rx="34" ry="32" fill={skin} stroke={INK} strokeWidth="2.4" />

        {/* Blush */}
        {blush && (
          <>
            <ellipse cx="37" cy="64" rx="5.5" ry="3.2" fill="#F48FB1" opacity="0.52" />
            <ellipse cx="79" cy="64" rx="5.5" ry="3.2" fill="#F48FB1" opacity="0.52" />
          </>
        )}

        {/* Eyes & Mouth */}
        {renderEyes()}
        {renderMouth()}

        {/* Front Hair */}
        {renderFrontHair()}

        {/* Glasses & Hat */}
        {renderGlasses()}
        {renderHat()}

        {/* Held food in hand! */}
        {heldFoodId && (
          <g
            transform="translate(88, 66)"
            onClick={(e) => {
              e.stopPropagation();
              onFoodClick?.();
            }}
            style={{
              cursor: 'pointer',
              transformOrigin: '24px 24px',
              animation: isEating ? 'eatChomp 0.35s ease-in-out infinite' : undefined,
            }}
          >
            <FoodSvg foodId={heldFoodId} size={42} bites={eatBites} />
          </g>
        )}
      </g>
    </svg>
  );
};
