import React, { useCallback, useEffect, useRef, useState } from 'react';
import { ArrowDown, ArrowLeft, ArrowRight, RotateCw } from 'lucide-react';
import { sound } from '../../game/sound';

const COLS = 10;
const ROWS = 20;

const SHAPES: { color: string; matrix: number[][] }[] = [
  { color: '#4CC9F0', matrix: [[1, 1, 1, 1]] }, // I
  { color: '#FFD166', matrix: [[1, 1], [1, 1]] }, // O
  { color: '#B388EB', matrix: [[0, 1, 0], [1, 1, 1]] }, // T
  { color: '#5FB878', matrix: [[0, 1, 1], [1, 1, 0]] }, // S
  { color: '#F26B5E', matrix: [[1, 1, 0], [0, 1, 1]] }, // Z
  { color: '#5E8AC0', matrix: [[1, 0, 0], [1, 1, 1]] }, // J
  { color: '#F49D52', matrix: [[0, 0, 1], [1, 1, 1]] }, // L
];

interface Piece {
  x: number;
  y: number;
  color: string;
  matrix: number[][];
}

function emptyBoard(): (string | null)[][] {
  return Array.from({ length: ROWS }, () => Array<string | null>(COLS).fill(null));
}

function randomPiece(): Piece {
  const s = SHAPES[Math.floor(Math.random() * SHAPES.length)];
  return {
    x: Math.floor((COLS - s.matrix[0].length) / 2),
    y: 0,
    color: s.color,
    matrix: s.matrix.map((r) => [...r]),
  };
}

function rotateMatrix(m: number[][]): number[][] {
  const rows = m.length;
  const cols = m[0].length;
  const out: number[][] = Array.from({ length: cols }, () => Array<number>(rows).fill(0));
  for (let r = 0; r < rows; r++) {
    for (let c = 0; c < cols; c++) {
      out[c][rows - 1 - r] = m[r][c];
    }
  }
  return out;
}

function collides(board: (string | null)[][], p: Piece, dx = 0, dy = 0, mat = p.matrix): boolean {
  for (let r = 0; r < mat.length; r++) {
    for (let c = 0; c < mat[r].length; c++) {
      if (!mat[r][c]) continue;
      const nx = p.x + c + dx;
      const ny = p.y + r + dy;
      if (nx < 0 || nx >= COLS || ny >= ROWS) return true;
      if (ny >= 0 && board[ny][nx]) return true;
    }
  }
  return false;
}

