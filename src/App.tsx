import React, { useCallback, useEffect, useMemo, useRef, useState } from 'react';
import {
  ArrowDown,
  ArrowUp,
  FlipHorizontal2,
  MapPin,
  Monitor,
  Moon,
  PawPrint,
  RotateCcw,
  Shirt,
  Sofa,
  Sun,
  Trash2,
  Tv,
  UserPlus,
  Users,
  Utensils,
  Volume2,
  VolumeX,
} from 'lucide-react';
import { CatalogDrawer } from './components/CatalogDrawer';
import { CharacterSvg } from './components/CharacterSvg';
import { CityMapModal } from './components/CityMapModal';
import { ComputerModal } from './components/ComputerModal';
import { FoodSvg } from './components/FoodSvg';
import { FurnitureSvg } from './components/FurnitureSvg';
import { PetSvg } from './components/PetSvg';
import { PWAInstallButton } from './components/PWAInstallButton';
import { RoomBackdrop } from './components/RoomBackdrop';
import {
  createInitialFoods,
  createInitialFurniture,
  createInitialMainCharacter,
  createInitialPets,
  createInitialRoommate,
  FOOD_MAP,
  FURNITURE_MAP,
  PET_MAP,
  ROOMS,
  TV_CHANNELS,
} from './game/catalogs';
import { sound } from './game/sound';
import type {
  AdoptedPet,
  CharacterState,
  ClothingItem,
  DrawerTab,
  FloatingEffect,
  GameSaveData,
  PlacedFood,
  PlacedFurniture,
  RoomId,
} from './game/types';

const SAVE_KEY = 'minik-evim-save-v1';
const WORLD_W = 1200;
const WORLD_H = 680;

function makeUid(prefix: string) {
  return `${prefix}-${Date.now().toString(36)}-${Math.random().toString(36).slice(2, 6)}`;
}

function clamp(v: number, min: number, max: number) {
  return Math.max(min, Math.min(max, v));
}

function loadSave(): Partial<GameSaveData> | null {
  try {
    const raw = localStorage.getItem(SAVE_KEY);
    if (!raw) return null;
    return JSON.parse(raw) as Partial<GameSaveData>;
  } catch {
    return null;
  }
}

type DragState =
  | { type: 'furniture'; uid: string; offsetX: number; offsetY: number; moved: boolean }
  | { type: 'pet'; uid: string; offsetX: number; offsetY: number; moved: boolean }
  | { type: 'food'; uid: string; offsetX: number; offsetY: number; moved: boolean }
  | { type: 'newFurniture'; defId: string; clientX: number; clientY: number; moved: boolean };

