import type {
  CharacterState,
  ClothingCategory,
  ClothingItem,
  FoodCategory,
  FoodDef,
  FurnitureCategory,
  FurnitureDef,
  PetDef,
  PetSpecies,
  PlacedFood,
  PlacedFurniture,
  RoomId,
  RoomMeta,
  TvChannelMeta,
} from './types';

/* ======================== ROOMS ======================== */

export const ROOMS: RoomMeta[] = [
  {
    id: 'living',
    label: 'Salon',
    wallTop: '#FFF3E1',
    wallBottom: '#F5DFC5',
    floorColor: '#D9A773',
    floorStripe: '#C8925D',
    accent: '#E07A5F',
    baseboard: '#FFFDF8',
  },
  {
    id: 'kitchen',
    label: 'Mutfak',
    wallTop: '#ECF8F1',
    wallBottom: '#D6EFE2',
    floorColor: '#F3ECE0',
    floorStripe: '#E2D8C7',
    accent: '#3D9970',
    baseboard: '#FFFFFF',
  },
  {
    id: 'bedroom',
    label: 'Yatak Odası',
    wallTop: '#F7EFFA',
    wallBottom: '#EADAF4',
    floorColor: '#DEB992',
    floorStripe: '#CE9F72',
    accent: '#9B6B9E',
    baseboard: '#FFFDFC',
  },
  {
    id: 'bathroom',
    label: 'Banyo',
    wallTop: '#EBF6FC',
    wallBottom: '#D3EAF6',
    floorColor: '#E8F2F7',
    floorStripe: '#CFE1EB',
    accent: '#3B9BC4',
    baseboard: '#FFFFFF',
  },
];

export const ROOM_MAP: Record<RoomId, RoomMeta> = ROOMS.reduce(
  (acc, r) => {
    acc[r.id] = r;
    return acc;
  },
  {} as Record<RoomId, RoomMeta>
);

/* ======================== APPEARANCE OPTIONS ======================== */

export const SKIN_TONES = [
  '#FDE2CC',
  '#F8D2B4',
  '#F0BE96',
  '#E2A67B',
  '#C9895B',
  '#A56940',
  '#824E2D',
  '#5C3720',
];

export const HAIR_COLORS = [
  '#3A261A',
  '#6B4226',
  '#9E6B40',
  '#D4A359',
  '#F2CE7E',
  '#B84A39',
  '#E87A90',
  '#7D62A8',
  '#4A90A4',
  '#ECE8E1',
];

export const EYE_COLORS = [
  '#3B2820',
  '#6B4F35',
  '#3A7CA5',
  '#4D9078',
  '#7B5EA7',
  '#B56576',
];

export const HAIR_STYLE_LABELS = [
  'Küt Saç',
  'At Kuyruğu',
  'Çift Topuz',
  'Dalgalı Uzun',
  'Kısa Dalgalı',
  'Kıvırcık Afro',
  'Örgülü İkili',
  'Kâküllü Bob',
  'Dikenli Kısa',
  'Yarım Toplu',
];

export const EYE_STYLE_LABELS = [
  'Parlak',
  'Mutlu',
  'Kırpık',
  'Yıldızlı',
  'Uykulu',
  'Sevimli',
  'Kedi Göz',
  'Büyük',
];

export const MOUTH_STYLE_LABELS = [
  'Tebessüm',
  'Geniş Gülüş',
  'Şaşkın',
  'Kedi Ağzı',
  'Öpücük',
  'Dil Çıkar',
  'Düz',
  'Neşeli',
];

/* ======================== CLOTHING CATALOG (73 ITEMS) ======================== */

export const CLOTHING_CATEGORY_LABELS: { id: ClothingCategory; label: string }[] = [
  { id: 'dress', label: 'Elbiseler' },
  { id: 'top', label: 'Tişörtler' },
  { id: 'pants', label: 'Pantolonlar' },
  { id: 'skirt', label: 'Etekler' },
  { id: 'pajama', label: 'Pijamalar' },
  { id: 'coat', label: 'Paltolar' },
  { id: 'shoes', label: 'Ayakkabılar' },
  { id: 'hat', label: 'Şapkalar' },
  { id: 'glasses', label: 'Gözlükler' },
  { id: 'bag', label: 'Çantalar' },
  { id: 'jewelry', label: 'Takılar' },
];

