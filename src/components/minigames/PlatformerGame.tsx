import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowLeft, ArrowRight, ArrowUp } from 'lucide-react';
import { sound } from '../../game/sound';

const W = 720;
const H = 380;
const GROUND_Y = 326;
const LEVEL_W = 1900;

interface Platform { x: number; y: number; w: number; h: number }
interface Coin { x: number; y: number; taken: boolean }
interface Enemy { x: number; y: number; minX: number; maxX: number; dir: 1 | -1; alive: boolean }

function makeLevel() {
  const platforms: Platform[] = [
    { x: 220, y: 248, w: 120, h: 22 },
    { x: 420, y: 196, w: 120, h: 22 },
    { x: 650, y: 246, w: 140, h: 22 },
    { x: 900, y: 205, w: 150, h: 22 },
    { x: 1140, y: 252, w: 110, h: 22 },
    { x: 1340, y: 196, w: 140, h: 22 },
    { x: 1560, y: 246, w: 110, h: 22 },
  ];
  const coins: Coin[] = [
    { x: 255, y: 215, taken: false }, { x: 295, y: 215, taken: false },
    { x: 455, y: 162, taken: false }, { x: 495, y: 162, taken: false },
    { x: 690, y: 212, taken: false }, { x: 740, y: 212, taken: false },
    { x: 940, y: 170, taken: false }, { x: 990, y: 170, taken: false },
    { x: 1185, y: 218, taken: false }, { x: 1390, y: 162, taken: false },
    { x: 1435, y: 162, taken: false }, { x: 1605, y: 212, taken: false },
  ];
  const enemies: Enemy[] = [
    { x: 460, y: GROUND_Y - 26, minX: 350, maxX: 600, dir: 1, alive: true },
    { x: 860, y: GROUND_Y - 26, minX: 740, maxX: 1080, dir: -1, alive: true },
    { x: 1320, y: GROUND_Y - 26, minX: 1180, maxX: 1520, dir: 1, alive: true },
  ];
  return { platforms, coins, enemies };
}

