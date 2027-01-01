import React, { useState } from 'react';
import { ArrowLeft, Gamepad2, Monitor, X } from 'lucide-react';
import { sound } from '../game/sound';
import { ChessGame } from './minigames/ChessGame';
import { FlappyGame } from './minigames/FlappyGame';
import { PlatformerGame } from './minigames/PlatformerGame';
import { TetrisGame } from './minigames/TetrisGame';

type MiniGameId = 'desktop' | 'tetris' | 'flappy' | 'chess' | 'platformer';

interface ComputerModalProps {
  muted: boolean;
  onClose: () => void;
}

const GAMES: { id: Exclude<MiniGameId, 'desktop'>; title: string; desc: string; color: string; emoji: string }[] = [
  { id: 'tetris', title: 'Tetris', desc: 'Blokları döndür ve satırları tamamla', color: '#4CC9F0', emoji: '🧱' },
  { id: 'flappy', title: 'Uçan Kuş', desc: 'Boruların arasından geçerek skor yap', color: '#FFD166', emoji: '🐤' },
  { id: 'chess', title: 'Satranç', desc: 'İki kişilik klasik strateji tahtası', color: '#64C4A4', emoji: '♟️' },
  { id: 'platformer', title: 'Süper Koşucu', desc: 'Zıpla, altınları topla, bayrağa ulaş', color: '#F27488', emoji: '🍄' },
];

export const ComputerModal: React.FC<ComputerModalProps> = ({ muted, onClose }) => {
  const [activeGame, setActiveGame] = useState<MiniGameId>('desktop');

  const activeMeta = GAMES.find((g) => g.id === activeGame);

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-[#1F2433]/80 p-2 backdrop-blur-xs sm:p-5">
      {/* Monitor Frame */}
      <div className="flex h-full max-h-[760px] w-full max-w-[1060px] flex-col overflow-hidden rounded-3xl border-[8px] border-[#384152] bg-[#EAF4FB] shadow-2xl">
        {/* Monitor Top Window Bar */}
        <div className="flex h-13 shrink-0 items-center justify-between border-b-2 border-[#4A3528]/10 bg-[#2E3440] px-4 text-white">
          <div className="flex items-center gap-2.5">
            {activeGame !== 'desktop' ? (
              <button
                type="button"
                onClick={() => {
                  sound.pop(muted);
                  setActiveGame('desktop');
                }}
                className="flex cursor-pointer items-center gap-1 rounded-lg bg-[#4C566A] px-2.5 py-1 text-xs font-extrabold hover:bg-[#5E6A82]"
              >
                <ArrowLeft className="h-3.5 w-3.5" />
                Masaüstü
              </button>
            ) : (
              <Monitor className="h-5 w-5 text-[#88C0D0]" />
            )}
            <span className="font-display text-base font-bold">
              {activeMeta ? activeMeta.title : 'Minik PC · Oyun Merkezi'}
            </span>
          </div>

          <button
            type="button"
            onClick={() => {
              sound.pop(muted);
              onClose();
            }}
            className="flex cursor-pointer items-center gap-1 rounded-lg bg-[#BF616A] px-3 py-1.5 text-xs font-extrabold text-white hover:bg-[#D06F78]"
          >
            <X className="h-4 w-4" />
            Kapat
          </button>
        </div>

        {/* Monitor Screen Area */}
        <div className="flex min-h-0 flex-1 items-center justify-center overflow-auto bg-gradient-to-br from-[#D7ECFC] via-[#EEF7FD] to-[#E6E0F8]">
          {activeGame === 'desktop' && (
            <div className="flex w-full max-w-2xl flex-col items-center p-6 text-center">
              <div className="mb-1 flex items-center gap-2 text-sm font-extrabold text-[#4A6B8C]">
                <Gamepad2 className="h-5 w-5" />
                4 Ücretsiz Mini Oyun
              </div>
              <h2 className="font-display mb-6 text-2xl font-bold text-[#2E3440] sm:text-3xl">
                Hangi oyunu oynamak istersin?
              </h2>

              <div className="grid w-full grid-cols-1 gap-4 sm:grid-cols-2">
                {GAMES.map((g) => (
                  <button
                    key={g.id}
                    type="button"
                    onClick={() => {
                      sound.sparkle(muted);
                      setActiveGame(g.id);
                    }}
                    className="flex cursor-pointer items-center gap-4 rounded-2xl border-2 border-[#4A3528]/12 bg-white p-4 text-left shadow-md transition hover:-translate-y-0.5 hover:border-[#4A89DC] hover:shadow-lg active:scale-98"
                  >
                    <div
                      className="flex h-16 w-16 shrink-0 items-center justify-center rounded-2xl text-3xl shadow-inner"
                      style={{ backgroundColor: g.color }}
                    >
                      {g.emoji}
                    </div>
                    <div className="min-w-0">
                      <div className="font-display text-lg font-bold text-[#2E3440]">
                        {g.title}
                      </div>
                      <div className="text-xs font-semibold text-[#5E6A7D]">
                        {g.desc}
                      </div>
                    </div>
                  </button>
                ))}
              </div>
            </div>
          )}

          {activeGame === 'tetris' && <TetrisGame muted={muted} />}
          {activeGame === 'flappy' && <FlappyGame muted={muted} />}
          {activeGame === 'chess' && <ChessGame muted={muted} />}
          {activeGame === 'platformer' && <PlatformerGame muted={muted} />}
        </div>
      </div>
    </div>
  );
};