export default function App() {
  const saved = useMemo(() => loadSave(), []);

  const [activeRoom, setActiveRoom] = useState<RoomId>(saved?.activeRoom ?? 'living');
  const [drawerTab, setDrawerTab] = useState<DrawerTab>(null);
  const [isNight, setIsNight] = useState<boolean>(saved?.isNight ?? false);
  const [muted, setMuted] = useState<boolean>(saved?.muted ?? false);
  const [showResetModal, setShowResetModal] = useState(false);
  const [showCityMap, setShowCityMap] = useState(false);
  const [showComputer, setShowComputer] = useState(false);

  const [mainChar, setMainChar] = useState<CharacterState>(
    () => saved?.mainChar ?? createInitialMainCharacter()
  );
  const [roommate, setRoommate] = useState<CharacterState | null>(
    () => (saved && 'roommate' in saved ? saved.roommate ?? null : null)
  );
  const [activeCharId, setActiveCharId] = useState<'main' | 'roommate'>(
    saved?.activeCharId === 'roommate' && saved?.roommate ? 'roommate' : 'main'
  );

  const [furniture, setFurniture] = useState<PlacedFurniture[]>(() => {
    const base = saved?.furniture ?? createInitialFurniture();
    const hasPc = base.some((f) => FURNITURE_MAP[f.defId]?.isComputer);
    if (!hasPc) {
      return [
        ...base,
        { uid: 'init-l-pc', defId: 'elec-7', room: 'living', x: 205, y: 465, flipped: false, zIndex: 5 },
      ];
    }
    return base;
  });
  const [pets, setPets] = useState<AdoptedPet[]>(
    () => saved?.pets ?? createInitialPets()
  );
  const [foods, setFoods] = useState<PlacedFood[]>(
    () => saved?.foods ?? createInitialFoods()
  );

  const [selectedFurnitureUid, setSelectedFurnitureUid] = useState<string | null>(null);
  const [selectedPetUid, setSelectedPetUid] = useState<string | null>(null);
  const [effects, setEffects] = useState<FloatingEffect[]>([]);
  const [dragState, setDragState] = useState<DragState | null>(null);

  const svgRef = useRef<SVGSVGElement | null>(null);
  const keysPressedRef = useRef<Set<string>>(new Set());
  const stepSoundTickRef = useRef<number>(0);

  const activeChar = activeCharId === 'roommate' && roommate ? roommate : mainChar;

  const spawnEffect = useCallback(
    (type: FloatingEffect['type'], x: number, y: number, room: RoomId, text?: string) => {
      const id = makeUid('fx');
      setEffects((prev) => [...prev.slice(-18), { id, type, x, y, room, text }]);
      window.setTimeout(() => {
        setEffects((prev) => prev.filter((e) => e.id !== id));
      }, 1500);
    },
    []
  );

  const updateCharById = useCallback(
    (id: 'main' | 'roommate', updater: (c: CharacterState) => CharacterState) => {
      if (id === 'main') {
        setMainChar((prev) => updater(prev));
      } else {
        setRoommate((prev) => (prev ? updater(prev) : prev));
      }
    },
    []
  );

  const updateActiveChar = useCallback(
    (updater: (c: CharacterState) => CharacterState) => {
      updateCharById(activeCharId === 'roommate' && roommate ? 'roommate' : 'main', updater);
    },
    [activeCharId, roommate, updateCharById]
  );

  /* Convert screen client coordinates into SVG world coordinates */
  const clientToSvg = useCallback((clientX: number, clientY: number) => {
    const svg = svgRef.current;
    if (!svg) return { x: 600, y: 500 };
    const ctm = svg.getScreenCTM();
    if (!ctm) return { x: 600, y: 500 };
    const pt = svg.createSVGPoint();
    pt.x = clientX;
    pt.y = clientY;
    const res = pt.matrixTransform(ctm.inverse());
    return { x: res.x, y: res.y };
  }, []);

  /* Auto-save to localStorage */
  useEffect(() => {
    const timer = window.setTimeout(() => {
      const payload: GameSaveData = {
        activeRoom,
        isNight,
        muted,
        mainChar,
        roommate,
        activeCharId,
        furniture,
        pets,
        foods,
      };
      try {
        localStorage.setItem(SAVE_KEY, JSON.stringify(payload));
      } catch {
        // Ignore storage quota issues
      }
    }, 350);
    return () => window.clearTimeout(timer);
  }, [activeRoom, isNight, muted, mainChar, roommate, activeCharId, furniture, pets, foods]);

  /* Keyboard Arrow/WASD movement */
  useEffect(() => {
    const onKeyDown = (e: KeyboardEvent) => {
      if (['ArrowUp', 'ArrowDown', 'ArrowLeft', 'ArrowRight'].includes(e.key)) {
        e.preventDefault();
        keysPressedRef.current.add(e.key);
      } else if (['w', 'a', 's', 'd', 'W', 'A', 'S', 'D'].includes(e.key)) {
        keysPressedRef.current.add(e.key.toLowerCase());
      }
    };
    const onKeyUp = (e: KeyboardEvent) => {
      keysPressedRef.current.delete(e.key);
      keysPressedRef.current.delete(e.key.toLowerCase());
    };
    window.addEventListener('keydown', onKeyDown);
    window.addEventListener('keyup', onKeyUp);
    return () => {
      window.removeEventListener('keydown', onKeyDown);
      window.removeEventListener('keyup', onKeyUp);
    };
  }, []);

  /* Smooth game loop for character walking & keyboard control */
  useEffect(() => {
    const interval = window.setInterval(() => {
      const keys = keysPressedRef.current;
      const moveX =
        (keys.has('ArrowRight') || keys.has('d') ? 1 : 0) -
        (keys.has('ArrowLeft') || keys.has('a') ? 1 : 0);
      const moveY =
        (keys.has('ArrowDown') || keys.has('s') ? 1 : 0) -
        (keys.has('ArrowUp') || keys.has('w') ? 1 : 0);

      const stepChar = (c: CharacterState, isControlled: boolean): CharacterState => {
        if (isControlled && (moveX !== 0 || moveY !== 0)) {
          const speed = 10;
          const nx = clamp(c.x + moveX * speed, 90, WORLD_W - 90);
          const ny = clamp(c.y + moveY * speed * 0.72, 430, WORLD_H - 36);
          stepSoundTickRef.current += 1;
          if (stepSoundTickRef.current % 10 === 0) {
            sound.step(muted);
          }
          return {
            ...c,
            room: activeRoom,
            x: nx,
            y: ny,
            targetX: nx,
            targetY: ny,
            facing: moveX !== 0 ? (moveX > 0 ? 1 : -1) : c.facing,
            pose: 'walk',
            attachedFurnitureId: null,
          };
        }

        if (c.pose === 'sit' || c.pose === 'sleep') {
          return c;
        }

        const dx = c.targetX - c.x;
        const dy = c.targetY - c.y;
        const dist = Math.hypot(dx, dy);
        if (dist > 4) {
          const speed = 8.5;
          const ratio = Math.min(1, speed / dist);
          stepSoundTickRef.current += 1;
          if (stepSoundTickRef.current % 12 === 0 && c.room === activeRoom) {
            sound.step(muted);
          }
          return {
            ...c,
            x: c.x + dx * ratio,
            y: c.y + dy * ratio,
            facing: Math.abs(dx) > 1 ? (dx > 0 ? 1 : -1) : c.facing,
            pose: 'walk',
          };
        }
        if (c.pose === 'walk') {
          return { ...c, pose: 'stand', x: c.targetX, y: c.targetY };
        }
        return c;
      };

      setMainChar((prev) => stepChar(prev, activeCharId === 'main' || !roommate));
      setRoommate((prev) => (prev ? stepChar(prev, activeCharId === 'roommate') : null));
    }, 33);

    return () => window.clearInterval(interval);
  }, [activeCharId, activeRoom, muted, roommate]);

  /* Sleep Zzz particle loop */
  useEffect(() => {
    const t = window.setInterval(() => {
      if (mainChar.pose === 'sleep' && mainChar.room === activeRoom) {
        spawnEffect('zzz', mainChar.x + 28, mainChar.y - 68, mainChar.room, 'Zzz');
      }
      if (roommate && roommate.pose === 'sleep' && roommate.room === activeRoom) {
        spawnEffect('zzz', roommate.x + 28, roommate.y - 68, roommate.room, 'Zzz');
      }
    }, 1800);
    return () => window.clearInterval(t);
  }, [mainChar, roommate, activeRoom, spawnEffect]);

  /* Autonomous pet wandering loop */
  useEffect(() => {
    const moveTimer = window.setInterval(() => {
      setPets((prev) =>
        prev.map((p) => {
          const def = PET_MAP[p.defId];
          if (!def || def.species === 'fish') return p;
          if (Math.random() < 0.45) return p;
          const minY = def.species === 'bird' ? 240 : 485;
          const maxY = def.species === 'bird' ? 500 : 620;
          const nextX = clamp(p.x + (Math.random() - 0.5) * 260, 110, WORLD_W - 110);
          const nextY = clamp(p.y + (Math.random() - 0.5) * 90, minY, maxY);
          return {
            ...p,
            targetX: nextX,
            targetY: nextY,
            facing: nextX >= p.x ? 1 : -1,
          };
        })
      );
    }, 3200);

    const stepTimer = window.setInterval(() => {
      setPets((prev) =>
        prev.map((p) => {
          if (dragState?.type === 'pet' && dragState.uid === p.uid) return p;
          const def = PET_MAP[p.defId];
          if (!def || def.species === 'fish') return p;
          const dx = p.targetX - p.x;
          const dy = p.targetY - p.y;
          const dist = Math.hypot(dx, dy);
          if (dist < 3) return p;
          const speed = def.species === 'bird' ? 2.4 : 1.7;
          const ratio = Math.min(1, speed / dist);
          return {
            ...p,
            x: p.x + dx * ratio,
            y: p.y + dy * ratio,
          };
        })
      );
    }, 45);

    return () => {
      window.clearInterval(moveTimer);
      window.clearInterval(stepTimer);
    };
  }, [dragState]);

  /* Global pointer move & up for smooth drag & drop */
  useEffect(() => {
    if (!dragState) return;

    const onMove = (e: PointerEvent) => {
      if (dragState.type === 'newFurniture') {
        setDragState({ ...dragState, clientX: e.clientX, clientY: e.clientY, moved: true });
        return;
      }
      const pt = clientToSvg(e.clientX, e.clientY);
      if (dragState.type === 'furniture') {
        const nx = clamp(pt.x - dragState.offsetX, 60, WORLD_W - 60);
        const ny = clamp(pt.y - dragState.offsetY, 60, WORLD_H - 32);
        setDragState({ ...dragState, moved: true });
        setFurniture((prev) =>
          prev.map((f) => (f.uid === dragState.uid ? { ...f, x: nx, y: ny } : f))
        );
      } else if (dragState.type === 'pet') {
        const nx = clamp(pt.x - dragState.offsetX, 70, WORLD_W - 70);
        const ny = clamp(pt.y - dragState.offsetY, 160, WORLD_H - 32);
        setDragState({ ...dragState, moved: true });
        setPets((prev) =>
          prev.map((p) => (p.uid === dragState.uid ? { ...p, x: nx, y: ny, targetX: nx, targetY: ny } : p))
        );
      } else if (dragState.type === 'food') {
        const nx = clamp(pt.x - dragState.offsetX, 60, WORLD_W - 60);
        const ny = clamp(pt.y - dragState.offsetY, 140, WORLD_H - 30);
        setDragState({ ...dragState, moved: true });
        setFoods((prev) =>
          prev.map((fd) => (fd.uid === dragState.uid ? { ...fd, x: nx, y: ny } : fd))
        );
      }
    };

    const onUp = (e: PointerEvent) => {
      if (dragState.type === 'newFurniture' && dragState.moved) {
        const svgEl = svgRef.current;
        if (svgEl) {
          const rect = svgEl.getBoundingClientRect();
          if (
            e.clientX >= rect.left &&
            e.clientX <= rect.right &&
            e.clientY >= rect.top &&
            e.clientY <= rect.bottom
          ) {
            const pt = clientToSvg(e.clientX, e.clientY);
            const def = FURNITURE_MAP[dragState.defId];
            if (def) {
              const newItem: PlacedFurniture = {
                uid: makeUid('furn'),
                defId: def.id,
                room: activeRoom,
                x: clamp(pt.x, 80, WORLD_W - 80),
                y: clamp(pt.y, def.isWall ? 95 : 220, WORLD_H - 40),
                flipped: false,
                zIndex: def.isFloorRug ? 1 : def.isWall ? 3 : 6,
                isOn: def.isLamp || def.isTv ? true : undefined,
                tvChannel: def.isTv ? 0 : undefined,
              };
              setFurniture((prev) => [...prev, newItem]);
              setSelectedFurnitureUid(newItem.uid);
              sound.place(muted);
            }
          }
        }
      } else if (dragState.moved) {
        sound.place(muted);
      }
      setDragState(null);
    };

    window.addEventListener('pointermove', onMove);
    window.addEventListener('pointerup', onUp);
    return () => {
      window.removeEventListener('pointermove', onMove);
      window.removeEventListener('pointerup', onUp);
    };
  }, [dragState, clientToSvg, activeRoom, muted]);

  /* Room switch brings active character gently into the selected room */
  const handleSwitchRoom = (roomId: RoomId) => {
    setActiveRoom(roomId);
    setSelectedFurnitureUid(null);
    setSelectedPetUid(null);
    sound.pop(muted);
    updateActiveChar((c) => ({
      ...c,
      room: roomId,
      pose: 'stand',
      attachedFurnitureId: null,
      x: 420,
      y: 530,
      targetX: 420,
      targetY: 530,
    }));
  };

  /* Toggle / add Roommate */
  const handleToggleRoommate = () => {
    if (!roommate) {
      const rm = createInitialRoommate();
      rm.room = activeRoom;
      setRoommate(rm);
      setActiveCharId('roommate');
      sound.sparkle(muted);
      spawnEffect('sparkle', rm.x, rm.y - 90, activeRoom, 'Merhaba!');
    } else if (activeCharId === 'main') {
      setActiveCharId('roommate');
      setActiveRoom(roommate.room);
      sound.pop(muted);
    } else {
      setActiveCharId('main');
      setActiveRoom(mainChar.room);
      sound.pop(muted);
    }
  };

  const handleRemoveRoommate = () => {
    setRoommate(null);
    setActiveCharId('main');
    sound.trash(muted);
  };

  /* Floor click -> walk active character there */
  const handleStageClick = (e: React.MouseEvent<SVGSVGElement>) => {
    if (dragState) return;
    setSelectedFurnitureUid(null);
    setSelectedPetUid(null);
    const pt = clientToSvg(e.clientX, e.clientY);
    const tx = clamp(pt.x, 90, WORLD_W - 90);
    const ty = clamp(pt.y, 445, WORLD_H - 36);
    sound.pop(muted);
    updateActiveChar((c) => ({
      ...c,
      room: activeRoom,
      targetX: tx,
      targetY: ty,
      pose: 'walk',
      attachedFurnitureId: null,
      facing: tx >= c.x ? 1 : -1,
    }));
  };

  /* Wardrobe handlers */
  const handleUpdateAppearance = (patch: Partial<CharacterState['appearance']>) => {
    sound.pop(muted);
    updateActiveChar((c) => ({ ...c, appearance: { ...c.appearance, ...patch } }));
  };

  const handleToggleClothing = (item: ClothingItem) => {
    sound.sparkle(muted);
    updateActiveChar((c) => {
      const nextOutfit = { ...c.outfit };
      const isAlreadyWorn = nextOutfit[item.category] === item.id;
      if (isAlreadyWorn) {
        nextOutfit[item.category] = null;
      } else {
        // Mutual exclusion rules so outfits always look neat!
        if (item.category === 'dress') {
          nextOutfit.top = null;
          nextOutfit.pants = null;
          nextOutfit.skirt = null;
          nextOutfit.pajama = null;
        } else if (item.category === 'pajama') {
          nextOutfit.dress = null;
          nextOutfit.top = null;
          nextOutfit.pants = null;
          nextOutfit.skirt = null;
          nextOutfit.coat = null;
        } else if (item.category === 'top') {
          nextOutfit.dress = null;
          nextOutfit.pajama = null;
        } else if (item.category === 'pants') {
          nextOutfit.dress = null;
          nextOutfit.skirt = null;
          nextOutfit.pajama = null;
        } else if (item.category === 'skirt') {
          nextOutfit.dress = null;
          nextOutfit.pants = null;
          nextOutfit.pajama = null;
        } else if (item.category === 'coat') {
          nextOutfit.pajama = null;
        }
        nextOutfit[item.category] = item.id;
      }
      return { ...c, outfit: nextOutfit };
    });
    spawnEffect('sparkle', activeChar.x, activeChar.y - 80, activeChar.room);
  };

  const handleClearOutfit = () => {
    sound.trash(muted);
    updateActiveChar((c) => ({
      ...c,
      outfit: {
        dress: null,
        top: null,
        pants: null,
        skirt: null,
        pajama: null,
        coat: null,
        shoes: null,
        hat: null,
        glasses: null,
        bag: null,
        jewelry: null,
      },
    }));
  };

  /* Furniture handlers */
  const handleAddFurniture = (defId: string) => {
    const def = FURNITURE_MAP[defId];
    if (!def) return;
    const newItem: PlacedFurniture = {
      uid: makeUid('furn'),
      defId,
      room: activeRoom,
      x: clamp(560 + (Math.random() - 0.5) * 260, 140, WORLD_W - 140),
      y: def.isWall ? 185 : def.isFloorRug ? 580 : 485,
      flipped: false,
      zIndex: def.isFloorRug ? 1 : def.isWall ? 3 : 6,
      isOn: def.isLamp || def.isTv ? true : undefined,
      tvChannel: def.isTv ? 0 : undefined,
    };
    setFurniture((prev) => [...prev, newItem]);
    setSelectedFurnitureUid(newItem.uid);
    sound.place(muted);
  };

  const handleFurnitureClick = (item: PlacedFurniture) => {
    const def = FURNITURE_MAP[item.defId];
    if (!def) return;
    setSelectedFurnitureUid(item.uid);
    setSelectedPetUid(null);

    if (def.isSeatable) {
      sound.pop(muted);
      updateActiveChar((c) => ({
        ...c,
        room: activeRoom,
        x: item.x,
        y: item.y + 18,
        targetX: item.x,
        targetY: item.y + 18,
        pose: 'sit',
        attachedFurnitureId: item.uid,
      }));
    } else if (def.isSleepable) {
      sound.sleep(muted);
      updateActiveChar((c) => ({
        ...c,
        room: activeRoom,
        x: item.x + 8,
        y: item.y - 4,
        targetX: item.x + 8,
        targetY: item.y - 4,
        pose: 'sleep',
        attachedFurnitureId: item.uid,
      }));
      spawnEffect('zzz', item.x + 28, item.y - 54, activeRoom, 'Zzz');
    } else if (def.isTv) {
      const nextOn = !item.isOn;
      sound.tvClick(muted);
      setFurniture((prev) =>
        prev.map((f) => (f.uid === item.uid ? { ...f, isOn: nextOn, tvChannel: f.tvChannel ?? 0 } : f))
      );
    } else if (def.isLamp) {
      const nextOn = !item.isOn;
      sound.lampToggle(muted, nextOn);
      setFurniture((prev) =>
        prev.map((f) => (f.uid === item.uid ? { ...f, isOn: nextOn } : f))
      );
    } else if (def.isComputer) {
      sound.sparkle(muted);
      setShowComputer(true);
    }
  };

  const handleBringGroceriesHome = (foodIds: string[]) => {
    const newItems: PlacedFood[] = foodIds.map((fid, idx) => ({
      uid: makeUid(`gro-${idx}`),
      foodId: fid,
      room: 'kitchen',
      x: clamp(480 + (idx % 6) * 44, 180, WORLD_W - 180),
      y: clamp(465 + Math.floor(idx / 6) * 28, 440, 560),
      bites: 0,
    }));
    setFoods((prev) => [...prev, ...newItems]);
    setActiveRoom('kitchen');
    spawnEffect('sparkle', 560, 420, 'kitchen', 'Eve Geldi!');
  };

  const handleChangeTvChannel = (uid: string) => {
    sound.tvClick(muted);
    setFurniture((prev) =>
      prev.map((f) => {
        if (f.uid !== uid) return f;
        const nextCh = ((f.tvChannel ?? 0) + 1) % TV_CHANNELS.length;
        return { ...f, isOn: true, tvChannel: nextCh };
      })
    );
  };

  /* Pet handlers */
  const handleAdoptPet = (defId: string) => {
    const def = PET_MAP[defId];
    if (!def) return;
    const newPet: AdoptedPet = {
      uid: makeUid('pet'),
      defId,
      room: activeRoom,
      x: clamp(480 + (Math.random() - 0.5) * 320, 140, WORLD_W - 140),
      y: def.species === 'bird' ? 320 : def.species === 'fish' ? 520 : 565,
      targetX: 520,
      targetY: 560,
      facing: 1,
      isHopping: true,
      heartsTrigger: 1,
    };
    setPets((prev) => [...prev, newPet]);
    sound.pet(muted, def.species);
    spawnEffect('heart', newPet.x, newPet.y - 45, activeRoom);
    window.setTimeout(() => {
      setPets((prev) => prev.map((p) => (p.uid === newPet.uid ? { ...p, isHopping: false } : p)));
    }, 500);
  };

  const handlePetClick = (pet: AdoptedPet) => {
    const def = PET_MAP[pet.defId];
    if (!def) return;
    setSelectedPetUid(pet.uid);
    setSelectedFurnitureUid(null);
    sound.pet(muted, def.species);
    setPets((prev) =>
      prev.map((p) => (p.uid === pet.uid ? { ...p, isHopping: true, heartsTrigger: p.heartsTrigger + 1 } : p))
    );
    spawnEffect('heart', pet.x, pet.y - 48, activeRoom);
    spawnEffect('heart', pet.x + 18, pet.y - 60, activeRoom);
    window.setTimeout(() => {
      setPets((prev) => prev.map((p) => (p.uid === pet.uid ? { ...p, isHopping: false } : p)));
    }, 500);
  };

  /* Food handlers */
  const handleGiveFood = (foodId: string, mode: 'hand' | 'place') => {
    const food = FOOD_MAP[foodId];
    if (!food) return;
    if (mode === 'hand') {
      sound.pop(muted);
      updateActiveChar((c) => ({ ...c, heldFoodId: foodId, eatBites: 0, isEating: false }));
    } else {
      const placed: PlacedFood = {
        uid: makeUid('food'),
        foodId,
        room: activeRoom,
        x: clamp(580 + (Math.random() - 0.5) * 180, 180, WORLD_W - 180),
        y: activeRoom === 'kitchen' ? 476 : 515,
        bites: 0,
      };
      setFoods((prev) => [...prev, placed]);
      sound.place(muted);
    }
  };

  const handleEatHeldFood = () => {
    if (!activeChar.heldFoodId) return;
    const food = FOOD_MAP[activeChar.heldFoodId];
    if (!food) return;
    sound.eat(muted, food.isDrink);
    spawnEffect('heart', activeChar.x + 18, activeChar.y - 108, activeChar.room);
    updateActiveChar((c) => ({ ...c, isEating: true }));
    window.setTimeout(() => {
      updateActiveChar((c) => {
        const nextBites = c.eatBites + 1;
        if (nextBites >= 3) {
          return { ...c, heldFoodId: null, eatBites: 0, isEating: false };
        }
        return { ...c, eatBites: nextBites, isEating: false };
      });
    }, 420);
  };

  const handleDropHeldFood = () => {
    if (!activeChar.heldFoodId) return;
    const placed: PlacedFood = {
      uid: makeUid('food'),
      foodId: activeChar.heldFoodId,
      room: activeChar.room,
      x: clamp(activeChar.x + 56 * activeChar.facing, 120, WORLD_W - 120),
      y: clamp(activeChar.y - 6, 460, WORLD_H - 40),
      bites: activeChar.eatBites,
    };
    setFoods((prev) => [...prev, placed]);
    updateActiveChar((c) => ({ ...c, heldFoodId: null, eatBites: 0, isEating: false }));
    sound.place(muted);
  };

  const handlePickUpFood = (pf: PlacedFood) => {
    setFoods((prev) => prev.filter((x) => x.uid !== pf.uid));
    updateActiveChar((c) => ({ ...c, heldFoodId: pf.foodId, eatBites: pf.bites, isEating: false }));
    sound.pop(muted);
  };

  const handleResetGame = () => {
    localStorage.removeItem(SAVE_KEY);
    setActiveRoom('living');
    setIsNight(false);
    setMainChar(createInitialMainCharacter());
    setRoommate(null);
    setActiveCharId('main');
    setFurniture(createInitialFurniture());
    setPets(createInitialPets());
    setFoods(createInitialFoods());
    setSelectedFurnitureUid(null);
    setSelectedPetUid(null);
    setShowResetModal(false);
    sound.sparkle(muted);
  };

  /* Filtered room entities */
  const roomFurniture = useMemo(
    () =>
      furniture
        .filter((f) => f.room === activeRoom)
        .sort((a, b) => a.zIndex - b.zIndex),
    [furniture, activeRoom]
  );
  const roomPets = useMemo(
    () => pets.filter((p) => p.room === activeRoom),
    [pets, activeRoom]
  );
  const roomFoods = useMemo(
    () => foods.filter((f) => f.room === activeRoom),
    [foods, activeRoom]
  );
  const roomChars = useMemo(() => {
    const arr: CharacterState[] = [];
    if (mainChar.room === activeRoom) arr.push(mainChar);
    if (roommate && roommate.room === activeRoom) arr.push(roommate);
    return arr.sort((a, b) => a.y - b.y);
  }, [mainChar, roommate, activeRoom]);

  const selectedFurniture = selectedFurnitureUid
    ? furniture.find((f) => f.uid === selectedFurnitureUid && f.room === activeRoom) ?? null
    : null;
  const selectedFurnitureDef = selectedFurniture ? FURNITURE_MAP[selectedFurniture.defId] : null;
  const activeTvInRoom = roomFurniture.find((f) => FURNITURE_MAP[f.defId]?.isTv && f.isOn);

  const selectedPet = selectedPetUid
    ? pets.find((p) => p.uid === selectedPetUid && p.room === activeRoom) ?? null
    : null;

  return (
    <div className="relative flex h-screen w-screen flex-col overflow-hidden bg-[#FFF5E8]">
      {/* Top Bar */}
      <header className="z-20 flex h-14 shrink-0 items-center justify-between gap-3 border-b-2 border-[#4A3528]/10 bg-[#FFFBF4]/95 px-3 shadow-sm sm:px-5">
        <div className="font-display flex items-center gap-2 text-lg font-bold tracking-tight text-[#4A3528] whitespace-nowrap shrink-0 sm:text-xl">
          Minik Evim
        </div>

        {/* Room Switcher */}
        <nav className="doll-scroll flex items-center gap-1 overflow-x-auto rounded-xl bg-[#F3E7D6] p-1">
          {ROOMS.map((r) => {
            const active = activeRoom === r.id;
            return (
              <button
                key={r.id}
                type="button"
                onClick={() => handleSwitchRoom(r.id)}
                className={`cursor-pointer rounded-lg px-2.5 py-1.5 text-xs font-extrabold transition whitespace-nowrap shrink-0 sm:px-3.5 sm:text-sm ${
                  active
                    ? 'bg-white text-[#4A3528] shadow-sm'
                    : 'text-[#735A4B] hover:text-[#4A3528]'
                }`}
              >
                {r.label}
              </button>
            );
          })}
        </nav>

        {/* Right Utility Controls */}
        <div className="flex shrink-0 items-center gap-1.5">
          <PWAInstallButton />

          <button
            type="button"
            onClick={() => {
              sound.pop(muted);
              setShowCityMap(true);
            }}
            className="flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border-2 border-[#3B9BC4]/40 bg-[#E6F4FC] px-2.5 text-xs font-extrabold text-[#1E6080] transition hover:bg-[#CEEAF9] whitespace-nowrap"
            title="Şehir haritasını aç"
          >
            <MapPin className="h-4 w-4" />
            <span>Dışarı Çık</span>
          </button>

          <button
            type="button"
            onClick={handleToggleRoommate}
            className={`flex h-9 cursor-pointer items-center gap-1.5 rounded-xl border-2 px-2.5 text-xs font-extrabold transition whitespace-nowrap ${
              roommate
                ? 'border-[#9B6B9E]/40 bg-[#F4ECF7] text-[#5C3A60] hover:bg-[#EBDDF0]'
                : 'border-[#E07A5F]/40 bg-[#FFF0EA] text-[#9E4932] hover:bg-[#FEE0D4]'
            }`}
            title={roommate ? 'Aktif karakteri değiştir' : 'Eve 2. karakter (Ev Arkadaşı) ekle'}
          >
            {roommate ? <Users className="h-4 w-4" /> : <UserPlus className="h-4 w-4" />}
            <span className="hidden md:inline">
              {roommate ? activeChar.name : 'Ev Arkadaşı'}
            </span>
          </button>

          {roommate && (
            <button
              type="button"
              onClick={handleRemoveRoommate}
              className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#4A3528]/15 bg-white text-[#8C4A3A] transition hover:bg-[#FEECE6]"
              title="Ev arkadaşını gönder"
              aria-label="Ev arkadaşını gönder"
            >
              <Trash2 className="h-4 w-4" />
            </button>
          )}

          <button
            type="button"
            onClick={() => {
              setIsNight((n) => !n);
              sound.pop(muted);
            }}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#4A3528]/15 bg-white text-[#4A3528] transition hover:bg-[#F5EADE]"
            title={isNight ? 'Gündüz yap' : 'Gece yap'}
            aria-label={isNight ? 'Gündüz yap' : 'Gece yap'}
          >
            {isNight ? <Sun className="h-4 w-4 text-[#E89B2D]" /> : <Moon className="h-4 w-4 text-[#5B6F99]" />}
          </button>

          <button
            type="button"
            onClick={() => setMuted((m) => !m)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#4A3528]/15 bg-white text-[#4A3528] transition hover:bg-[#F5EADE]"
            title={muted ? 'Sesi aç' : 'Sesi kapat'}
            aria-label={muted ? 'Sesi aç' : 'Sesi kapat'}
          >
            {muted ? <VolumeX className="h-4 w-4 text-[#B56555]" /> : <Volume2 className="h-4 w-4" />}
          </button>

          <button
            type="button"
            onClick={() => setShowResetModal(true)}
            className="flex h-9 w-9 cursor-pointer items-center justify-center rounded-xl border border-[#4A3528]/15 bg-white text-[#4A3528] transition hover:bg-[#F5EADE]"
            title="Evi sıfırla"
            aria-label="Evi sıfırla"
          >
            <RotateCcw className="h-4 w-4" />
          </button>
        </div>
      </header>

      {/* Main Interactive Dollhouse Stage */}
      <main className="relative flex min-h-0 flex-1 items-center justify-center overflow-hidden bg-[#F5E6D3]">
        <svg
          ref={svgRef}
          viewBox={`0 0 ${WORLD_W} ${WORLD_H}`}
          preserveAspectRatio="xMidYMid slice"
          className="h-full w-full cursor-pointer touch-none"
          onClick={handleStageClick}
        >
          <RoomBackdrop room={activeRoom} isNight={isNight} />

          {/* Floor rugs render first */}
          {roomFurniture
            .filter((f) => FURNITURE_MAP[f.defId]?.isFloorRug)
            .map((item) => {
              const def = FURNITURE_MAP[item.defId]!;
              const isSel = selectedFurnitureUid === item.uid;
              return (
                <g
                  key={item.uid}
                  transform={`translate(${item.x}, ${item.y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!dragState?.moved) handleFurnitureClick(item);
                  }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    const pt = clientToSvg(e.clientX, e.clientY);
                    setDragState({
                      type: 'furniture',
                      uid: item.uid,
                      offsetX: pt.x - item.x,
                      offsetY: pt.y - item.y,
                      moved: false,
                    });
                  }}
                  style={{ cursor: 'grab' }}
                >
                  {isSel && (
                    <ellipse cx="0" cy="0" rx={def.width * 0.52} ry={def.height * 0.56} fill="none" stroke="#E07A5F" strokeWidth="3" strokeDasharray="7 5" />
                  )}
                  <g transform={`translate(${-def.width / 2}, ${-def.height / 2}) scale(${item.flipped ? -1 : 1}, 1)`} style={{ transformOrigin: `${def.width / 2}px ${def.height / 2}px` }}>
                    <FurnitureSvg defId={item.defId} isOn={item.isOn} tvChannel={item.tvChannel} />
                  </g>
                </g>
              );
            })}

          {/* Wall & regular furniture */}
          {roomFurniture
            .filter((f) => !FURNITURE_MAP[f.defId]?.isFloorRug)
            .map((item) => {
              const def = FURNITURE_MAP[item.defId]!;
              const isSel = selectedFurnitureUid === item.uid;
              return (
                <g
                  key={item.uid}
                  transform={`translate(${item.x}, ${item.y})`}
                  onClick={(e) => {
                    e.stopPropagation();
                    if (!dragState?.moved) handleFurnitureClick(item);
                  }}
                  onPointerDown={(e) => {
                    e.stopPropagation();
                    const pt = clientToSvg(e.clientX, e.clientY);
                    setDragState({
                      type: 'furniture',
                      uid: item.uid,
                      offsetX: pt.x - item.x,
                      offsetY: pt.y - item.y,
                      moved: false,
                    });
                  }}
                  style={{ cursor: 'grab' }}
                >
                  {isSel && (
                    <rect
                      x={-def.width / 2 - 6}
                      y={-def.height / 2 - 6}
                      width={def.width + 12}
                      height={def.height + 12}
                      rx="14"
                      fill="none"
                      stroke="#E07A5F"
                      strokeWidth="3"
                      strokeDasharray="8 5"
                    />
                  )}
                  <g transform={`translate(${-def.width / 2}, ${-def.height / 2})`}>
                    <g transform={item.flipped ? `translate(${def.width}, 0) scale(-1, 1)` : undefined}>
                      <FurnitureSvg defId={item.defId} isOn={item.isOn} tvChannel={item.tvChannel} />
                    </g>
                  </g>
                </g>
              );
            })}

          {/* Adopted Pets */}
          {roomPets.map((pet) => {
            const isSel = selectedPetUid === pet.uid;
            return (
              <g
                key={pet.uid}
                transform={`translate(${pet.x - 42}, ${pet.y - 68})`}
                onClick={(e) => {
                  e.stopPropagation();
                  if (!dragState?.moved) handlePetClick(pet);
                }}
                onPointerDown={(e) => {
                  e.stopPropagation();
                  const pt = clientToSvg(e.clientX, e.clientY);
                  setDragState({
                    type: 'pet',
                    uid: pet.uid,
                    offsetX: pt.x - pet.x,
                    offsetY: pt.y - pet.y,
                    moved: false,
                  });
                }}
                style={{ cursor: 'pointer' }}
              >
                {isSel && (
                  <circle cx="42" cy="46" r="44" fill="none" stroke="#9B6B9E" strokeWidth="2.8" strokeDasharray="7 5" />
                )}
                <PetSvg defId={pet.defId} size={84} facing={pet.facing} isHopping={pet.isHopping} />
              </g>
            );
          })}

          {/* Characters */}
          {roomChars.map((ch) => (
            <g
              key={ch.id}
              transform={`translate(${ch.x - 74}, ${ch.y - 196})`}
              onClick={(e) => {
                e.stopPropagation();
                setActiveCharId(ch.id);
                sound.pop(muted);
              }}
              style={{ cursor: 'pointer' }}
            >
              <CharacterSvg
                character={ch}
                size={148}
                isSelected={ch.id === activeChar.id}
                onFoodClick={() => {
                  if (ch.id === activeChar.id) {
                    handleEatHeldFood();
                  } else {
                    setActiveCharId(ch.id);
                  }
                }}
              />
              {/* Compact name label */}
              {roommate && (
                <text
                  x="74"
                  y="218"
                  textAnchor="middle"
                  fontSize="13"
                  fontWeight="800"
                  fill={ch.id === activeChar.id ? '#E07A5F' : '#5E4436'}
                >
                  {ch.name}
                </text>
              )}
            </g>
          ))}

          {/* Placed Foods */}
          {roomFoods.map((pf) => (
            <g
              key={pf.uid}
              transform={`translate(${pf.x - 24}, ${pf.y - 24})`}
              onClick={(e) => {
                e.stopPropagation();
                if (!dragState?.moved) handlePickUpFood(pf);
              }}
              onPointerDown={(e) => {
                e.stopPropagation();
                const pt = clientToSvg(e.clientX, e.clientY);
                setDragState({
                  type: 'food',
                  uid: pf.uid,
                  offsetX: pt.x - pf.x,
                  offsetY: pt.y - pf.y,
                  moved: false,
                });
              }}
              style={{ cursor: 'grab' }}
            >
              <FoodSvg foodId={pf.foodId} size={48} bites={pf.bites} />
            </g>
          ))}

          {/* Floating Hearts / Zzz / Sparkles */}
          {effects
            .filter((ef) => ef.room === activeRoom)
            .map((ef) => (
              <g
                key={ef.id}
                transform={`translate(${ef.x}, ${ef.y})`}
                pointerEvents="none"
                style={{
                  animation: ef.type === 'zzz' ? 'floatZzz 1.5s ease-out forwards' : 'floatHeart 1.3s ease-out forwards',
                }}
              >
                {ef.type === 'heart' && (
                  <text textAnchor="middle" fontSize="28" fill="#E84A7F">
                    ♥
                  </text>
                )}
                {ef.type === 'sparkle' && (
                  <text textAnchor="middle" fontSize="24" fontWeight="800" fill="#F5A623">
                    {ef.text ?? '✦'}
                  </text>
                )}
                {ef.type === 'zzz' && (
                  <text textAnchor="middle" fontSize="22" fontWeight="800" fill="#6B7EB8">
                    Zzz
                  </text>
                )}
              </g>
            ))}
        </svg>

        {/* Contextual Action Bars (zero clutter, appears only when relevant) */}
        <div className="pointer-events-none absolute top-3 left-3 right-3 z-10 flex flex-wrap items-start justify-between gap-2">
          {/* Selected Furniture Controls */}
          {selectedFurniture && selectedFurnitureDef && (
            <div className="pointer-events-auto flex items-center gap-1.5 rounded-xl border-2 border-[#4A3528]/15 bg-[#FFFBF4]/95 px-2.5 py-1.5 shadow-md">
              <span className="mr-1 text-xs font-extrabold text-[#4A3528]">
                {selectedFurnitureDef.name}
              </span>
              {selectedFurnitureDef.isTv && (
                <button
                  type="button"
                  onClick={() => handleChangeTvChannel(selectedFurniture.uid)}
                  className="flex cursor-pointer items-center gap-1 rounded-lg bg-[#3B82C4] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#2F6FA8]"
                >
                  <Tv className="h-3.5 w-3.5" />
                  Kanal Değiştir
                </button>
              )}
              {selectedFurnitureDef.isComputer && (
                <button
                  type="button"
                  onClick={() => {
                    sound.sparkle(muted);
                    setShowComputer(true);
                  }}
                  className="flex cursor-pointer items-center gap-1 rounded-lg bg-[#5E8AC0] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#4974AA]"
                >
                  <Monitor className="h-3.5 w-3.5" />
                  Oyunları Aç
                </button>
              )}
              <button
                type="button"
                onClick={() =>
                  setFurniture((prev) =>
                    prev.map((f) =>
                      f.uid === selectedFurniture.uid ? { ...f, flipped: !f.flipped } : f
                    )
                  )
                }
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#F3E7D6] text-[#4A3528] hover:bg-[#E7D4BC]"
                title="Çevir"
                aria-label="Çevir"
              >
                <FlipHorizontal2 className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setFurniture((prev) =>
                    prev.map((f) =>
                      f.uid === selectedFurniture.uid ? { ...f, zIndex: f.zIndex + 1 } : f
                    )
                  )
                }
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#F3E7D6] text-[#4A3528] hover:bg-[#E7D4BC]"
                title="Öne al"
                aria-label="Öne al"
              >
                <ArrowUp className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() =>
                  setFurniture((prev) =>
                    prev.map((f) =>
                      f.uid === selectedFurniture.uid
                        ? { ...f, zIndex: Math.max(0, f.zIndex - 1) }
                        : f
                    )
                  )
                }
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#F3E7D6] text-[#4A3528] hover:bg-[#E7D4BC]"
                title="Arkaya al"
                aria-label="Arkaya al"
              >
                <ArrowDown className="h-3.5 w-3.5" />
              </button>
              <button
                type="button"
                onClick={() => {
                  setFurniture((prev) => prev.filter((f) => f.uid !== selectedFurniture.uid));
                  setSelectedFurnitureUid(null);
                  sound.trash(muted);
                }}
                className="flex h-7 w-7 cursor-pointer items-center justify-center rounded-lg bg-[#FDE4DF] text-[#B84333] hover:bg-[#FAD0C7]"
                title="Sil"
                aria-label="Sil"
              >
                <Trash2 className="h-3.5 w-3.5" />
              </button>
            </div>
          )}

          {/* Selected Pet Remove Button */}
          {selectedPet && (
            <div className="pointer-events-auto flex items-center gap-2 rounded-xl border-2 border-[#9B6B9E]/30 bg-[#FFFBF4]/95 px-3 py-1.5 shadow-md">
              <span className="text-xs font-extrabold text-[#4A3528]">
                {PET_MAP[selectedPet.defId]?.name}
              </span>
              <button
                type="button"
                onClick={() => {
                  setPets((prev) => prev.filter((p) => p.uid !== selectedPet.uid));
                  setSelectedPetUid(null);
                  sound.trash(muted);
                }}
                className="flex cursor-pointer items-center gap-1 rounded-lg bg-[#FDE4DF] px-2 py-1 text-xs font-bold text-[#B84333] hover:bg-[#FAD0C7]"
              >
                <Trash2 className="h-3.5 w-3.5" />
                Kaldır
              </button>
            </div>
          )}

          {/* Active TV Channel Quick Button */}
          {activeTvInRoom && !selectedFurnitureDef?.isTv && (
            <div className="pointer-events-auto ml-auto flex items-center gap-2 rounded-xl border-2 border-[#3B82C4]/30 bg-[#FFFBF4]/95 px-3 py-1.5 shadow-md">
              <span className="text-xs font-bold text-[#2F5D8A]">
                TV · {TV_CHANNELS[(activeTvInRoom.tvChannel ?? 0) % TV_CHANNELS.length].title}
              </span>
              <button
                type="button"
                onClick={() => handleChangeTvChannel(activeTvInRoom.uid)}
                className="flex cursor-pointer items-center gap-1 rounded-lg bg-[#3B82C4] px-2.5 py-1 text-xs font-bold text-white hover:bg-[#2F6FA8]"
              >
                <Tv className="h-3.5 w-3.5" />
                Kanal Değiştir
              </button>
            </div>
          )}

          {/* Character Holding Food / Sleeping / Sitting Controls */}
          <div className="pointer-events-auto ml-auto flex items-center gap-2">
            {(activeChar.pose === 'sit' || activeChar.pose === 'sleep') && (
              <button
                type="button"
                onClick={() => {
                  sound.pop(muted);
                  updateActiveChar((c) => ({ ...c, pose: 'stand', y: Math.min(c.y + 42, 590), targetY: Math.min(c.y + 42, 590), attachedFurnitureId: null }));
                }}
                className="cursor-pointer rounded-xl border-2 border-[#4A3528]/15 bg-white px-3 py-1.5 text-xs font-extrabold text-[#4A3528] shadow-md hover:bg-[#F5EADE]"
              >
                {activeChar.pose === 'sleep' ? 'Uyan' : 'Kalk'}
              </button>
            )}

            {activeChar.heldFoodId && (
              <div className="flex items-center gap-1.5 rounded-xl border-2 border-[#E89B2D]/40 bg-[#FFFBF4]/95 px-2.5 py-1.5 shadow-md">
                <FoodSvg foodId={activeChar.heldFoodId} size={26} bites={activeChar.eatBites} />
                <button
                  type="button"
                  onClick={handleEatHeldFood}
                  className="cursor-pointer rounded-lg bg-[#E89B2D] px-2.5 py-1 text-xs font-extrabold text-white hover:bg-[#CF851C]"
                >
                  {FOOD_MAP[activeChar.heldFoodId]?.isDrink ? 'İç' : 'Ye'}
                </button>
                <button
                  type="button"
                  onClick={handleDropHeldFood}
                  className="cursor-pointer rounded-lg bg-[#F3E7D6] px-2.5 py-1 text-xs font-extrabold text-[#4A3528] hover:bg-[#E7D4BC]"
                >
                  Bırak
                </button>
              </div>
            )}
          </div>
        </div>

        {/* Drag preview when dragging new furniture from drawer */}
        {dragState?.type === 'newFurniture' && dragState.moved && (
          <div
            className="pointer-events-none fixed z-50 -translate-x-1/2 -translate-y-1/2 opacity-85"
            style={{ left: dragState.clientX, top: dragState.clientY }}
          >
            <FurnitureSvg defId={dragState.defId} isThumbnail={true} />
          </div>
        )}
      </main>

      {/* Expandable Catalog Drawer */}
      <CatalogDrawer
        activeTab={drawerTab}
        onClose={() => setDrawerTab(null)}
        activeCharacter={activeChar}
        onUpdateAppearance={handleUpdateAppearance}
        onToggleClothing={handleToggleClothing}
        onClearOutfit={handleClearOutfit}
        onAddFurniture={handleAddFurniture}
        onStartDragFurniture={(defId, clientX, clientY) =>
          setDragState({ type: 'newFurniture', defId, clientX, clientY, moved: false })
        }
        onAdoptPet={handleAdoptPet}
        adoptedPetCount={pets.length}
        onGiveFood={handleGiveFood}
      />

      {/* Bottom Dock Toolbar */}
      <footer className="z-30 flex h-[62px] shrink-0 items-center justify-center gap-2 border-t-2 border-[#4A3528]/12 bg-[#FFFBF4] px-3 sm:gap-4">
        {[
          { id: 'dress' as const, label: 'Giydir', icon: Shirt, color: '#E07A5F', bg: '#FFF0EA' },
          { id: 'build' as const, label: 'Ev Kur', icon: Sofa, color: '#3D9970', bg: '#E8F7EF' },
          { id: 'pets' as const, label: 'Hayvanlar', icon: PawPrint, color: '#9B6B9E', bg: '#F5ECF7' },
          { id: 'food' as const, label: 'Yemekler', icon: Utensils, color: '#E89B2D', bg: '#FEF3DF' },
        ].map((tab) => {
          const Icon = tab.icon;
          const active = drawerTab === tab.id;
          return (
            <button
              key={tab.id}
              type="button"
              onClick={() => {
                sound.pop(muted);
                setDrawerTab((cur) => (cur === tab.id ? null : tab.id));
              }}
              className="flex h-11 cursor-pointer items-center gap-2 rounded-2xl border-2 px-4 text-sm font-extrabold transition active:scale-95 sm:px-6"
              style={{
                backgroundColor: active ? tab.color : tab.bg,
                borderColor: active ? tab.color : 'rgba(74,53,40,0.12)',
                color: active ? '#FFFFFF' : '#4A3528',
              }}
            >
              <Icon className="h-4 w-4 sm:h-5 sm:w-5" />
              <span className="whitespace-nowrap">{tab.label}</span>
            </button>
          );
        })}
      </footer>

      {/* City Map Modal (Kuaför, Klinik/Doktor, Süpermarket) */}
      {showCityMap && (
        <CityMapModal
          character={activeChar}
          muted={muted}
          onClose={() => setShowCityMap(false)}
          onUpdateAppearance={handleUpdateAppearance}
          onBringGroceriesHome={handleBringGroceriesHome}
        />
      )}

      {/* Home PC Monitor Mini-Games Modal */}
      {showComputer && (
        <ComputerModal muted={muted} onClose={() => setShowComputer(false)} />
      )}

      {/* Clean In-App Reset Confirmation Modal */}
      {showResetModal && (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#2E2018]/45 p-4 backdrop-blur-xs">
          <div className="w-full max-w-xs rounded-2xl border-2 border-[#4A3528]/15 bg-[#FFFBF4] p-5 text-center shadow-2xl">
            <h3 className="font-display text-lg font-bold text-[#4A3528]">
              Evi Sıfırla
            </h3>
            <p className="mt-1.5 text-sm font-semibold text-[#755C4C]">
              Tüm odalar, kıyafetler ve evcil hayvanlar başlangıç haline dönecek.
            </p>
            <div className="mt-4 flex justify-center gap-2.5">
              <button
                type="button"
                onClick={() => setShowResetModal(false)}
                className="cursor-pointer rounded-xl border border-[#4A3528]/20 bg-white px-4 py-2 text-sm font-bold text-[#4A3528] hover:bg-[#F5EADE]"
              >
                Vazgeç
              </button>
              <button
                type="button"
                onClick={handleResetGame}
                className="cursor-pointer rounded-xl bg-[#D9534F] px-4 py-2 text-sm font-bold text-white hover:bg-[#C23E3A]"
              >
                Sıfırla
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
}