export const CLOTHING_CATALOG: ClothingItem[] = [
  // Elbiseler (8)
  { id: 'dress-1', name: 'Çilekli Fırfır', category: 'dress', color: '#F27488', secondaryColor: '#FFE0E6', accentColor: '#FFFDF9', pattern: 'dot', styleVariant: 0 },
  { id: 'dress-2', name: 'Gökyüzü Prenses', category: 'dress', color: '#7CC6FE', secondaryColor: '#D6EEFF', accentColor: '#FFD166', pattern: 'star', styleVariant: 1 },
  { id: 'dress-3', name: 'Limon Bahçesi', category: 'dress', color: '#FFE066', secondaryColor: '#FFF3BF', accentColor: '#7CB518', pattern: 'floral', styleVariant: 2 },
  { id: 'dress-4', name: 'Lavanta Tül', category: 'dress', color: '#B388EB', secondaryColor: '#E5D4FF', accentColor: '#FFDF6B', pattern: 'sparkle', styleVariant: 3 },
  { id: 'dress-5', name: 'Nane Ekose', category: 'dress', color: '#64C4A4', secondaryColor: '#D3F4E8', accentColor: '#FFFFFF', pattern: 'plaid', styleVariant: 4 },
  { id: 'dress-6', name: 'Mercan Yazlık', category: 'dress', color: '#F4845F', secondaryColor: '#FFD6C4', accentColor: '#FFF5E8', pattern: 'stripe', styleVariant: 0 },
  { id: 'dress-7', name: 'Gece Kadife', category: 'dress', color: '#3F4B7A', secondaryColor: '#6978B0', accentColor: '#F7C948', pattern: 'star', styleVariant: 1 },
  { id: 'dress-8', name: 'Kalpli Şeker', category: 'dress', color: '#FF99C8', secondaryColor: '#FFE3F1', accentColor: '#E6396A', pattern: 'heart', styleVariant: 2 },

  // Tişörtler (8)
  { id: 'top-1', name: 'Güneş Tişört', category: 'top', color: '#FFD166', secondaryColor: '#F7A928', pattern: 'star', styleVariant: 0 },
  { id: 'top-2', name: 'Denizci Çizgi', category: 'top', color: '#FFFFFF', secondaryColor: '#3A6EA5', accentColor: '#E63946', pattern: 'stripe', styleVariant: 1 },
  { id: 'top-3', name: 'Pudra Kalp', category: 'top', color: '#FBC2D4', secondaryColor: '#E85D88', pattern: 'heart', styleVariant: 0 },
  { id: 'top-4', name: 'Orman Hoodie', category: 'top', color: '#5A9E78', secondaryColor: '#3E7356', accentColor: '#FFF6E5', pattern: 'solid', styleVariant: 2 },
  { id: 'top-5', name: 'Bulut Kazak', category: 'top', color: '#A3C4F3', secondaryColor: '#E8F1FF', pattern: 'dot', styleVariant: 3 },
  { id: 'top-6', name: 'Şeftali Crop', category: 'top', color: '#F9B496', secondaryColor: '#FFE5D9', pattern: 'bow', styleVariant: 4 },
  { id: 'top-7', name: 'Lila Sweat', category: 'top', color: '#BFA2DB', secondaryColor: '#F0E5FB', pattern: 'sparkle', styleVariant: 2 },
  { id: 'top-8', name: 'Kiremit Tişört', category: 'top', color: '#D96B52', secondaryColor: '#FFF1EB', pattern: 'solid', styleVariant: 0 },

  // Pantolonlar (7)
  { id: 'pants-1', name: 'Klasik Kot', category: 'pants', color: '#5782B3', secondaryColor: '#8FB2D9', pattern: 'solid', styleVariant: 0 },
  { id: 'pants-2', name: 'Açık Jean', category: 'pants', color: '#8BB3DC', secondaryColor: '#C9DDF2', pattern: 'solid', styleVariant: 0 },
  { id: 'pants-3', name: 'Krem Keten', category: 'pants', color: '#EADBC8', secondaryColor: '#C8B093', pattern: 'solid', styleVariant: 1 },
  { id: 'pants-4', name: 'Haki Kargo', category: 'pants', color: '#7A8C64', secondaryColor: '#5B6B49', pattern: 'solid', styleVariant: 2 },
  { id: 'pants-5', name: 'Böğürtlen Tayt', category: 'pants', color: '#9E4770', secondaryColor: '#CF7CA3', pattern: 'dot', styleVariant: 3 },
  { id: 'pants-6', name: 'Gece Eşofman', category: 'pants', color: '#394359', secondaryColor: '#8FA3C7', pattern: 'stripe', styleVariant: 1 },
  { id: 'pants-7', name: 'Karamel Fitil', category: 'pants', color: '#B67749', secondaryColor: '#DDA475', pattern: 'solid', styleVariant: 0 },

  // Etekler (6)
  { id: 'skirt-1', name: 'Okul Ekose', category: 'skirt', color: '#C94B5C', secondaryColor: '#2B3A67', accentColor: '#FFE8D6', pattern: 'plaid', styleVariant: 0 },
  { id: 'skirt-2', name: 'Ballet Tütü', category: 'skirt', color: '#FF9EBB', secondaryColor: '#FFE3EC', pattern: 'sparkle', styleVariant: 1 },
  { id: 'skirt-3', name: 'Kot Etek', category: 'skirt', color: '#5E8AC0', secondaryColor: '#A0C0E6', pattern: 'solid', styleVariant: 2 },
  { id: 'skirt-4', name: 'Papatya Pilili', category: 'skirt', color: '#FFF3B0', secondaryColor: '#F4C95D', pattern: 'floral', styleVariant: 0 },
  { id: 'skirt-5', name: 'Adaçayı Etek', category: 'skirt', color: '#84B59F', secondaryColor: '#C4E0D3', pattern: 'dot', styleVariant: 2 },
  { id: 'skirt-6', name: 'Yıldız Lacivert', category: 'skirt', color: '#415A77', secondaryColor: '#FFD166', pattern: 'star', styleVariant: 1 },

  // Pijamalar (6)
  { id: 'pj-1', name: 'Yıldızlı Gece', category: 'pajama', color: '#5B7DB1', secondaryColor: '#FFD966', pattern: 'star', styleVariant: 0 },
  { id: 'pj-2', name: 'Bulutlu Pembe', category: 'pajama', color: '#F7B7CC', secondaryColor: '#FFFFFF', pattern: 'dot', styleVariant: 1 },
  { id: 'pj-3', name: 'Ayıcık Tulum', category: 'pajama', color: '#C6956F', secondaryColor: '#F5DEC9', pattern: 'solid', styleVariant: 2 },
  { id: 'pj-4', name: 'Nane Çizgili', category: 'pajama', color: '#9ADBC5', secondaryColor: '#FFFFFF', pattern: 'stripe', styleVariant: 0 },
  { id: 'pj-5', name: 'Lavanta Kalp', category: 'pajama', color: '#C9B1E6', secondaryColor: '#FFE3F1', pattern: 'heart', styleVariant: 1 },
  { id: 'pj-6', name: 'Dinazor Yeşil', category: 'pajama', color: '#78BC61', secondaryColor: '#FDE74C', pattern: 'dot', styleVariant: 2 },

  // Paltolar (6)
  { id: 'coat-1', name: 'Trench Bej', category: 'coat', color: '#D8B994', secondaryColor: '#9C7A54', pattern: 'solid', styleVariant: 0 },
  { id: 'coat-2', name: 'Kırmızı Kaşe', category: 'coat', color: '#C84B4B', secondaryColor: '#FFD7D7', pattern: 'solid', styleVariant: 1 },
  { id: 'coat-3', name: 'Kürklü Krem', category: 'coat', color: '#F3ECE1', secondaryColor: '#D6C5B3', pattern: 'fur', styleVariant: 2 },
  { id: 'coat-4', name: 'Yağmurluk Sarı', category: 'coat', color: '#F4C430', secondaryColor: '#D99B00', pattern: 'solid', styleVariant: 3 },
  { id: 'coat-5', name: 'Kot Ceket', category: 'coat', color: '#5E8AC0', secondaryColor: '#3B5E8C', pattern: 'solid', styleVariant: 0 },
  { id: 'coat-6', name: 'Buz Şişme Mont', category: 'coat', color: '#89CFF0', secondaryColor: '#E1F4FC', pattern: 'stripe', styleVariant: 4 },

  // Ayakkabılar (7)
  { id: 'shoe-1', name: 'Beyaz Spor', category: 'shoes', color: '#FFFFFF', secondaryColor: '#E07A5F', styleVariant: 0 },
  { id: 'shoe-2', name: 'Pembe Babet', category: 'shoes', color: '#F2849E', secondaryColor: '#FFE5EC', styleVariant: 1 },
  { id: 'shoe-3', name: 'Sarı Yağmur Botu', category: 'shoes', color: '#F6C945', secondaryColor: '#4A3528', styleVariant: 2 },
  { id: 'shoe-4', name: 'Kahve Bot', category: 'shoes', color: '#7F5539', secondaryColor: '#DDB892', styleVariant: 2 },
  { id: 'shoe-5', name: 'Mavi Sneaker', category: 'shoes', color: '#4EA8DE', secondaryColor: '#FFFFFF', styleVariant: 0 },
  { id: 'shoe-6', name: 'Siyah Rugan', category: 'shoes', color: '#33333D', secondaryColor: '#E85D88', styleVariant: 1 },
  { id: 'shoe-7', name: 'Nane Terlik', category: 'shoes', color: '#7FD1B9', secondaryColor: '#FFFDF7', styleVariant: 3 },

  // Şapkalar (7)
  { id: 'hat-1', name: 'Çilek Bere', category: 'hat', color: '#E85D75', secondaryColor: '#69B578', styleVariant: 0 },
  { id: 'hat-2', name: 'Güneş Hasırı', category: 'hat', color: '#EED296', secondaryColor: '#F28482', styleVariant: 1 },
  { id: 'hat-3', name: 'Mavi Kep', category: 'hat', color: '#4A89DC', secondaryColor: '#FFFFFF', styleVariant: 2 },
  { id: 'hat-4', name: 'Altın Taç', category: 'hat', color: '#FFD166', secondaryColor: '#F25C54', styleVariant: 3 },
  { id: 'hat-5', name: 'Kışlık Ponpon', category: 'hat', color: '#B388EB', secondaryColor: '#FFFFFF', styleVariant: 4 },
  { id: 'hat-6', name: 'Kedi Kulaklı', category: 'hat', color: '#3D3B40', secondaryColor: '#FF99C8', styleVariant: 5 },
  { id: 'hat-7', name: 'Fiyonk Bant', category: 'hat', color: '#F4845F', secondaryColor: '#FFE8D6', styleVariant: 6 },

  // Gözlükler (6)
  { id: 'glass-1', name: 'Yuvarlak Altın', category: 'glasses', color: '#D4A359', secondaryColor: '#E8F7FF', styleVariant: 0 },
  { id: 'glass-2', name: 'Pembe Kalp', category: 'glasses', color: '#F06292', secondaryColor: '#FFD6E7', styleVariant: 1 },
  { id: 'glass-3', name: 'Güneş Klasik', category: 'glasses', color: '#2F2F38', secondaryColor: '#4B5563', styleVariant: 2 },
  { id: 'glass-4', name: 'Yıldız Parti', category: 'glasses', color: '#F59E0B', secondaryColor: '#FEF08A', styleVariant: 3 },
  { id: 'glass-5', name: 'Nane Kare', category: 'glasses', color: '#3D9970', secondaryColor: '#E6F7F0', styleVariant: 4 },
  { id: 'glass-6', name: 'Cat-Eye Kırmızı', category: 'glasses', color: '#C84B4B', secondaryColor: '#FCE8E8', styleVariant: 5 },

  // Çantalar (6)
  { id: 'bag-1', name: 'Ayıcık Sırt', category: 'bag', color: '#C89260', secondaryColor: '#F5DFC5', styleVariant: 0 },
  { id: 'bag-2', name: 'Pembe Çapraz', category: 'bag', color: '#F2849E', secondaryColor: '#FFD1DC', styleVariant: 1 },
  { id: 'bag-3', name: 'Sarı Okul', category: 'bag', color: '#F7C948', secondaryColor: '#FFF3CC', styleVariant: 2 },
  { id: 'bag-4', name: 'Denim Tote', category: 'bag', color: '#5E8AC0', secondaryColor: '#E8F1FF', styleVariant: 3 },
  { id: 'bag-5', name: 'Kalp Mini', category: 'bag', color: '#E6396A', secondaryColor: '#FFD6E0', styleVariant: 4 },
  { id: 'bag-6', name: 'Nane Askılı', category: 'bag', color: '#64C4A4', secondaryColor: '#D3F4E8', styleVariant: 1 },

  // Takılar (6)
  { id: 'jew-1', name: 'İnci Kolye', category: 'jewelry', color: '#FFFFFF', secondaryColor: '#EADBC8', styleVariant: 0 },
  { id: 'jew-2', name: 'Altın Kalp', category: 'jewelry', color: '#FFD166', secondaryColor: '#E6396A', styleVariant: 1 },
  { id: 'jew-3', name: 'Çiçek Gerdanlık', category: 'jewelry', color: '#F2849E', secondaryColor: '#FFE066', styleVariant: 2 },
  { id: 'jew-4', name: 'Yıldız Zincir', category: 'jewelry', color: '#F4C430', secondaryColor: '#FFFFFF', styleVariant: 3 },
  { id: 'jew-5', name: 'Pembe Kurdele', category: 'jewelry', color: '#FF99C8', secondaryColor: '#FF5D8F', styleVariant: 4 },
  { id: 'jew-6', name: 'Papyon İğne', category: 'jewelry', color: '#3A6EA5', secondaryColor: '#FFFFFF', styleVariant: 5 },
];