export const PlatformerGame: React.FC<{ muted: boolean }> = ({ muted }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [coinsCount, setCoinsCount] = useState(0);
  const [status, setStatus] = useState<'playing' | 'won' | 'lost'>('playing');

  const inputRef = useRef({ left: false, right: false, jump: false });
  const gameRef = useRef({
    px: 60,
    py: GROUND_Y - 38,
    vx: 0,
    vy: 0,
    grounded: true,
    camX: 0,
    coins: 0,
    status: 'playing' as 'playing' | 'won' | 'lost',
    level: makeLevel(),
  });

  const restart = useCallback(() => {
    sound.pop(muted);
    gameRef.current = {
      px: 60,
      py: GROUND_Y - 38,
      vx: 0,
      vy: 0,
      grounded: true,
      camX: 0,
      coins: 0,
      status: 'playing',
      level: makeLevel(),
    };
    setCoinsCount(0);
    setStatus('playing');
  }, [muted]);

  useEffect(() => {
    const down = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') inputRef.current.left = true;
      if (e.key === 'ArrowRight' || e.key === 'd') inputRef.current.right = true;
      if (e.key === 'ArrowUp' || e.code === 'Space' || e.key === 'w') {
        e.preventDefault();
        inputRef.current.jump = true;
      }
    };
    const up = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft' || e.key === 'a') inputRef.current.left = false;
      if (e.key === 'ArrowRight' || e.key === 'd') inputRef.current.right = false;
      if (e.key === 'ArrowUp' || e.code === 'Space' || e.key === 'w') inputRef.current.jump = false;
    };
    window.addEventListener('keydown', down);
    window.addEventListener('keyup', up);
    return () => {
      window.removeEventListener('keydown', down);
      window.removeEventListener('keyup', up);
    };
  }, []);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const ctx = canvasRef.current?.getContext('2d');
      if (ctx) {
        const g = gameRef.current;
        const inp = inputRef.current;

        if (g.status === 'playing') {
          g.vx = (inp.right ? 4.4 : 0) - (inp.left ? 4.4 : 0);
          if (inp.jump && g.grounded) {
            g.vy = -12.6;
            g.grounded = false;
            sound.pop(muted);
          }
          g.vy += 0.56;
          g.px = Math.max(20, Math.min(LEVEL_W - 40, g.px + g.vx));
          const prevBottom = g.py + 38;
          g.py += g.vy;
          g.grounded = false;

          // Platform collisions
          for (const pl of g.level.platforms) {
            if (g.px + 28 > pl.x && g.px < pl.x + pl.w && g.vy >= 0 && prevBottom <= pl.y + 10 && g.py + 38 >= pl.y) {
              g.py = pl.y - 38;
              g.vy = 0;
              g.grounded = true;
            }
          }
          // Ground collision
          if (g.py + 38 >= GROUND_Y) {
            g.py = GROUND_Y - 38;
            g.vy = 0;
            g.grounded = true;
          }

          // Coins
          for (const cn of g.level.coins) {
            if (!cn.taken && Math.hypot(g.px + 14 - cn.x, g.py + 19 - cn.y) < 28) {
              cn.taken = true;
              g.coins += 1;
              setCoinsCount(g.coins);
              sound.sparkle(muted);
            }
          }

          // Enemies
          for (const en of g.level.enemies) {
            if (!en.alive) continue;
            en.x += en.dir * 1.4;
            if (en.x < en.minX || en.x > en.maxX) en.dir = en.dir === 1 ? -1 : 1;

            if (g.px + 28 > en.x && g.px < en.x + 28 && g.py + 38 > en.y && g.py < en.y + 26) {
              if (g.vy > 0 && prevBottom <= en.y + 12) {
                en.alive = false;
                g.vy = -9.5;
                g.coins += 2;
                setCoinsCount(g.coins);
                sound.sparkle(muted);
              } else {
                g.status = 'lost';
                setStatus('lost');
                sound.trash(muted);
              }
            }
          }

          // Goal flag
          if (g.px > 1760) {
            g.status = 'won';
            setStatus('won');
            sound.sparkle(muted);
          }

          g.camX = Math.max(0, Math.min(LEVEL_W - W, g.px - 220));
        }

        // Draw sky
        ctx.fillStyle = '#8FD3F4';
        ctx.fillRect(0, 0, W, H);
        ctx.save();
        ctx.translate(-g.camX, 0);

        // Background clouds
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        for (let cx = 140; cx < LEVEL_W; cx += 340) {
          ctx.beginPath();
          ctx.ellipse(cx, 78, 44, 18, 0, 0, Math.PI * 2);
          ctx.ellipse(cx + 28, 70, 28, 16, 0, 0, Math.PI * 2);
          ctx.fill();
        }

        // Ground
        ctx.fillStyle = '#6AC472';
        ctx.fillRect(0, GROUND_Y, LEVEL_W, 18);
        ctx.fillStyle = '#C98A55';
        ctx.fillRect(0, GROUND_Y + 18, LEVEL_W, H - GROUND_Y);

        // Platforms (brick style)
        for (const pl of g.level.platforms) {
          ctx.fillStyle = '#D97B48';
          ctx.strokeStyle = '#6E3B23';
          ctx.lineWidth = 2.5;
          ctx.fillRect(pl.x, pl.y, pl.w, pl.h);
          ctx.strokeRect(pl.x, pl.y, pl.w, pl.h);
        }

        // Goal Flag
        ctx.fillStyle = '#FFFFFF';
        ctx.fillRect(1780, GROUND_Y - 130, 8, 130);
        ctx.fillStyle = '#E63946';
        ctx.beginPath();
        ctx.moveTo(1788, GROUND_Y - 126);
        ctx.lineTo(1838, GROUND_Y - 106);
        ctx.lineTo(1788, GROUND_Y - 86);
        ctx.closePath();
        ctx.fill();

        // Coins
        for (const cn of g.level.coins) {
          if (cn.taken) continue;
          ctx.fillStyle = '#FFD166';
          ctx.strokeStyle = '#B58318';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(cn.x, cn.y, 12, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
        }

        // Enemies (cute purple blobs)
        for (const en of g.level.enemies) {
          if (!en.alive) continue;
          ctx.fillStyle = '#8A56AC';
          ctx.strokeStyle = '#4A3528';
          ctx.lineWidth = 2.5;
          ctx.beginPath();
          ctx.arc(en.x + 14, en.y + 13, 14, 0, Math.PI * 2);
          ctx.fill();
          ctx.stroke();
          ctx.fillStyle = '#FFFFFF';
          ctx.fillRect(en.x + 7, en.y + 8, 5, 5);
          ctx.fillRect(en.x + 16, en.y + 8, 5, 5);
        }

        // Player hero (red cap!)
        ctx.fillStyle = '#4A89DC';
        ctx.strokeStyle = '#4A3528';
        ctx.lineWidth = 2.5;
        ctx.fillRect(g.px, g.py + 16, 28, 22);
        ctx.strokeRect(g.px, g.py + 16, 28, 22);
        // Head
        ctx.fillStyle = '#F8D2B4';
        ctx.beginPath();
        ctx.arc(g.px + 14, g.py + 12, 12, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Red cap
        ctx.fillStyle = '#E63946';
        ctx.beginPath();
        ctx.arc(g.px + 14, g.py + 8, 12, Math.PI, 0);
        ctx.fill();
        ctx.stroke();

        ctx.restore();
      }
      raf = requestAnimationFrame(loop);
    };
    raf = requestAnimationFrame(loop);
    return () => cancelAnimationFrame(raf);
  }, [muted]);

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-3">
      <div className="flex items-center gap-5 rounded-2xl bg-white px-5 py-2 shadow-sm">
        <div className="text-sm font-extrabold text-[#4A3528]">
          Altın: <span className="font-display text-xl text-[#E89B2D] tabular-nums">{coinsCount}</span>
        </div>
        <button
          type="button"
          onClick={restart}
          className="cursor-pointer rounded-lg bg-[#F3E7D6] px-3 py-1 text-xs font-extrabold text-[#4A3528]"
        >
          Yeniden
        </button>
      </div>

      <div className="relative overflow-hidden rounded-2xl border-4 border-[#4A3528]/25 shadow-xl">
        <canvas ref={canvasRef} width={W} height={H} className="block max-h-[52vh] w-full max-w-[720px]" />
        {status !== 'playing' && (
          <div className="absolute inset-0 flex items-center justify-center bg-[#1D3557]/50">
            <div className="rounded-2xl bg-white px-7 py-5 text-center shadow-xl">
              <div className="font-display text-2xl font-bold text-[#4A3528]">
                {status === 'won' ? 'Tebrikler! Kazandın!' : 'Tekrar Dene!'}
              </div>
              <div className="mt-1 text-sm font-extrabold text-[#E89B2D]">Toplanan Altın: {coinsCount}</div>
              <button
                type="button"
                onClick={restart}
                className="mt-4 cursor-pointer rounded-xl bg-[#3D9970] px-6 py-2.5 text-sm font-extrabold text-white"
              >
                Tekrar Oyna
              </button>
            </div>
          </div>
        )}
      </div>

      {/* Tablet Touch Controls */}
      <div className="flex w-full max-w-[520px] items-center justify-between px-4">
        <div className="flex gap-3">
          <button
            type="button"
            onPointerDown={() => (inputRef.current.left = true)}
            onPointerUp={() => (inputRef.current.left = false)}
            onPointerLeave={() => (inputRef.current.left = false)}
            className="flex h-14 w-16 cursor-pointer items-center justify-center rounded-2xl bg-[#4A89DC] text-white shadow-md active:scale-95"
            aria-label="Sola"
          >
            <ArrowLeft className="h-7 w-7" />
          </button>
          <button
            type="button"
            onPointerDown={() => (inputRef.current.right = true)}
            onPointerUp={() => (inputRef.current.right = false)}
            onPointerLeave={() => (inputRef.current.right = false)}
            className="flex h-14 w-16 cursor-pointer items-center justify-center rounded-2xl bg-[#4A89DC] text-white shadow-md active:scale-95"
            aria-label="Sağa"
          >
            <ArrowRight className="h-7 w-7" />
          </button>
        </div>

        <button
          type="button"
          onPointerDown={() => (inputRef.current.jump = true)}
          onPointerUp={() => (inputRef.current.jump = false)}
          onPointerLeave={() => (inputRef.current.jump = false)}
          className="flex h-14 w-28 cursor-pointer items-center justify-center gap-1 rounded-2xl bg-[#E63946] text-sm font-extrabold text-white shadow-md active:scale-95"
        >
          <ArrowUp className="h-6 w-6" />
          Zıpla
        </button>
      </div>
    </div>
  );
};
