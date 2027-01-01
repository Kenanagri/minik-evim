import React, { useCallback, useEffect, useRef, useState } from 'react';
import { sound } from '../../game/sound';

const W = 440;
const H = 500;
const GAP = 148;
const PIPE_W = 64;

interface Pipe {
  x: number;
  topH: number;
  passed: boolean;
}

export const FlappyGame: React.FC<{ muted: boolean }> = ({ muted }) => {
  const canvasRef = useRef<HTMLCanvasElement | null>(null);
  const [phase, setPhase] = useState<'ready' | 'playing' | 'over'>('ready');
  const [score, setScore] = useState(0);
  const [best, setBest] = useState(() => {
    try {
      return Number(localStorage.getItem('minik-evim-flappy-best') || 0);
    } catch {
      return 0;
    }
  });

  const stateRef = useRef({
    birdY: H / 2,
    vel: 0,
    pipes: [] as Pipe[],
    score: 0,
    phase: 'ready' as 'ready' | 'playing' | 'over',
  });

  const jump = useCallback(() => {
    const s = stateRef.current;
    if (s.phase === 'ready') {
      s.phase = 'playing';
      s.birdY = H / 2;
      s.vel = -7.6;
      s.pipes = [{ x: W + 60, topH: 130 + Math.random() * 140, passed: false }];
      s.score = 0;
      setScore(0);
      setPhase('playing');
      sound.pop(muted);
    } else if (s.phase === 'playing') {
      s.vel = -7.6;
      sound.pop(muted);
    } else {
      s.phase = 'playing';
      s.birdY = H / 2;
      s.vel = -7.6;
      s.pipes = [{ x: W + 60, topH: 130 + Math.random() * 140, passed: false }];
      s.score = 0;
      setScore(0);
      setPhase('playing');
      sound.pop(muted);
    }
  }, [muted]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.code === 'Space' || e.key === 'ArrowUp') {
        e.preventDefault();
        jump();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [jump]);

  useEffect(() => {
    let raf = 0;
    const loop = () => {
      const canvas = canvasRef.current;
      const ctx = canvas?.getContext('2d');
      if (canvas && ctx) {
        const s = stateRef.current;

        // Sky
        ctx.fillStyle = '#9BD8F7';
        ctx.fillRect(0, 0, W, H);
        // Sun
        ctx.fillStyle = '#FFE066';
        ctx.beginPath();
        ctx.arc(365, 76, 32, 0, Math.PI * 2);
        ctx.fill();
        // Clouds
        ctx.fillStyle = 'rgba(255,255,255,0.85)';
        ctx.beginPath();
        ctx.ellipse(90, 95, 42, 18, 0, 0, Math.PI * 2);
        ctx.ellipse(240, 140, 36, 15, 0, 0, Math.PI * 2);
        ctx.fill();

        if (s.phase === 'playing') {
          s.vel += 0.42;
          s.birdY += s.vel;

          if (s.pipes.length === 0 || s.pipes[s.pipes.length - 1].x < W - 210) {
            s.pipes.push({ x: W + 20, topH: 75 + Math.random() * (H - GAP - 190), passed: false });
          }

          for (const p of s.pipes) {
            p.x -= 2.9;
            if (!p.passed && p.x + PIPE_W < 110) {
              p.passed = true;
              s.score += 1;
              setScore(s.score);
              sound.sparkle(muted);
            }
          }
          s.pipes = s.pipes.filter((p) => p.x + PIPE_W > -10);

          // Collisions
          const birdX = 110;
          const r = 16;
          if (s.birdY - r < 0 || s.birdY + r > H - 46) {
            s.phase = 'over';
            setPhase('over');
            sound.trash(muted);
            setBest((prev) => {
              const nb = Math.max(prev, s.score);
              try { localStorage.setItem('minik-evim-flappy-best', String(nb)); } catch {}
              return nb;
            });
          } else {
            for (const p of s.pipes) {
              if (birdX + r > p.x && birdX - r < p.x + PIPE_W) {
                if (s.birdY - r < p.topH || s.birdY + r > p.topH + GAP) {
                  s.phase = 'over';
                  setPhase('over');
                  sound.trash(muted);
                  setBest((prev) => {
                    const nb = Math.max(prev, s.score);
                    try { localStorage.setItem('minik-evim-flappy-best', String(nb)); } catch {}
                    return nb;
                  });
                }
              }
            }
          }
        }

        // Pipes
        for (const p of s.pipes) {
          ctx.fillStyle = '#5BB86F';
          ctx.strokeStyle = '#336E40';
          ctx.lineWidth = 3;
          ctx.fillRect(p.x, 0, PIPE_W, p.topH);
          ctx.strokeRect(p.x, -2, PIPE_W, p.topH + 2);
          ctx.fillRect(p.x - 5, p.topH - 22, PIPE_W + 10, 22);
          ctx.strokeRect(p.x - 5, p.topH - 22, PIPE_W + 10, 22);

          const botY = p.topH + GAP;
          ctx.fillRect(p.x, botY, PIPE_W, H - 46 - botY);
          ctx.strokeRect(p.x, botY, PIPE_W, H - 46 - botY);
          ctx.fillRect(p.x - 5, botY, PIPE_W + 10, 22);
          ctx.strokeRect(p.x - 5, botY, PIPE_W + 10, 22);
        }

        // Ground
        ctx.fillStyle = '#85C872';
        ctx.fillRect(0, H - 46, W, 16);
        ctx.fillStyle = '#D9B17B';
        ctx.fillRect(0, H - 30, W, 30);

        // Bird
        ctx.save();
        ctx.translate(110, s.birdY);
        ctx.rotate(Math.max(-0.45, Math.min(0.6, s.vel * 0.055)));
        ctx.fillStyle = '#FFD166';
        ctx.strokeStyle = '#4A3528';
        ctx.lineWidth = 3;
        ctx.beginPath();
        ctx.ellipse(0, 0, 20, 16, 0, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Wing
        ctx.fillStyle = '#F4A261';
        ctx.beginPath();
        ctx.ellipse(-6, 3, 9, 6, -0.3, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        // Eye
        ctx.fillStyle = '#FFFFFF';
        ctx.beginPath();
        ctx.arc(8, -5, 6, 0, Math.PI * 2);
        ctx.fill();
        ctx.stroke();
        ctx.fillStyle = '#4A3528';
        ctx.beginPath();
        ctx.arc(10, -5, 2.6, 0, Math.PI * 2);
        ctx.fill();
        // Beak
        ctx.fillStyle = '#E85D5D';
        ctx.beginPath();
        ctx.moveTo(16, -2);
        ctx.lineTo(28, 3);
        ctx.lineTo(16, 8);
        ctx.closePath();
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
      <div className="flex items-center gap-6 rounded-2xl bg-white px-5 py-2 shadow-sm">
        <div className="text-sm font-extrabold text-[#4A3528]">
          Skor: <span className="font-display text-xl text-[#E07A5F] tabular-nums">{score}</span>
        </div>
        <div className="text-sm font-extrabold text-[#4A3528]">
          En İyi: <span className="font-display text-xl text-[#3D9970] tabular-nums">{best}</span>
        </div>
      </div>

      <div className="relative overflow-hidden rounded-3xl border-4 border-[#4A3528]/25 shadow-xl">
        <canvas
          ref={canvasRef}
          width={W}
          height={H}
          onClick={jump}
          className="block max-h-[58vh] w-auto cursor-pointer touch-none"
        />
        {phase === 'ready' && (
          <button
            type="button"
            onClick={jump}
            className="absolute inset-0 flex cursor-pointer flex-col items-center justify-center bg-[#1D3557]/25 text-white"
          >
            <div className="rounded-2xl bg-white/95 px-6 py-4 text-center text-[#4A3528] shadow-lg">
              <div className="font-display text-2xl font-bold">Uçan Kuş</div>
              <div className="mt-1 text-sm font-bold text-[#6E5648]">Başlamak için dokun veya Boşluk tuşu</div>
            </div>
          </button>
        )}
        {phase === 'over' && (
          <div className="absolute inset-0 flex flex-col items-center justify-center bg-[#1D3557]/45">
            <div className="rounded-2xl bg-white px-7 py-5 text-center shadow-xl">
              <div className="font-display text-2xl font-bold text-[#4A3528]">Oyun Bitti!</div>
              <div className="mt-1 text-sm font-extrabold text-[#E07A5F]">Skor: {score}</div>
              <button
                type="button"
                onClick={jump}
                className="mt-4 cursor-pointer rounded-xl bg-[#5BB86F] px-6 py-2.5 text-sm font-extrabold text-white hover:bg-[#49A35D]"
              >
                Tekrar Oyna
              </button>
            </div>
          </div>
        )}
      </div>
    </div>
  );
};