export const CLOTHING_MAP: Record<string, ClothingItem> = CLOTHING_CATALOG.reduce(
  (acc, item) => {
    acc[item.id] = item;
    return acc;
  },
  {} as Record<string, ClothingItem>
);

/* ======================== FURNITURE CATALOG (6 x 15 = 90 ITEMS) ======================== */

export const FURNITURE_CATEGORY_LABELS: { id: FurnitureCategory; label: string }[] = [
  { id: 'sofas', label: 'Koltuklar' },
  { id: 'tables', label: 'Masalar' },
  { id: 'lamps', label: 'Lambalar' },
  { id: 'bedsRugs', label: 'Yatak & Halı' },
  { id: 'storageArt', label: 'Dolap & Tablo' },
  { id: 'electronics', label: 'TV & Elektronik' },
];

const FURNITURE_PALETTES = [
  { label: 'Krem', c: '#F3E7D3', s: '#C9B193', a: '#E07A5F' },
  { label: 'Adaçayı', c: '#8AB8A0', s: '#5B8470', a: '#F4D35E' },
  { label: 'Mercan', c: '#E8836B', s: '#B85A45', a: '#FFF2E0' },
  { label: 'Gökyüzü', c: '#7EB6DE', s: '#4E82A8', a: '#FFD166' },
  { label: 'Lavanta', c: '#B399D4', s: '#7F659E', a: '#FFE4F0' },
  { label: 'Pudra', c: '#F2B5C6', s: '#C77D93', a: '#FFF9F0' },
  { label: 'Hardal', c: '#E6B84C', s: '#B58B2A', a: '#FFF5DB' },
  { label: 'Lacivert', c: '#48608A', s: '#2D3E5E', a: '#F4C95D' },
  { label: 'Ceviz', c: '#9C6F4C', s: '#6E4B31', a: '#E8CFAF' },
  { label: 'Meşe', c: '#CFA272', s: '#9C6F42', a: '#FFF4E0' },
  { label: 'Mint', c: '#92D1C2', s: '#5CA090', a: '#FFFFFF' },
  { label: 'Böğürtlen', c: '#A35473', s: '#75344E', a: '#FFD9E8' },
  { label: 'Antrasit', c: '#575E6E', s: '#3A404D', a: '#F29F6D' },
  { label: 'Şeftali', c: '#F5B090', s: '#C98261', a: '#FFF7F0' },
  { label: 'Klasik Beyaz', c: '#FAF7F2', s: '#D5CEC2', a: '#6FA3B8' },
];

