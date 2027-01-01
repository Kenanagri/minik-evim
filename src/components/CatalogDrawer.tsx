import React, { useState } from 'react';
import { Trash2, X } from 'lucide-react';
import {
  CLOTHING_CATALOG,
  CLOTHING_CATEGORY_LABELS,
  EYE_COLORS,
  EYE_STYLE_LABELS,
  FOOD_CATALOG,
  FOOD_CATEGORY_LABELS,
  FURNITURE_CATALOG,
  FURNITURE_CATEGORY_LABELS,
  HAIR_COLORS,
  HAIR_STYLE_LABELS,
  MOUTH_STYLE_LABELS,
  PET_CATALOG,
  PET_SPECIES_LABELS,
  SKIN_TONES,
} from '../game/catalogs';
import type {
  CharacterState,
  ClothingCategory,
  ClothingItem,
  DrawerTab,
  FoodCategory,
  FurnitureCategory,
  PetSpecies,
} from '../game/types';
import { ClothingThumbSvg } from './CharacterSvg';
import { FoodSvg } from './FoodSvg';
import { FurnitureSvg } from './FurnitureSvg';
import { PetSvg } from './PetSvg';

interface CatalogDrawerProps {
  activeTab: DrawerTab;
  onClose: () => void;
  activeCharacter: CharacterState;
  onUpdateAppearance: (patch: Partial<CharacterState['appearance']>) => void;
  onToggleClothing: (item: ClothingItem) => void;
  onClearOutfit: () => void;
  onAddFurniture: (defId: string) => void;
  onStartDragFurniture: (defId: string, clientX: number, clientY: number) => void;
  onAdoptPet: (defId: string) => void;
  adoptedPetCount: number;
  onGiveFood: (foodId: string, mode: 'hand' | 'place') => void;
}