export const TetrisGame: React.FC<{ muted: boolean }> = ({ muted }) => {
  const [board, setBoard] = useState<(string | null)[][]>(() => emptyBoard());
  const [piece, setPiece] = useState<Piece>(() => randomPiece());
  const [score, setScore] = useState(0);
  const [lines, setLines] = useState(0);
  const [gameOver, setGameOver] = useState(false);

  const boardRef = useRef(board);
  const pieceRef = useRef(piece);
  const gameOverRef = useRef(gameOver);
  boardRef.current = board;
  pieceRef.current = piece;
  gameOverRef.current = gameOver;

  const lockAndSpawn = useCallback(
    (b: (string | null)[][], p: Piece) => {
      const nextBoard = b.map((r) => [...r]);
      for (let r = 0; r < p.matrix.length; r++) {
        for (let c = 0; c < p.matrix[r].length; c++) {
          if (p.matrix[r][c]) {
            const ny = p.y + r;
            const nx = p.x + c;
            if (ny >= 0 && ny < ROWS && nx >= 0 && nx < COLS) {
              nextBoard[ny][nx] = p.color;
            }
          }
        }
      }

      const remaining = nextBoard.filter((row) => row.some((cell) => !cell));
      const cleared = ROWS - remaining.length;
      while (remaining.length < ROWS) {
        remaining.unshift(Array<string | null>(COLS).fill(null));
      }

      if (cleared > 0) {
        sound.sparkle(muted);
        setLines((l) => l + cleared);
        setScore((s) => s + cleared * cleared * 100);
      } else {
        sound.place(muted);
      }

      const nextPiece = randomPiece();
      setBoard(remaining);
      if (collides(remaining, nextPiece)) {
        setGameOver(true);
      } else {
        setPiece(nextPiece);
      }
    },
    [muted]
  );

  const move = useCallback(
    (dx: number, dy: number) => {
      if (gameOverRef.current) return;
      const b = boardRef.current;
      const p = pieceRef.current;
      if (!collides(b, p, dx, dy)) {
        setPiece({ ...p, x: p.x + dx, y: p.y + dy });
      } else if (dy > 0) {
        lockAndSpawn(b, p);
      }
    },
    [lockAndSpawn]
  );

  const rotate = useCallback(() => {
    if (gameOverRef.current) return;
    const b = boardRef.current;
    const p = pieceRef.current;
    const rotated = rotateMatrix(p.matrix);
    if (!collides(b, p, 0, 0, rotated)) {
      sound.pop(muted);
      setPiece({ ...p, matrix: rotated });
    } else if (!collides(b, p, -1, 0, rotated)) {
      sound.pop(muted);
      setPiece({ ...p, x: p.x - 1, matrix: rotated });
    } else if (!collides(b, p, 1, 0, rotated)) {
      sound.pop(muted);
      setPiece({ ...p, x: p.x + 1, matrix: rotated });
    }
  }, [muted]);

  const hardDrop = useCallback(() => {
    if (gameOverRef.current) return;
    const b = boardRef.current;
    const p = pieceRef.current;
    let dy = 0;
    while (!collides(b, p, 0, dy + 1)) dy++;
    lockAndSpawn(b, { ...p, y: p.y + dy });
  }, [lockAndSpawn]);

  useEffect(() => {
    if (gameOver) return;
    const levelSpeed = Math.max(180, 620 - Math.floor(lines / 5) * 60);
    const t = window.setInterval(() => move(0, 1), levelSpeed);
    return () => window.clearInterval(t);
  }, [gameOver, lines, move]);

  useEffect(() => {
    const onKey = (e: KeyboardEvent) => {
      if (e.key === 'ArrowLeft') {
        e.preventDefault();
        move(-1, 0);
      } else if (e.key === 'ArrowRight') {
        e.preventDefault();
        move(1, 0);
      } else if (e.key === 'ArrowDown') {
        e.preventDefault();
        move(0, 1);
      } else if (e.key === 'ArrowUp') {
        e.preventDefault();
        rotate();
      } else if (e.key === ' ') {
        e.preventDefault();
        hardDrop();
      }
    };
    window.addEventListener('keydown', onKey);
    return () => window.removeEventListener('keydown', onKey);
  }, [move, rotate, hardDrop]);

  const restart = () => {
    sound.pop(muted);
    setBoard(emptyBoard());
    setPiece(randomPiece());
    setScore(0);
    setLines(0);
    setGameOver(false);
  };

  // Composite board with active piece
  const renderGrid = board.map((r) => [...r]);
  if (!gameOver) {
    for (let r = 0; r < piece.matrix.length; r++) {
      for (let c = 0; c < piece.matrix[r].length; c++) {
        if (piece.matrix[r][c]) {
          const ny = piece.y + r;
          const nx = piece.x + c;
          if (ny >= 0 && ny < ROWS && nx >= 0 && nx < COLS) {
            renderGrid[ny][nx] = piece.color;
          }
        }
      }
    }
  }

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-3 md:flex-row md:gap-8">
      {/* Game Grid */}
      <div className="relative rounded-2xl border-4 border-[#4A3528]/25 bg-[#1F2433] p-2 shadow-xl">
        <div
          className="grid gap-[2px]"
          style={{ gridTemplateColumns: `repeat(${COLS}, 1fr)` }}
        >
          {renderGrid.flatMap((row, r) =>
            row.map((cell, c) => (
              <div
                key={`${r}-${c}`}
                className="h-[19px] w-[19px] rounded-[4px] sm:h-[22px] sm:w-[22px]"
                style={{
                  backgroundColor: cell ?? 'rgba(255,255,255,0.06)',
                  boxShadow: cell ? 'inset 0 -2px 0 rgba(0,0,0,0.22), inset 0 2px 0 rgba(255,255,255,0.35)' : undefined,
                }}
              />
            ))
          )}
        </div>
        {gameOver && (
          <div className="absolute inset-0 flex flex-col items-center justify-center rounded-xl bg-[#1F2433]/90 text-white">
            <div className="font-display text-2xl font-bold">Oyun Bitti!</div>
            <div className="mt-1 text-sm font-bold text-[#FFD166]">Skor: {score}</div>
            <button
              type="button"
              onClick={restart}
              className="mt-4 cursor-pointer rounded-xl bg-[#4CC9F0] px-5 py-2 text-sm font-extrabold text-[#1F2433] hover:bg-[#72D8F5]"
            >
              Tekrar Oyna
            </button>
          </div>
        )}
      </div>

      {/* Side HUD + Big Tablet Touch Controls */}
      <div className="flex w-full max-w-[260px] flex-col items-center gap-3 rounded-2xl border-2 border-[#4A3528]/12 bg-white p-4 shadow-md">
        <div className="grid w-full grid-cols-2 gap-2 text-center">
          <div className="rounded-xl bg-[#F3E7D6] p-2">
            <div className="text-[11px] font-bold text-[#755C4C]">Skor</div>
            <div className="font-display text-xl font-bold tabular-nums text-[#4A3528]">{score}</div>
          </div>
          <div className="rounded-xl bg-[#E6F4EC] p-2">
            <div className="text-[11px] font-bold text-[#3D7A59]">Satır</div>
            <div className="font-display text-xl font-bold tabular-nums text-[#2E5E44]">{lines}</div>
          </div>
        </div>

        {/* Touch controls */}
        <div className="grid grid-cols-3 gap-2">
          <div />
          <button
            type="button"
            onClick={rotate}
            className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-xl bg-[#B388EB] text-white shadow active:scale-95"
            aria-label="Döndür"
          >
            <RotateCw className="h-6 w-6" />
          </button>
          <div />
          <button
            type="button"
            onClick={() => move(-1, 0)}
            className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-xl bg-[#5E8AC0] text-white shadow active:scale-95"
            aria-label="Sola"
          >
            <ArrowLeft className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => move(0, 1)}
            className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-xl bg-[#5E8AC0] text-white shadow active:scale-95"
            aria-label="Aşağı"
          >
            <ArrowDown className="h-6 w-6" />
          </button>
          <button
            type="button"
            onClick={() => move(1, 0)}
            className="flex h-13 w-13 cursor-pointer items-center justify-center rounded-xl bg-[#5E8AC0] text-white shadow active:scale-95"
            aria-label="Sağa"
          >
            <ArrowRight className="h-6 w-6" />
          </button>
        </div>

        <button
          type="button"
          onClick={hardDrop}
          className="w-full cursor-pointer rounded-xl bg-[#F49D52] py-2.5 text-sm font-extrabold text-white shadow active:scale-95"
        >
          Hızlı İndir
        </button>

        <button
          type="button"
          onClick={restart}
          className="w-full cursor-pointer rounded-xl border border-[#4A3528]/15 bg-[#F7F1E8] py-2 text-xs font-extrabold text-[#4A3528]"
        >
          Yeniden Başlat
        </button>
      </div>
    </div>
  );
};