const PATTERNS: FurnitureDef['pattern'][] = [
  'solid',
  'tufted',
  'stripe',
  'wave',
  'geo',
  'floral',
  'wood',
  'star',
  'check',
  'minimal',
];

function buildSofas(): FurnitureDef[] {
  const specs: Array<{ suffix: string; kind: FurnitureDef['kind']; w: number; h: number }> = [
    { suffix: 'Kanepe', kind: 'sofa', w: 196, h: 102 },
    { suffix: 'Berjer', kind: 'armchair', w: 112, h: 102 },
    { suffix: 'Sandalye', kind: 'chair', w: 80, h: 96 },
  ];
  return FURNITURE_PALETTES.map((p, i) => {
    const spec = specs[i % specs.length];
    return {
      id: `sofa-${i + 1}`,
      name: `${p.label} ${spec.suffix}`,
      category: 'sofas',
      kind: spec.kind,
      color: p.c,
      secondaryColor: p.s,
      accentColor: p.a,
      pattern: PATTERNS[i % PATTERNS.length],
      styleVariant: i % 5,
      width: spec.w,
      height: spec.h,
      isSeatable: true,
    };
  });
}

function buildTables(): FurnitureDef[] {
  return FURNITURE_PALETTES.map((p, i) => {
    const isCoffee = i % 2 === 1;
    return {
      id: `table-${i + 1}`,
      name: `${p.label} ${isCoffee ? 'Sehpa' : 'Masa'}`,
      category: 'tables',
      kind: isCoffee ? 'coffeeTable' : 'table',
      color: p.c,
      secondaryColor: p.s,
      accentColor: p.a,
      pattern: PATTERNS[(i + 2) % PATTERNS.length],
      styleVariant: i % 5,
      width: isCoffee ? 148 : 188,
      height: isCoffee ? 74 : 104,
    };
  });
}

function buildLamps(): FurnitureDef[] {
  return FURNITURE_PALETTES.map((p, i) => {
    const isChandelier = i >= 8;
    return {
      id: `lamp-${i + 1}`,
      name: `${p.label} ${isChandelier ? 'Avize' : 'Lambader'}`,
      category: 'lamps',
      kind: isChandelier ? 'chandelier' : 'lamp',
      color: p.c,
      secondaryColor: p.s,
      accentColor: '#FFE58A',
      pattern: PATTERNS[(i + 1) % PATTERNS.length],
      styleVariant: i % 5,
      width: isChandelier ? 116 : 82,
      height: isChandelier ? 102 : 168,
      isWall: isChandelier,
      isLamp: true,
    };
  });
}

function buildBedsRugs(): FurnitureDef[] {
  return FURNITURE_PALETTES.map((p, i) => {
    const isBed = i < 8;
    return {
      id: `bedrug-${i + 1}`,
      name: `${p.label} ${isBed ? 'Yatak' : 'Halı'}`,
      category: 'bedsRugs',
      kind: isBed ? 'bed' : 'rug',
      color: p.c,
      secondaryColor: p.s,
      accentColor: p.a,
      pattern: PATTERNS[(i + 3) % PATTERNS.length],
      styleVariant: i % 5,
      width: isBed ? 228 : 230,
      height: isBed ? 132 : 84,
      isSleepable: isBed,
      isFloorRug: !isBed,
    };
  });
}

function buildStorageArt(): FurnitureDef[] {
  return FURNITURE_PALETTES.map((p, i) => {
    const mod = i % 3;
    const kind: FurnitureDef['kind'] = mod === 0 ? 'cabinet' : mod === 1 ? 'shelf' : 'painting';
    const label = mod === 0 ? 'Dolap' : mod === 1 ? 'Raf' : 'Tablo';
    return {
      id: `storage-${i + 1}`,
      name: `${p.label} ${label}`,
      category: 'storageArt',
      kind,
      color: p.c,
      secondaryColor: p.s,
      accentColor: p.a,
      pattern: PATTERNS[(i + 4) % PATTERNS.length],
      styleVariant: i % 5,
      width: kind === 'cabinet' ? 124 : kind === 'shelf' ? 132 : 122,
      height: kind === 'cabinet' ? 156 : kind === 'shelf' ? 92 : 96,
      isWall: kind !== 'cabinet',
    };
  });
}

function buildElectronics(): FurnitureDef[] {
  return FURNITURE_PALETTES.map((p, i) => {
    const mod = i < 6 ? 0 : i < 9 ? 4 : i < 11 ? 1 : i < 13 ? 2 : 3;
    const kind: FurnitureDef['kind'] =
      mod === 0 ? 'tv' : mod === 1 ? 'speaker' : mod === 2 ? 'console' : mod === 4 ? 'computer' : 'fridgeMini';
    const label =
      mod === 0
        ? 'Akıllı TV'
        : mod === 1
          ? 'Hoparlör'
          : mod === 2
            ? 'Oyun Konsolu'
            : mod === 4
              ? 'Bilgisayar Masası'
              : 'Mini Dolap';
    return {
      id: `elec-${i + 1}`,
      name: `${p.label} ${label}`,
      category: 'electronics',
      kind,
      color: p.c,
      secondaryColor: p.s,
      accentColor: p.a,
      pattern: PATTERNS[i % PATTERNS.length],
      styleVariant: i % 5,
      width: kind === 'tv' ? 176 : kind === 'computer' ? 182 : kind === 'speaker' ? 76 : kind === 'console' ? 126 : 96,
      height: kind === 'tv' ? 124 : kind === 'computer' ? 132 : kind === 'speaker' ? 122 : kind === 'console' ? 78 : 118,
      isTv: kind === 'tv',
      isComputer: kind === 'computer',
    };
  });
}

