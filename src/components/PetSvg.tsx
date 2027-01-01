import React from 'react';
import { PET_MAP } from '../game/catalogs';

interface PetSvgProps {
  defId: string;
  size?: number;
  facing?: 1 | -1;
  isHopping?: boolean;
  isThumbnail?: boolean;
}

const INK = '#4A3528';

export const PetSvg: React.FC<PetSvgProps> = ({
  defId,
  size = 78,
  facing = 1,
  isHopping = false,
  isThumbnail = false,
}) => {
  const pet = PET_MAP[defId];
  if (!pet) return null;

  const { species, bodyColor, secondaryColor, accentColor, pattern } = pet;

  const renderDog = () => (
    <g>
      {/* Wagging tail */}
      <g style={{ transformOrigin: '18px 50px', animation: isThumbnail ? undefined : 'tailWag 0.65s ease-in-out infinite' }}>
        <path d="M18 50 Q8 42 12 34" stroke={bodyColor} strokeWidth="7" strokeLinecap="round" fill="none" />
        <path d="M18 50 Q8 42 12 34" stroke={INK} strokeWidth="1.8" strokeLinecap="round" fill="none" opacity="0.35" />
      </g>
      {/* Body */}
      <ellipse cx="38" cy="54" rx="20" ry="13" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {pattern === 'tuxedo' && <ellipse cx="42" cy="58" rx="12" ry="8" fill={secondaryColor} />}
      {pattern === 'spot' && (
        <>
          <circle cx="30" cy="52" r="4.5" fill={secondaryColor} />
          <circle cx="44" cy="55" r="3.8" fill={secondaryColor} />
        </>
      )}
      {/* Legs */}
      <rect x="24" y="61" width="7" height="11" rx="3.5" fill={bodyColor} stroke={INK} strokeWidth="2" />
      <rect x="44" y="61" width="7" height="11" rx="3.5" fill={bodyColor} stroke={INK} strokeWidth="2" />
      {/* Collar */}
      <path d="M40 44 Q48 48 56 44" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" fill="none" />
      {/* Head */}
      <circle cx="52" cy="34" r="15" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {/* Ears */}
      <ellipse cx="40" cy="32" rx="5.5" ry="10" fill={pattern === 'tuxedo' ? secondaryColor : bodyColor} stroke={INK} strokeWidth="2" transform="rotate(14 40 32)" />
      <ellipse cx="64" cy="31" rx="5.5" ry="10" fill={pattern === 'spot' ? secondaryColor : bodyColor} stroke={INK} strokeWidth="2" transform="rotate(-14 64 31)" />
      {/* Snout */}
      <ellipse cx="55" cy="39" rx="8.5" ry="6" fill={pattern === 'tuxedo' || pattern === 'cream' ? secondaryColor : '#FFF3E4'} />
      {/* Eyes */}
      <circle cx="48" cy="31" r="2.7" fill={INK} />
      <circle cx="59" cy="31" r="2.7" fill={INK} />
      <circle cx="49" cy="30" r="1" fill="#FFFFFF" />
      <circle cx="60" cy="30" r="1" fill="#FFFFFF" />
      {/* Nose & tongue */}
      <ellipse cx="55" cy="36.5" rx="3.4" ry="2.3" fill={INK} />
      <path d="M51 40 Q55 44 59 40" stroke={INK} strokeWidth="1.6" fill="none" strokeLinecap="round" />
      <path d="M54 41.5 Q55 46 57 41.5" fill="#F27488" />
    </g>
  );

  const renderCat = () => (
    <g>
      <g style={{ transformOrigin: '20px 52px', animation: isThumbnail ? undefined : 'tailWag 1.2s ease-in-out infinite' }}>
        <path d="M20 52 C8 50, 8 34, 15 28" stroke={bodyColor} strokeWidth="6.5" strokeLinecap="round" fill="none" />
      </g>
      <ellipse cx="38" cy="54" rx="18" ry="13" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {pattern === 'stripe' && (
        <>
          <path d="M29 44 L31 52 M36 42 L37 51 M43 44 L42 52" stroke={secondaryColor} strokeWidth="3" strokeLinecap="round" />
        </>
      )}
      {pattern === 'calico' && (
        <>
          <circle cx="30" cy="52" r="5" fill={secondaryColor} />
          <circle cx="40" cy="56" r="4.5" fill={accentColor} />
        </>
      )}
      {pattern === 'spot' && <circle cx="31" cy="51" r="5" fill={secondaryColor} />}
      {pattern === 'tuxedo' && <ellipse cx="42" cy="57" rx="10" ry="8" fill={secondaryColor} />}
      {/* Paws */}
      <rect x="26" y="61" width="6.5" height="10" rx="3" fill={pattern === 'tuxedo' ? secondaryColor : bodyColor} stroke={INK} strokeWidth="2" />
      <rect x="44" y="61" width="6.5" height="10" rx="3" fill={pattern === 'tuxedo' ? secondaryColor : bodyColor} stroke={INK} strokeWidth="2" />
      {/* Head */}
      <circle cx="51" cy="34" r="14.5" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {/* Pointed ears */}
      <path d="M39 27 L38 14 L48 21 Z" fill={pattern === 'calico' ? secondaryColor : bodyColor} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M62 27 L64 14 L54 21 Z" fill={pattern === 'tuxedo' ? secondaryColor : bodyColor} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      <path d="M41 24 L40.5 18 L45.5 21 Z" fill="#F6B8C8" />
      <path d="M60.5 24 L61.5 18 L56.5 21 Z" fill="#F6B8C8" />
      {/* Eyes */}
      <ellipse cx="46" cy="33" rx="2.6" ry="3.2" fill={INK} />
      <ellipse cx="57" cy="33" rx="2.6" ry="3.2" fill={INK} />
      <circle cx="47" cy="31.8" r="1" fill="#FFFFFF" />
      <circle cx="58" cy="31.8" r="1" fill="#FFFFFF" />
      {/* Whiskers & nose */}
      <path d="M49 38 L52 40 L55 38 Z" fill="#F2849E" />
      <path d="M49 41 Q52 43.5 55 41" stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
      <path d="M43 37 L34 35 M43 39 L34 41 M61 37 L70 35 M61 39 L70 41" stroke={INK} strokeWidth="1.2" strokeLinecap="round" />
    </g>
  );

  const renderBird = () => (
    <g style={{ transformOrigin: '40px 42px', animation: isThumbnail ? undefined : 'petBob 1.1s ease-in-out infinite' }}>
      {/* Tail feathers */}
      <path d="M24 44 L8 38 L10 47 L22 49 Z" fill={secondaryColor} stroke={INK} strokeWidth="2" strokeLinejoin="round" />
      {/* Legs */}
      <path d="M36 58 L36 69 M44 58 L44 69 M32 69 L39 69 M41 69 L48 69" stroke="#E08B3B" strokeWidth="2.5" strokeLinecap="round" />
      {/* Round body */}
      <ellipse cx="40" cy="43" rx="18" ry="17" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {/* Belly */}
      <ellipse cx="45" cy="47" rx="10" ry="10" fill={secondaryColor} opacity="0.85" />
      {/* Wing */}
      <g style={{ transformOrigin: '34px 40px', animation: isThumbnail ? undefined : 'wingFlap 0.9s ease-in-out infinite' }}>
        <ellipse cx="34" cy="44" rx="10" ry="6.5" fill={accentColor} stroke={INK} strokeWidth="1.8" transform="rotate(-12 34 44)" />
      </g>
      {/* Head crest */}
      <path d="M41 26 L44 17 L48 25" fill={accentColor} stroke={INK} strokeWidth="1.6" strokeLinejoin="round" />
      {/* Eye */}
      <circle cx="49" cy="36" r="2.8" fill={INK} />
      <circle cx="50" cy="35" r="1" fill="#FFFFFF" />
      {/* Cheek */}
      <circle cx="46" cy="41" r="2.6" fill="#F2849E" opacity="0.65" />
      {/* Beak */}
      <path d="M56 36 L67 40 L56 44 Z" fill="#F6AE2D" stroke={INK} strokeWidth="1.8" strokeLinejoin="round" />
    </g>
  );

  const renderHamster = () => (
    <g>
      {/* Little ears */}
      <circle cx="28" cy="30" r="6.5" fill={bodyColor} stroke={INK} strokeWidth="2" />
      <circle cx="28" cy="30" r="3.4" fill={accentColor} />
      <circle cx="52" cy="30" r="6.5" fill={bodyColor} stroke={INK} strokeWidth="2" />
      <circle cx="52" cy="30" r="3.4" fill={accentColor} />
      {/* Chubby round body */}
      <ellipse cx="40" cy="48" rx="22" ry="19" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {/* Belly */}
      <ellipse cx="40" cy="54" rx="14" ry="12" fill={secondaryColor} />
      {pattern === 'spot' && <circle cx="29" cy="40" r="5.5" fill={secondaryColor} />}
      {pattern === 'stripe' && <path d="M40 30 L40 44" stroke={secondaryColor} strokeWidth="4" strokeLinecap="round" opacity="0.75" />}
      {/* Paws */}
      <ellipse cx="29" cy="66" rx="4.5" ry="3" fill={accentColor} stroke={INK} strokeWidth="1.5" />
      <ellipse cx="51" cy="66" rx="4.5" ry="3" fill={accentColor} stroke={INK} strokeWidth="1.5" />
      {/* Cheeks */}
      <circle cx="28" cy="47" r="4.6" fill="#F7B2C4" opacity="0.8" />
      <circle cx="52" cy="47" r="4.6" fill="#F7B2C4" opacity="0.8" />
      {/* Eyes */}
      <circle cx="33" cy="41" r="3" fill={INK} />
      <circle cx="47" cy="41" r="3" fill={INK} />
      <circle cx="34" cy="40" r="1.1" fill="#FFFFFF" />
      <circle cx="48" cy="40" r="1.1" fill="#FFFFFF" />
      {/* Nose & tiny mouth */}
      <ellipse cx="40" cy="45" rx="2.4" ry="1.8" fill={accentColor} />
      <path d="M37 48 Q40 50.5 43 48" stroke={INK} strokeWidth="1.5" fill="none" strokeLinecap="round" />
    </g>
  );

  const renderFish = () => (
    <g>
      {/* Cute glass fishbowl / aquarium */}
      <rect x="6" y="18" width="68" height="52" rx="12" fill="#DDF3FC" fillOpacity="0.82" stroke="#629FB8" strokeWidth="2.6" />
      {/* Water fill */}
      <rect x="9" y="29" width="62" height="38" rx="9" fill="#89D2EE" fillOpacity="0.78" />
      {/* Sand & pebbles */}
      <path d="M9 58 Q40 53 71 58 L71 61 Q71 67 65 67 L15 67 Q9 67 9 61 Z" fill="#E8CFA0" />
      <circle cx="22" cy="63" r="3" fill="#B69E7C" />
      <circle cx="54" cy="63" r="3.4" fill="#9EB0A6" />
      {/* Plant */}
      <path d="M18 59 Q14 48 19 40 M23 59 Q27 50 22 43" stroke="#4D9E63" strokeWidth="3.2" strokeLinecap="round" fill="none" />
      {/* Bubbles */}
      <circle cx="58" cy="40" r="2.2" fill="#FFFFFF" opacity="0.8" style={{ animation: isThumbnail ? undefined : 'bubbleRise 2s ease-in infinite' }} />
      <circle cx="52" cy="46" r="1.6" fill="#FFFFFF" opacity="0.75" style={{ animation: isThumbnail ? undefined : 'bubbleRise 2.4s ease-in 0.8s infinite' }} />
      {/* Swimming fish */}
      <g style={{ transformOrigin: '40px 44px', animation: isThumbnail ? undefined : 'fishSwim 3.8s ease-in-out infinite' }}>
        <path d="M28 44 L19 36 L21 52 Z" fill={secondaryColor} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
        <ellipse cx="40" cy="44" rx="13" ry="8.5" fill={bodyColor} stroke={INK} strokeWidth="1.8" />
        {pattern === 'stripe' && (
          <>
            <rect x="36" y="36" width="4" height="16" fill={secondaryColor} rx="1" />
            <rect x="44" y="37" width="3" height="14" fill={accentColor} rx="1" opacity="0.55" />
          </>
        )}
        {pattern === 'calico' && <circle cx="38" cy="43" r="3.6" fill={secondaryColor} />}
        {pattern === 'spot' && <circle cx="36" cy="42" r="2.4" fill={secondaryColor} />}
        <circle cx="47" cy="42" r="2.2" fill={INK} />
        <circle cx="47.7" cy="41.3" r="0.8" fill="#FFFFFF" />
      </g>
      {/* Glass shine */}
      <path d="M14 25 L14 48" stroke="#FFFFFF" strokeWidth="3.5" strokeLinecap="round" opacity="0.65" />
      {/* Rim */}
      <rect x="4" y="14" width="72" height="6" rx="3" fill="#4A7A8C" stroke={INK} strokeWidth="1.8" />
    </g>
  );

  const renderRabbit = () => (
    <g>
      {/* Fluffy tail */}
      <circle cx="20" cy="54" r="6.5" fill={secondaryColor} stroke={INK} strokeWidth="1.8" />
      {/* Long ears */}
      <ellipse cx="43" cy="18" rx="5.5" ry="15" fill={bodyColor} stroke={INK} strokeWidth="2.2" transform="rotate(-12 43 18)" />
      <ellipse cx="43" cy="19" rx="2.6" ry="9.5" fill="#F6B8C8" transform="rotate(-12 43 19)" />
      <ellipse cx="55" cy="18" rx="5.5" ry="15" fill={bodyColor} stroke={INK} strokeWidth="2.2" transform="rotate(14 55 18)" />
      <ellipse cx="55" cy="19" rx="2.6" ry="9.5" fill="#F6B8C8" transform="rotate(14 55 19)" />
      {/* Body */}
      <ellipse cx="38" cy="54" rx="17" ry="13.5" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {pattern === 'spot' && <circle cx="32" cy="52" r="5" fill={secondaryColor} />}
      {/* Feet */}
      <ellipse cx="29" cy="67" rx="7" ry="4" fill={bodyColor} stroke={INK} strokeWidth="2" />
      <ellipse cx="48" cy="67" rx="7" ry="4" fill={bodyColor} stroke={INK} strokeWidth="2" />
      {/* Head */}
      <circle cx="49" cy="37" r="14" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {/* Eyes */}
      <circle cx="45" cy="36" r="2.7" fill={INK} />
      <circle cx="55" cy="36" r="2.7" fill={INK} />
      <circle cx="46" cy="35" r="1" fill="#FFFFFF" />
      <circle cx="56" cy="35" r="1" fill="#FFFFFF" />
      {/* Blush & nose */}
      <circle cx="41" cy="41" r="2.8" fill="#F6B8C8" opacity="0.7" />
      <circle cx="58" cy="41" r="2.8" fill="#F6B8C8" opacity="0.7" />
      <path d="M48 40 L50 42 L52 40 Z" fill="#F2849E" />
      <path d="M47 43 Q50 45 53 43" stroke={INK} strokeWidth="1.4" fill="none" strokeLinecap="round" />
    </g>
  );

  const renderGoat = () => (
    <g>
      {/* Tail */}
      <path d="M18 48 L12 41" stroke={bodyColor} strokeWidth="5.5" strokeLinecap="round" />
      {/* Legs */}
      <rect x="24" y="57" width="6.5" height="14" rx="2.5" fill={bodyColor} stroke={INK} strokeWidth="2" />
      <rect x="24" y="67" width="6.5" height="4.5" rx="1.5" fill={accentColor} />
      <rect x="44" y="57" width="6.5" height="14" rx="2.5" fill={bodyColor} stroke={INK} strokeWidth="2" />
      <rect x="44" y="67" width="6.5" height="4.5" rx="1.5" fill={accentColor} />
      {/* Body */}
      <ellipse cx="37" cy="50" rx="20" ry="13.5" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {pattern === 'spot' && (
        <>
          <circle cx="29" cy="47" r="5" fill={secondaryColor} />
          <circle cx="43" cy="53" r="4" fill={secondaryColor} />
        </>
      )}
      {pattern === 'calico' && <circle cx="34" cy="49" r="7" fill={secondaryColor} />}
      {/* Horns */}
      <path d="M46 21 Q43 10 38 11" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" fill="none" />
      <path d="M56 21 Q59 10 64 11" stroke={accentColor} strokeWidth="4.5" strokeLinecap="round" fill="none" />
      {/* Ears */}
      <ellipse cx="39" cy="29" rx="7" ry="3.5" fill={bodyColor} stroke={INK} strokeWidth="1.8" transform="rotate(-18 39 29)" />
      <ellipse cx="64" cy="29" rx="7" ry="3.5" fill={bodyColor} stroke={INK} strokeWidth="1.8" transform="rotate(18 64 29)" />
      {/* Head */}
      <ellipse cx="52" cy="31" rx="13" ry="12" fill={bodyColor} stroke={INK} strokeWidth="2.2" />
      {/* Cute beard */}
      <path d="M52 43 L49 51 L55 51 Z" fill={secondaryColor} stroke={INK} strokeWidth="1.5" strokeLinejoin="round" />
      {/* Eyes */}
      <circle cx="47" cy="29" r="2.5" fill={INK} />
      <circle cx="58" cy="29" r="2.5" fill={INK} />
      <circle cx="48" cy="28" r="0.9" fill="#FFFFFF" />
      <circle cx="59" cy="28" r="0.9" fill="#FFFFFF" />
      {/* Nose */}
      <ellipse cx="53" cy="37" rx="5.5" ry="3.8" fill="#F2D2C4" />
      <circle cx="51" cy="36.5" r="1.2" fill={INK} />
      <circle cx="55" cy="36.5" r="1.2" fill={INK} />
    </g>
  );

  const renderSpecies = () => {
    switch (species) {
      case 'dog': return renderDog();
      case 'cat': return renderCat();
      case 'bird': return renderBird();
      case 'hamster': return renderHamster();
      case 'fish': return renderFish();
      case 'rabbit': return renderRabbit();
      case 'goat': return renderGoat();
    }
  };

  return (
    <svg
      width={size}
      height={size}
      viewBox="0 0 80 78"
      style={{ overflow: 'visible' }}
      aria-label={pet.name}
    >
      {!isThumbnail && species !== 'fish' && (
        <ellipse cx="40" cy="72" rx="22" ry="5" fill="#4A3528" opacity="0.16" />
      )}
      <g
        style={{
          transformOrigin: '40px 68px',
          animation: isHopping ? 'petHop 0.45s cubic-bezier(0.22, 1, 0.36, 1)' : undefined,
        }}
      >
        <g transform={facing === -1 && species !== 'fish' ? 'translate(80 0) scale(-1 1)' : undefined}>
          {renderSpecies()}
        </g>
      </g>
    </svg>
  );
};