export const CatalogDrawer: React.FC<CatalogDrawerProps> = ({
  activeTab,
  onClose,
  activeCharacter,
  onUpdateAppearance,
  onToggleClothing,
  onClearOutfit,
  onAddFurniture,
  onStartDragFurniture,
  onAdoptPet,
  adoptedPetCount,
  onGiveFood,
}) => {
  const [dressSection, setDressSection] = useState<'face' | ClothingCategory>('dress');
  const [buildCat, setBuildCat] = useState<FurnitureCategory>('sofas');
  const [petSpecies, setPetSpecies] = useState<PetSpecies>('dog');
  const [foodCat, setFoodCat] = useState<FoodCategory>('main');
  const dragStartRef = React.useRef<{ x: number; y: number } | null>(null);

  if (!activeTab) return null;

  const filteredClothes =
    dressSection === 'face'
      ? []
      : CLOTHING_CATALOG.filter((c) => c.category === dressSection);

  const filteredFurniture = FURNITURE_CATALOG.filter((f) => f.category === buildCat);
  const filteredPets = PET_CATALOG.filter((p) => p.species === petSpecies);
  const filteredFoods = FOOD_CATALOG.filter((f) => f.category === foodCat);

  const titles: Record<Exclude<DrawerTab, null>, string> = {
    dress: `Dolap & Görünüm · ${activeCharacter.name}`,
    build: 'Ev Kur & Dekore Et · 90 Eşya',
    pets: `Hayvan Sahiplen · Evde ${adoptedPetCount} Dost`,
    food: 'Mutfak & Yemekler · 30 Çeşit',
  };

  return (
    <section
      aria-label={titles[activeTab]}
      className="pointer-events-auto relative z-30 flex h-[218px] w-full flex-col border-t-2 border-[#4A3528]/15 bg-[#FFFBF4]/97 shadow-[0_-8px_30px_rgba(74,53,40,0.14)] backdrop-blur-md sm:h-[232px]"
    >
      {/* Drawer Header */}
      <div className="flex items-center justify-between gap-3 border-b border-[#4A3528]/10 px-4 py-2">
        <div className="flex min-w-0 items-center gap-2">
          <h2 className="font-display truncate text-base font-bold text-[#4A3528]">
            {titles[activeTab]}
          </h2>
          {activeTab === 'build' && (
            <span className="hidden text-xs font-semibold text-[#7E6556] sm:inline">
              · Sürükle-bırak veya tıkla
            </span>
          )}
        </div>
        <div className="flex shrink-0 items-center gap-2">
          {activeTab === 'dress' && (
            <button
              type="button"
              onClick={onClearOutfit}
              className="flex cursor-pointer items-center gap-1.5 rounded-lg border border-[#4A3528]/15 bg-white px-2.5 py-1 text-xs font-bold text-[#7A4A3A] transition hover:bg-[#FEECE6] whitespace-nowrap"
            >
              <Trash2 className="h-3.5 w-3.5" />
              Temizle
            </button>
          )}
          <button
            type="button"
            onClick={onClose}
            aria-label="Kapat"
            className="flex h-8 w-8 cursor-pointer items-center justify-center rounded-lg border border-[#4A3528]/15 bg-white text-[#4A3528] transition hover:bg-[#F5E6D6]"
          >
            <X className="h-4 w-4" />
          </button>
        </div>
      </div>

      {/* Category Sub-Tabs */}
      <div className="doll-scroll flex shrink-0 items-center gap-1.5 overflow-x-auto border-b border-[#4A3528]/8 px-4 py-2">
        {activeTab === 'dress' && (
          <>
            <button
              type="button"
              onClick={() => setDressSection('face')}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 ${
                dressSection === 'face'
                  ? 'bg-[#E07A5F] text-white shadow-sm'
                  : 'bg-[#F5EADE] text-[#5E4436] hover:bg-[#EBDAC8]'
              }`}
            >
              Yüz & Saç
            </button>
            {CLOTHING_CATEGORY_LABELS.map((cat) => (
              <button
                key={cat.id}
                type="button"
                onClick={() => setDressSection(cat.id)}
                className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 ${
                  dressSection === cat.id
                    ? 'bg-[#E07A5F] text-white shadow-sm'
                    : 'bg-[#F5EADE] text-[#5E4436] hover:bg-[#EBDAC8]'
                }`}
              >
                {cat.label}
              </button>
            ))}
          </>
        )}

        {activeTab === 'build' &&
          FURNITURE_CATEGORY_LABELS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setBuildCat(cat.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 ${
                buildCat === cat.id
                  ? 'bg-[#3D9970] text-white shadow-sm'
                  : 'bg-[#E6F4EC] text-[#2F614A] hover:bg-[#D2EBDD]'
              }`}
            >
              {cat.label} (15)
            </button>
          ))}

        {activeTab === 'pets' &&
          PET_SPECIES_LABELS.map((sp) => (
            <button
              key={sp.id}
              type="button"
              onClick={() => setPetSpecies(sp.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 ${
                petSpecies === sp.id
                  ? 'bg-[#9B6B9E] text-white shadow-sm'
                  : 'bg-[#F2E9F5] text-[#5E3E61] hover:bg-[#E5D4EB]'
              }`}
            >
              {sp.label} (10)
            </button>
          ))}

        {activeTab === 'food' &&
          FOOD_CATEGORY_LABELS.map((cat) => (
            <button
              key={cat.id}
              type="button"
              onClick={() => setFoodCat(cat.id)}
              className={`cursor-pointer rounded-lg px-3 py-1.5 text-xs font-bold transition whitespace-nowrap shrink-0 ${
                foodCat === cat.id
                  ? 'bg-[#E89B2D] text-white shadow-sm'
                  : 'bg-[#FDF0DB] text-[#784E14] hover:bg-[#F9E1BB]'
              }`}
            >
              {cat.label}
            </button>
          ))}
      </div>

      {/* Scrollable Items Area */}
      <div className="doll-scroll flex-1 overflow-x-auto overflow-y-hidden px-4 py-2.5">
        {/* DRESS UP: Face & Hair */}
        {activeTab === 'dress' && dressSection === 'face' && (
          <div className="flex h-full items-start gap-6">
            {/* Ten Rengi */}
            <div className="shrink-0">
              <div className="mb-1.5 text-[11px] font-extrabold text-[#7E6556]">Ten Rengi</div>
              <div className="grid grid-cols-4 gap-1.5">
                {SKIN_TONES.map((tone) => (
                  <button
                    key={tone}
                    type="button"
                    onClick={() => onUpdateAppearance({ skin: tone })}
                    className={`h-8 w-8 cursor-pointer rounded-full border-2 transition ${
                      activeCharacter.appearance.skin === tone
                        ? 'scale-110 border-[#4A3528] ring-2 ring-[#E07A5F]/40'
                        : 'border-[#4A3528]/25 hover:scale-105'
                    }`}
                    style={{ backgroundColor: tone }}
                    aria-label={`Ten rengi ${tone}`}
                  />
                ))}
              </div>
            </div>

            {/* Saç Rengi */}
            <div className="shrink-0">
              <div className="mb-1.5 text-[11px] font-extrabold text-[#7E6556]">Saç Rengi</div>
              <div className="grid grid-cols-5 gap-1.5">
                {HAIR_COLORS.map((col) => (
                  <button
                    key={col}
                    type="button"
                    onClick={() => onUpdateAppearance({ hairColor: col })}
                    className={`h-8 w-8 cursor-pointer rounded-full border-2 transition ${
                      activeCharacter.appearance.hairColor === col
                        ? 'scale-110 border-[#4A3528] ring-2 ring-[#E07A5F]/40'
                        : 'border-[#4A3528]/25 hover:scale-105'
                    }`}
                    style={{ backgroundColor: col }}
                    aria-label={`Saç rengi ${col}`}
                  />
                ))}
              </div>
            </div>

            {/* Saç Modeli */}
            <div className="shrink-0">
              <div className="mb-1.5 text-[11px] font-extrabold text-[#7E6556]">Saç Modeli</div>
              <div className="grid grid-cols-5 gap-1.5">
                {HAIR_STYLE_LABELS.map((lbl, idx) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => onUpdateAppearance({ hairStyle: idx })}
                    className={`cursor-pointer rounded-lg border px-2 py-1 text-[11px] font-bold whitespace-nowrap transition ${
                      activeCharacter.appearance.hairStyle === idx
                        ? 'border-[#E07A5F] bg-[#E07A5F] text-white'
                        : 'border-[#4A3528]/15 bg-white text-[#4A3528] hover:bg-[#F5EADE]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Göz & Renk */}
            <div className="shrink-0">
              <div className="mb-1.5 text-[11px] font-extrabold text-[#7E6556]">Göz Şekli & Rengi</div>
              <div className="mb-1.5 flex gap-1">
                {EYE_COLORS.map((c) => (
                  <button
                    key={c}
                    type="button"
                    onClick={() => onUpdateAppearance({ eyeColor: c })}
                    className={`h-5 w-5 cursor-pointer rounded-full border ${
                      activeCharacter.appearance.eyeColor === c ? 'border-2 border-[#4A3528]' : 'border-[#4A3528]/25'
                    }`}
                    style={{ backgroundColor: c }}
                    aria-label={`Göz rengi ${c}`}
                  />
                ))}
              </div>
              <div className="grid grid-cols-4 gap-1">
                {EYE_STYLE_LABELS.map((lbl, idx) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => onUpdateAppearance({ eyeStyle: idx })}
                    className={`cursor-pointer rounded-md border px-2 py-0.5 text-[11px] font-bold whitespace-nowrap transition ${
                      activeCharacter.appearance.eyeStyle === idx
                        ? 'border-[#E07A5F] bg-[#E07A5F] text-white'
                        : 'border-[#4A3528]/15 bg-white text-[#4A3528]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
            </div>

            {/* Ağız & Allık */}
            <div className="shrink-0">
              <div className="mb-1.5 text-[11px] font-extrabold text-[#7E6556]">Ağız & Allık</div>
              <div className="grid grid-cols-4 gap-1">
                {MOUTH_STYLE_LABELS.map((lbl, idx) => (
                  <button
                    key={lbl}
                    type="button"
                    onClick={() => onUpdateAppearance({ mouthStyle: idx })}
                    className={`cursor-pointer rounded-md border px-2 py-0.5 text-[11px] font-bold whitespace-nowrap transition ${
                      activeCharacter.appearance.mouthStyle === idx
                        ? 'border-[#E07A5F] bg-[#E07A5F] text-white'
                        : 'border-[#4A3528]/15 bg-white text-[#4A3528]'
                    }`}
                  >
                    {lbl}
                  </button>
                ))}
              </div>
              <button
                type="button"
                onClick={() => onUpdateAppearance({ blush: !activeCharacter.appearance.blush })}
                className={`mt-1.5 cursor-pointer rounded-md border px-2.5 py-0.5 text-[11px] font-bold transition ${
                  activeCharacter.appearance.blush
                    ? 'border-[#F2849E] bg-[#FDE4EB] text-[#B83B60]'
                    : 'border-[#4A3528]/15 bg-white text-[#6D5548]'
                }`}
              >
                Allık: {activeCharacter.appearance.blush ? 'Açık' : 'Kapalı'}
              </button>
            </div>
          </div>
        )}

        {/* DRESS UP: Clothing Grid Row */}
        {activeTab === 'dress' && dressSection !== 'face' && (
          <div className="flex h-full items-center gap-2.5">
            {filteredClothes.map((item) => {
              const worn = activeCharacter.outfit[item.category] === item.id;
              return (
                <button
                  key={item.id}
                  type="button"
                  onClick={() => onToggleClothing(item)}
                  className={`flex h-[96px] w-[88px] shrink-0 cursor-pointer flex-col items-center justify-center rounded-xl border-2 px-1 transition ${
                    worn
                      ? 'border-[#E07A5F] bg-[#FFF0EA] shadow-sm'
                      : 'border-[#4A3528]/12 bg-white hover:border-[#E07A5F]/50 hover:bg-[#FFF9F4]'
                  }`}
                >
                  <ClothingThumbSvg item={item} size={52} />
                  <span className="mt-1 w-full truncate text-center text-[11px] font-bold text-[#4A3528]">
                    {item.name}
                  </span>
                </button>
              );
            })}
          </div>
        )}

        {/* BUILD: Furniture Items (15 per category, click or drag!) */}
        {activeTab === 'build' && (
          <div className="flex h-full items-center gap-2.5">
            {filteredFurniture.map((def) => (
              <button
                key={def.id}
                type="button"
                onClick={(e) => {
                  const start = dragStartRef.current;
                  dragStartRef.current = null;
                  if (start && Math.hypot(e.clientX - start.x, e.clientY - start.y) > 8) {
                    return;
                  }
                  onAddFurniture(def.id);
                }}
                onPointerDown={(e) => {
                  if (e.button !== 0) return;
                  dragStartRef.current = { x: e.clientX, y: e.clientY };
                  onStartDragFurniture(def.id, e.clientX, e.clientY);
                }}
                className="flex h-[98px] w-[104px] shrink-0 cursor-grab flex-col items-center justify-between rounded-xl border-2 border-[#4A3528]/12 bg-white p-2 transition hover:border-[#3D9970] hover:bg-[#F3FBF7] active:cursor-grabbing"
              >
                <div className="flex h-[60px] w-full items-center justify-center overflow-hidden">
                  <FurnitureSvg
                    defId={def.id}
                    width={Math.min(82, def.width * 0.56)}
                    height={Math.min(54, def.height * 0.56)}
                    isOn={true}
                    tvChannel={0}
                    isThumbnail={true}
                  />
                </div>
                <span className="w-full truncate text-center text-[11px] font-bold text-[#4A3528]">
                  {def.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* PETS: Adoptable Pets (10 per species = 70 total) */}
        {activeTab === 'pets' && (
          <div className="flex h-full items-center gap-2.5">
            {filteredPets.map((pet) => (
              <button
                key={pet.id}
                type="button"
                onClick={() => onAdoptPet(pet.id)}
                className="flex h-[98px] w-[96px] shrink-0 cursor-pointer flex-col items-center justify-between rounded-xl border-2 border-[#4A3528]/12 bg-white p-1.5 transition hover:border-[#9B6B9E] hover:bg-[#FAF4FC]"
              >
                <PetSvg defId={pet.id} size={62} isThumbnail={true} />
                <span className="w-full truncate text-center text-[11px] font-bold text-[#4A3528]">
                  {pet.name}
                </span>
              </button>
            ))}
          </div>
        )}

        {/* FOOD: 30 yummy foods & drinks */}
        {activeTab === 'food' && (
          <div className="flex h-full items-center gap-2.5">
            {filteredFoods.map((food) => (
              <div
                key={food.id}
                className="flex h-[100px] w-[104px] shrink-0 flex-col items-center justify-between rounded-xl border-2 border-[#4A3528]/12 bg-white p-1.5 transition hover:border-[#E89B2D]"
              >
                <button
                  type="button"
                  onClick={() => onGiveFood(food.id, 'hand')}
                  className="flex flex-1 cursor-pointer flex-col items-center justify-center"
                  title="Karakterin eline ver"
                >
                  <FoodSvg foodId={food.id} size={42} />
                  <span className="w-full truncate text-center text-[11px] font-bold text-[#4A3528]">
                    {food.name}
                  </span>
                </button>
                <div className="flex w-full gap-1">
                  <button
                    type="button"
                    onClick={() => onGiveFood(food.id, 'hand')}
                    className="flex-1 cursor-pointer rounded bg-[#FCE9C8] py-0.5 text-[10px] font-extrabold text-[#784E14] hover:bg-[#F7D79E]"
                  >
                    Eline
                  </button>
                  <button
                    type="button"
                    onClick={() => onGiveFood(food.id, 'place')}
                    className="flex-1 cursor-pointer rounded bg-[#EDF2F7] py-0.5 text-[10px] font-extrabold text-[#4A5568] hover:bg-[#DCE5EF]"
                  >
                    Masaya
                  </button>
                </div>
              </div>
            ))}
          </div>
        )}
      </div>
    </section>
  );
};