export const FURNITURE_CATALOG: FurnitureDef[] = [
  ...buildSofas(),       // 15
  ...buildTables(),      // 15
  ...buildLamps(),       // 15
  ...buildBedsRugs(),    // 15
  ...buildStorageArt(),  // 15
  ...buildElectronics(), // 15
];

export const FURNITURE_MAP: Record<string, FurnitureDef> = FURNITURE_CATALOG.reduce(
  (acc, f) => {
    acc[f.id] = f;
    return acc;
  },
  {} as Record<string, FurnitureDef>
);

/* ======================== TV CHANNELS (6 CHANNELS) ======================== */

export const TV_CHANNELS: TvChannelMeta[] = [
  { id: 0, title: 'Çizgi Film', subtitle: 'Zıplayan Ayıcık', bgColor: '#7CC6FE' },
  { id: 1, title: 'Akvaryum', subtitle: 'Derin Denizler', bgColor: '#1E6F8C' },
  { id: 2, title: 'Yemek Şovu', subtitle: 'Lezzet Mutfağı', bgColor: '#FDE8D0' },
  { id: 3, title: 'Müzik & Disko', subtitle: 'Dans Zamanı', bgColor: '#2B2147' },
  { id: 4, title: 'Uzay Gezgini', subtitle: 'Yıldızlara Doğru', bgColor: '#161B33' },
  { id: 5, title: 'Hava Durumu', subtitle: 'Güneşli & Neşeli', bgColor: '#67B8E3' },
];

/* ======================== PET CATALOG (7 x 10 = 70 PETS) ======================== */

export const PET_SPECIES_LABELS: { id: PetSpecies; label: string }[] = [
  { id: 'dog', label: 'Köpek' },
  { id: 'cat', label: 'Kedi' },
  { id: 'bird', label: 'Kuş' },
  { id: 'hamster', label: 'Hamster' },
  { id: 'fish', label: 'Balık' },
  { id: 'rabbit', label: 'Tavşan' },
  { id: 'goat', label: 'Keçi' },
];

const SPECIES_VARIANTS: Record<
  PetSpecies,
  Array<{ name: string; b: string; s: string; a: string; p: PetDef['pattern'] }>
