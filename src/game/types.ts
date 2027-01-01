export type RoomId = 'living' | 'kitchen' | 'bedroom' | 'bathroom';

export type DrawerTab = 'dress' | 'build' | 'pets' | 'food' | null;

export type ClothingCategory =
  | 'dress'
  | 'top'
  | 'pants'
  | 'skirt'
  | 'pajama'
  | 'coat'
  | 'shoes'
  | 'hat'
  | 'glasses'
  | 'bag'
  | 'jewelry';

export interface ClothingItem {
  id: string;
  name: string;
  category: ClothingCategory;
  color: string;
  secondaryColor: string;
  accentColor?: string;
  pattern?: 'solid' | 'stripe' | 'dot' | 'star' | 'heart' | 'plaid' | 'floral' | 'sparkle' | 'fur' | 'bow';
  styleVariant: number;
}

export interface CharacterAppearance {
  skin: string;
  hairStyle: number;
  hairColor: string;
  eyeStyle: number;
  eyeColor: string;
  mouthStyle: number;
  blush: boolean;
}

export interface CharacterOutfit {
  dress: string | null;
  top: string | null;
  pants: string | null;
  skirt: string | null;
  pajama: string | null;
  coat: string | null;
  shoes: string | null;
  hat: string | null;
  glasses: string | null;
  bag: string | null;
  jewelry: string | null;
}

export type CharacterPose = 'stand' | 'walk' | 'sit' | 'sleep';

export interface CharacterState {
  id: 'main' | 'roommate';
  name: string;
  room: RoomId;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  facing: 1 | -1;
  pose: CharacterPose;
  attachedFurnitureId: string | null;
  heldFoodId: string | null;
  eatBites: number;
  isEating: boolean;
  appearance: CharacterAppearance;
  outfit: CharacterOutfit;
}

export type FurnitureCategory =
  | 'sofas'
  | 'tables'
  | 'lamps'
  | 'bedsRugs'
  | 'storageArt'
  | 'electronics';

export type FurnitureKind =
  | 'sofa'
  | 'armchair'
  | 'chair'
  | 'table'
  | 'coffeeTable'
  | 'lamp'
  | 'chandelier'
  | 'bed'
  | 'rug'
  | 'cabinet'
  | 'shelf'
  | 'painting'
  | 'tv'
  | 'speaker'
  | 'console'
  | 'fridgeMini'
  | 'computer';

export type CityLocation = 'map' | 'salon' | 'clinic' | 'market';

export interface FurnitureDef {
  id: string;
  name: string;
  category: FurnitureCategory;
  kind: FurnitureKind;
  color: string;
  secondaryColor: string;
  accentColor: string;
  pattern: 'solid' | 'stripe' | 'tufted' | 'wave' | 'geo' | 'floral' | 'wood' | 'star' | 'check' | 'minimal';
  styleVariant: number;
  width: number;
  height: number;
  isWall?: boolean;
  isFloorRug?: boolean;
  isSeatable?: boolean;
  isSleepable?: boolean;
  isLamp?: boolean;
  isTv?: boolean;
  isComputer?: boolean;
  defaultRoom?: RoomId;
}

export interface PlacedFurniture {
  uid: string;
  defId: string;
  room: RoomId;
  x: number;
  y: number;
  flipped: boolean;
  zIndex: number;
  isOn?: boolean;
  tvChannel?: number;
}

export type PetSpecies =
  | 'dog'
  | 'cat'
  | 'bird'
  | 'hamster'
  | 'fish'
  | 'rabbit'
  | 'goat';

export interface PetDef {
  id: string;
  name: string;
  species: PetSpecies;
  breedLabel: string;
  bodyColor: string;
  secondaryColor: string;
  accentColor: string;
  pattern: 'solid' | 'spot' | 'stripe' | 'calico' | 'tuxedo' | 'cream' | 'gradient';
  variant: number;
}

export interface AdoptedPet {
  uid: string;
  defId: string;
  room: RoomId;
  x: number;
  y: number;
  targetX: number;
  targetY: number;
  facing: 1 | -1;
  isHopping: boolean;
  heartsTrigger: number;
}

export type FoodCategory = 'main' | 'breakfast' | 'fruit' | 'dessert' | 'drink';

export interface FoodDef {
  id: string;
  name: string;
  category: FoodCategory;
  color: string;
  secondaryColor: string;
  accentColor: string;
  isDrink?: boolean;
}

export interface PlacedFood {
  uid: string;
  foodId: string;
  room: RoomId;
  x: number;
  y: number;
  bites: number;
}

export interface FloatingEffect {
  id: string;
  type: 'heart' | 'zzz' | 'sparkle' | 'crumb' | 'note' | 'bubble';
  x: number;
  y: number;
  room: RoomId;
  text?: string;
}

export interface RoomMeta {
  id: RoomId;
  label: string;
  wallTop: string;
  wallBottom: string;
  floorColor: string;
  floorStripe: string;
  accent: string;
  baseboard: string;
}

export interface TvChannelMeta {
  id: number;
  title: string;
  subtitle: string;
  bgColor: string;
}

export interface GameSaveData {
  activeRoom: RoomId;
  isNight: boolean;
  muted: boolean;
  mainChar: CharacterState;
  roommate: CharacterState | null;
  activeCharId: 'main' | 'roommate';
  furniture: PlacedFurniture[];
  pets: AdoptedPet[];
  foods: PlacedFood[];
}