> = {
  dog: [
    { name: 'Bal Golden', b: '#E8B96A', s: '#F6DBA8', a: '#5A3A28', p: 'solid' },
    { name: 'Dalmaçyalı', b: '#FAF7F2', s: '#302C2E', a: '#E07A5F', p: 'spot' },
    { name: 'Corgi', b: '#DF8B4C', s: '#FFF5E8', a: '#5A3A28', p: 'tuxedo' },
    { name: 'Husky', b: '#7E8D9E', s: '#F5F7FA', a: '#58B4E8', p: 'tuxedo' },
    { name: 'Çikolata Poodle', b: '#8A5638', s: '#B87B55', a: '#F2849E', p: 'cream' },
    { name: 'Krem Pug', b: '#EAD4B5', s: '#50423B', a: '#E85D75', p: 'tuxedo' },
    { name: 'Siyah Labrador', b: '#3B3A40', s: '#5A5863', a: '#FFD166', p: 'solid' },
    { name: 'Benekli Beagle', b: '#FFF8F0', s: '#B56E3D', a: '#3A322E', p: 'spot' },
    { name: 'Pamuk Bichon', b: '#FFFFFF', s: '#F3ECE4', a: '#7EC8E3', p: 'cream' },
    { name: 'Shiba Inu', b: '#DC853B', s: '#FCEFD9', a: '#D94E4E', p: 'tuxedo' },
  ],
  cat: [
    { name: 'Tekir Turuncu', b: '#F09D51', s: '#C96A2C', a: '#FFF5E8', p: 'stripe' },
    { name: 'Siyam', b: '#F3E7D3', s: '#6B5243', a: '#5BB4E5', p: 'tuxedo' },
    { name: 'Üç Renkli Calico', b: '#FFF8F0', s: '#E07A3D', a: '#3B3538', p: 'calico' },
    { name: 'Gri British', b: '#8E99A6', s: '#677280', a: '#F6BD60', p: 'solid' },
    { name: 'Smokin', b: '#36363D', s: '#FFFFFF', a: '#F2849E', p: 'tuxedo' },
    { name: 'Van Kedisi', b: '#FFFFFF', s: '#E59F65', a: '#6BC5E8', p: 'spot' },
    { name: 'Gümüş Tekir', b: '#C2CBD6', s: '#7F8C9B', a: '#7CC6FE', p: 'stripe' },
    { name: 'Böğürtlen', b: '#A87CA0', s: '#E8D5E5', a: '#FFD166', p: 'cream' },
    { name: 'Krem Persian', b: '#F5DFC5', s: '#E0BA90', a: '#7FC8A9', p: 'cream' },
    { name: 'Gece Panteri', b: '#2F2D36', s: '#524E5E', a: '#F4C95D', p: 'solid' },
  ],
  bird: [
    { name: 'Mavi Muhabbet', b: '#5AB2E8', s: '#CBEBFF', a: '#F6C945', p: 'stripe' },
    { name: 'Limon Kanarya', b: '#FFE066', s: '#FFF5C4', a: '#F2845F', p: 'solid' },
    { name: 'Yeşil Papağan', b: '#5FB878', s: '#A8E0B4', a: '#E85D5D', p: 'gradient' },
    { name: 'Pembe Flamingo', b: '#F48FB1', s: '#FFD1E0', a: '#3B2820', p: 'solid' },
    { name: 'Gökyüzü Sultan', b: '#C8D0D8', s: '#F6E27F', a: '#F27488', p: 'tuxedo' },
    { name: 'Turuncu Cennet', b: '#F49D52', s: '#FFE082', a: '#5FB878', p: 'gradient' },
    { name: 'Beyaz Güvercin', b: '#FFFFFF', s: '#DCE6F0', a: '#F4A261', p: 'solid' },
    { name: 'Lila İspinoz', b: '#A98FD1', s: '#E4D8F6', a: '#FFD166', p: 'spot' },
    { name: 'Tropik Ara', b: '#E64D5A', s: '#4B9CD3', a: '#FFD166', p: 'calico' },
    { name: 'Nane Bülbül', b: '#78C9B5', s: '#D5F4EC', a: '#F4A261', p: 'stripe' },
  ],
  hamster: [
    { name: 'Altın Suriye', b: '#E5A869', s: '#FFF1DE', a: '#F29EB0', p: 'tuxedo' },
    { name: 'Pamuk Beyaz', b: '#FFFFFF', s: '#F0EAE2', a: '#F2A6B8', p: 'cream' },
    { name: 'Gri Roborovski', b: '#A8A9AD', s: '#F7F7F9', a: '#F29EB0', p: 'tuxedo' },
    { name: 'Tarçın', b: '#C9824F', s: '#F5DDC4', a: '#F29EB0', p: 'stripe' },
    { name: 'Krem Şeker', b: '#F2DCBA', s: '#FFF8ED', a: '#F29EB0', p: 'cream' },
    { name: 'Alacalı', b: '#FFF6ED', s: '#B87B4C', a: '#F29EB0', p: 'spot' },
    { name: 'Fındık', b: '#946848', s: '#E8D0B8', a: '#F29EB0', p: 'solid' },
    { name: 'Çikolata', b: '#6E4C3C', s: '#C9A896', a: '#F29EB0', p: 'tuxedo' },
    { name: 'Buz Gri', b: '#C2CDD6', s: '#F4F8FB', a: '#F29EB0', p: 'stripe' },
    { name: 'Şeftali', b: '#F2B494', s: '#FFF0E8', a: '#E87A90', p: 'gradient' },
  ],
  fish: [
    { name: 'Japon Turuncu', b: '#F48C36', s: '#FFE0B2', a: '#FFFFFF', p: 'solid' },
    { name: 'Palyaço Balık', b: '#F26B2E', s: '#FFFFFF', a: '#302C2E', p: 'stripe' },
    { name: 'Mavi Betta', b: '#3A86FF', s: '#90E0EF', a: '#8338EC', p: 'gradient' },
    { name: 'Koi Alacalı', b: '#FFFDF8', s: '#E64D3D', a: '#2F2F38', p: 'calico' },
    { name: 'Altın Melek', b: '#FFD166', s: '#FFF3B0', a: '#5E60CE', p: 'stripe' },
    { name: 'Mercan Tetra', b: '#F25F82', s: '#72EFDD', a: '#FFFFFF', p: 'gradient' },
    { name: 'Zümrüt Guppy', b: '#43AA8B', s: '#F9C74F', a: '#FFFFFF', p: 'spot' },
    { name: 'Lavanta Balık', b: '#9B7EDE', s: '#F3D5FF', a: '#FFFFFF', p: 'gradient' },
    { name: 'İnci Teleskop', b: '#E8EFF5', s: '#A0B9CE', a: '#F2849E', p: 'cream' },
    { name: 'Gece Neon', b: '#2A4B7C', s: '#5AD8E8', a: '#F25C54', p: 'stripe' },
  ],
  rabbit: [
    { name: 'Kar Beyazı', b: '#FFFFFF', s: '#F5DCE4', a: '#E86A87', p: 'solid' },
    { name: 'Krem Lop', b: '#EFE0CC', s: '#F7CFD9', a: '#B58B68', p: 'cream' },
    { name: 'Gri Hollanda', b: '#9AA4B0', s: '#FFFFFF', a: '#F2B5C6', p: 'tuxedo' },
    { name: 'Karamel', b: '#CF8F5F', s: '#FCEAD6', a: '#F29EB0', p: 'tuxedo' },
    { name: 'Benekli', b: '#FFFBF5', s: '#5E4B42', a: '#F2A6B8', p: 'spot' },
    { name: 'Çikolata', b: '#7C533D', s: '#D6B8A3', a: '#F2A6B8', p: 'solid' },
    { name: 'Şeker Pembe', b: '#F8D4E0', s: '#FFFFFF', a: '#E85D88', p: 'cream' },
    { name: 'Lavanta Tüy', b: '#CBB8DE', s: '#F5EEFA', a: '#F2849E', p: 'solid' },
    { name: 'Sarı Papatya', b: '#F2D399', s: '#FFF6E0', a: '#F29EB0', p: 'stripe' },
    { name: 'Gece Kadife', b: '#45434E', s: '#F0ECEF', a: '#F29EB0', p: 'tuxedo' },
  ],
  goat: [
    { name: 'Beyaz Saanen', b: '#FAF7F2', s: '#DFD2C0', a: '#9C826A', p: 'solid' },
    { name: 'Benekli Çiftlik', b: '#FFF9F0', s: '#7F5539', a: '#C8A88A', p: 'spot' },
    { name: 'Karamel Dağ', b: '#C98A55', s: '#F5DEC4', a: '#6E4A2E', p: 'tuxedo' },
    { name: 'Gri Kaya', b: '#9AA1A8', s: '#ECEFF2', a: '#5E5854', p: 'solid' },
    { name: 'Çikolata Keçi', b: '#7A5138', s: '#E0C0A4', a: '#4E3426', p: 'tuxedo' },
    { name: 'Pudra Yavru', b: '#F2DEC8', s: '#FFF7ED', a: '#B08968', p: 'cream' },
    { name: 'Siyah Alaca', b: '#3B3940', s: '#F5F0EA', a: '#9E8D7C', p: 'spot' },
    { name: 'Krem Pamuk', b: '#F4E8D6', s: '#D6C0A4', a: '#A8825E', p: 'cream' },
    { name: 'Alacalı Nubian', b: '#D49A6A', s: '#FFFFFF', a: '#5E402C', p: 'calico' },
    { name: 'Bozkır Keçisi', b: '#A88C70', s: '#F2E5D5', a: '#634D3A', p: 'stripe' },
  ],
};

export const PET_CATALOG: PetDef[] = PET_SPECIES_LABELS.flatMap((sp) =>
  SPECIES_VARIANTS[sp.id].map((v, i) => ({
    id: `${sp.id}-${i + 1}`,
    name: v.name,
    species: sp.id,
    breedLabel: sp.label,
    bodyColor: v.b,
    secondaryColor: v.s,
    accentColor: v.a,
    pattern: v.p,
    variant: i,
  }))
);

export const PET_MAP: Record<string, PetDef> = PET_CATALOG.reduce(
  (acc, p) => {
    acc[p.id] = p;
    return acc;
  },
  {} as Record<string, PetDef>
);

/* ======================== FOOD CATALOG (30 ITEMS) ======================== */

export const FOOD_CATEGORY_LABELS: { id: FoodCategory; label: string }[] = [
  { id: 'main', label: 'Ana Yemek' },
  { id: 'breakfast', label: 'Kahvaltı' },
  { id: 'fruit', label: 'Meyve' },
  { id: 'dessert', label: 'Tatlı' },
  { id: 'drink', label: 'İçecek' },
];

export const FOOD_CATALOG: FoodDef[] = [
  // Ana Yemek (7)
  { id: 'pizza', name: 'Pizza', category: 'main', color: '#F4B942', secondaryColor: '#D94E3B', accentColor: '#E5A960' },
  { id: 'burger', name: 'Hamburger', category: 'main', color: '#D9934E', secondaryColor: '#7A4229', accentColor: '#7CB518' },
  { id: 'soup', name: 'Mercimek Çorba', category: 'main', color: '#F09D42', secondaryColor: '#FFF8F0', accentColor: '#69B578' },
  { id: 'sushi', name: 'Suşi', category: 'main', color: '#FFFFFF', secondaryColor: '#2B3A3F', accentColor: '#F2746B' },
  { id: 'ramen', name: 'Ramen', category: 'main', color: '#F6C96E', secondaryColor: '#C84B4B', accentColor: '#FFFDF7' },
  { id: 'taco', name: 'Taco', category: 'main', color: '#F2C14E', secondaryColor: '#8D5524', accentColor: '#67B868' },
  { id: 'fries', name: 'Patates Kızart.', category: 'main', color: '#F7C948', secondaryColor: '#D9483B', accentColor: '#FFE58A' },

  // Kahvaltı (5)
  { id: 'sandwich', name: 'Sandviç', category: 'breakfast', color: '#E8B87D', secondaryColor: '#7CB518', accentColor: '#E85D5D' },
  { id: 'pancake', name: 'Pankek', category: 'breakfast', color: '#DF9B52', secondaryColor: '#8B4513', accentColor: '#FFE066' },
  { id: 'croissant', name: 'Kruvasan', category: 'breakfast', color: '#E09B4F', secondaryColor: '#F2C48D', accentColor: '#B56E2C' },
  { id: 'eggtoast', name: 'Tost & Yumurta', category: 'breakfast', color: '#D9A066', secondaryColor: '#FFFFFF', accentColor: '#F6BD20' },
  { id: 'salad', name: 'Taze Salata', category: 'breakfast', color: '#6DB86B', secondaryColor: '#E85D5D', accentColor: '#F4C95D' },

  // Meyve (6)
  { id: 'watermelon', name: 'Karpuz', category: 'fruit', color: '#F25F70', secondaryColor: '#4D9E63', accentColor: '#3A2628' },
  { id: 'apple', name: 'Elma', category: 'fruit', color: '#E64D4D', secondaryColor: '#7CB518', accentColor: '#8B5A3C' },
  { id: 'strawberry', name: 'Çilek', category: 'fruit', color: '#E83F6F', secondaryColor: '#5EB86E', accentColor: '#FFE066' },
  { id: 'banana', name: 'Muz', category: 'fruit', color: '#F7D046', secondaryColor: '#8C6239', accentColor: '#FFF3B0' },
  { id: 'grapes', name: 'Üzüm', category: 'fruit', color: '#8A56AC', secondaryColor: '#C49AD9', accentColor: '#69B578' },
  { id: 'orange', name: 'Portakal', category: 'fruit', color: '#F59331', secondaryColor: '#69B578', accentColor: '#FFD180' },

  // Tatlı (5)
  { id: 'cake', name: 'Çilekli Pasta', category: 'dessert', color: '#FFE5EC', secondaryColor: '#F27496', accentColor: '#E83F6F' },
  { id: 'icecream', name: 'Dondurma', category: 'dessert', color: '#F497B6', secondaryColor: '#D9A066', accentColor: '#A3E4D7' },
  { id: 'donut', name: 'Donut', category: 'dessert', color: '#F284B6', secondaryColor: '#D99B5E', accentColor: '#FFE066' },
  { id: 'cupcake', name: 'Cupcake', category: 'dessert', color: '#B388EB', secondaryColor: '#F49D6E', accentColor: '#E83F6F' },
  { id: 'cookie', name: 'Kurabiye', category: 'dessert', color: '#DDA15E', secondaryColor: '#5A3722', accentColor: '#F2CC8F' },

  // İçecek (7)
  { id: 'milk', name: 'Süt', category: 'drink', color: '#FFFFFF', secondaryColor: '#8CC6EC', accentColor: '#E8F4FA', isDrink: true },
  { id: 'juice', name: 'Portakal Suyu', category: 'drink', color: '#FFA940', secondaryColor: '#FFD666', accentColor: '#69B578', isDrink: true },
  { id: 'lemonade', name: 'Limonata', category: 'drink', color: '#FFF07C', secondaryColor: '#80D4F4', accentColor: '#FFFFFF', isDrink: true },
  { id: 'hotchoco', name: 'Sıcak Çikolata', category: 'drink', color: '#7D4E38', secondaryColor: '#F26B5E', accentColor: '#FFF5E8', isDrink: true },
  { id: 'tea', name: 'Türk Çayı', category: 'drink', color: '#C84B31', secondaryColor: '#FFFFFF', accentColor: '#FFE3B3', isDrink: true },
  { id: 'coffee', name: 'Latte Kahve', category: 'drink', color: '#B07D56', secondaryColor: '#FFFFFF', accentColor: '#E8D5C4', isDrink: true },
  { id: 'smoothie', name: 'Orman Smoothie', category: 'drink', color: '#D17BB2', secondaryColor: '#F7D0E8', accentColor: '#69B578', isDrink: true },
];

export const FOOD_MAP: Record<string, FoodDef> = FOOD_CATALOG.reduce(
  (acc, f) => {
    acc[f.id] = f;
    return acc;
  },
  {} as Record<string, FoodDef>
);

/* ======================== INITIAL STATE ======================== */

export function createInitialMainCharacter(): CharacterState {
  return {
    id: 'main',
    name: 'Mina',
    room: 'living',
    x: 420,
    y: 525,
    targetX: 420,
    targetY: 525,
    facing: 1,
    pose: 'stand',
    attachedFurnitureId: null,
    heldFoodId: null,
    eatBites: 0,
    isEating: false,
    appearance: {
      skin: '#F8D2B4',
      hairStyle: 2,
      hairColor: '#6B4226',
      eyeStyle: 0,
      eyeColor: '#3B2820',
      mouthStyle: 0,
      blush: true,
    },
    outfit: {
      dress: 'dress-1',
      top: null,
      pants: null,
      skirt: null,
      pajama: null,
      coat: null,
      shoes: 'shoe-2',
      hat: null,
      glasses: null,
      bag: 'bag-2',
      jewelry: 'jew-1',
    },
  };
}

export function createInitialRoommate(): CharacterState {
  return {
    id: 'roommate',
    name: 'Efe',
    room: 'living',
    x: 690,
    y: 530,
    targetX: 690,
    targetY: 530,
    facing: -1,
    pose: 'stand',
    attachedFurnitureId: null,
    heldFoodId: null,
    eatBites: 0,
    isEating: false,
    appearance: {
      skin: '#F0BE96',
      hairStyle: 8,
      hairColor: '#3A261A',
      eyeStyle: 1,
      eyeColor: '#4D9078',
      mouthStyle: 1,
      blush: true,
    },
    outfit: {
      dress: null,
      top: 'top-4',
      pants: 'pants-1',
      skirt: null,
      pajama: null,
      coat: null,
      shoes: 'shoe-1',
      hat: 'hat-3',
      glasses: null,
      bag: null,
      jewelry: null,
    },
  };
}

export function createInitialFurniture(): PlacedFurniture[] {
  return [
    // Salon
    { uid: 'init-l-rug', defId: 'bedrug-12', room: 'living', x: 580, y: 585, flipped: false, zIndex: 1 },
    { uid: 'init-l-art', defId: 'storage-3', room: 'living', x: 585, y: 205, flipped: false, zIndex: 3 },
    { uid: 'init-l-sofa', defId: 'sofa-1', room: 'living', x: 520, y: 465, flipped: false, zIndex: 5 },
    { uid: 'init-l-coffee', defId: 'table-2', room: 'living', x: 585, y: 540, flipped: false, zIndex: 6 },
    { uid: 'init-l-lamp', defId: 'lamp-2', room: 'living', x: 355, y: 425, flipped: false, zIndex: 4, isOn: true },
    { uid: 'init-l-pc', defId: 'elec-7', room: 'living', x: 205, y: 465, flipped: false, zIndex: 5 },
    { uid: 'init-l-tv', defId: 'elec-1', room: 'living', x: 960, y: 445, flipped: false, zIndex: 5, isOn: true, tvChannel: 0 },
    { uid: 'init-l-plant', defId: 'storage-2', room: 'living', x: 970, y: 225, flipped: false, zIndex: 3 },

    // Mutfak
    { uid: 'init-k-table', defId: 'table-9', room: 'kitchen', x: 600, y: 520, flipped: false, zIndex: 5 },
    { uid: 'init-k-chair1', defId: 'sofa-3', room: 'kitchen', x: 465, y: 505, flipped: false, zIndex: 4 },
    { uid: 'init-k-chair2', defId: 'sofa-6', room: 'kitchen', x: 735, y: 505, flipped: true, zIndex: 4 },
    { uid: 'init-k-lamp', defId: 'lamp-10', room: 'kitchen', x: 600, y: 120, flipped: false, zIndex: 3, isOn: true },
    { uid: 'init-k-shelf', defId: 'storage-5', room: 'kitchen', x: 950, y: 225, flipped: false, zIndex: 3 },

    // Yatak Odası
    { uid: 'init-b-rug', defId: 'bedrug-14', room: 'bedroom', x: 590, y: 590, flipped: false, zIndex: 1 },
    { uid: 'init-b-bed', defId: 'bedrug-5', room: 'bedroom', x: 455, y: 470, flipped: false, zIndex: 5 },
    { uid: 'init-b-cab', defId: 'storage-1', room: 'bedroom', x: 925, y: 425, flipped: false, zIndex: 4 },
    { uid: 'init-b-lamp', defId: 'lamp-5', room: 'bedroom', x: 290, y: 425, flipped: false, zIndex: 4, isOn: true },
    { uid: 'init-b-art', defId: 'storage-6', room: 'bedroom', x: 455, y: 205, flipped: false, zIndex: 3 },
    { uid: 'init-b-chan', defId: 'lamp-11', room: 'bedroom', x: 730, y: 118, flipped: false, zIndex: 3, isOn: true },

    // Banyo
    { uid: 'init-ba-rug', defId: 'bedrug-11', room: 'bathroom', x: 560, y: 585, flipped: false, zIndex: 1 },
    { uid: 'init-ba-cab', defId: 'storage-10', room: 'bathroom', x: 960, y: 430, flipped: false, zIndex: 4 },
    { uid: 'init-ba-lamp', defId: 'lamp-12', room: 'bathroom', x: 600, y: 118, flipped: false, zIndex: 3, isOn: true },
  ];
}

export function createInitialFoods(): PlacedFood[] {
  return [
    { uid: 'init-f1', foodId: 'pizza', room: 'kitchen', x: 555, y: 478, bites: 0 },
    { uid: 'init-f2', foodId: 'cake', room: 'kitchen', x: 625, y: 476, bites: 0 },
    { uid: 'init-f3', foodId: 'juice', room: 'kitchen', x: 668, y: 468, bites: 0 },
    { uid: 'init-f4', foodId: 'apple', room: 'kitchen', x: 515, y: 475, bites: 0 },
    { uid: 'init-f5', foodId: 'donut', room: 'living', x: 585, y: 510, bites: 0 },
  ];
}

export function createInitialPets() {
  return [
    {
      uid: 'init-pet-cat',
      defId: 'cat-1',
      room: 'living' as RoomId,
      x: 240,
      y: 560,
      targetX: 240,
      targetY: 560,
      facing: 1 as const,
      isHopping: false,
      heartsTrigger: 0,
    },
    {
      uid: 'init-pet-fish',
      defId: 'fish-2',
      room: 'living' as RoomId,
      x: 805,
      y: 525,
      targetX: 805,
      targetY: 525,
      facing: 1 as const,
      isHopping: false,
      heartsTrigger: 0,
    },
  ];
}
