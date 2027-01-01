import React, { useMemo, useState } from 'react';
import { sound } from '../../game/sound';

type Color = 'w' | 'b';
type PieceType = 'K' | 'Q' | 'R' | 'B' | 'N' | 'P';

interface Piece {
  color: Color;
  type: PieceType;
}

const SYMBOLS: Record<Color, Record<PieceType, string>> = {
  w: { K: '♔', Q: '♕', R: '♖', B: '♗', N: '♘', P: '♙' },
  b: { K: '♚', Q: '♛', R: '♜', B: '♝', N: '♞', P: '♟' },
};

function createInitialBoard(): (Piece | null)[][] {
  const back: PieceType[] = ['R', 'N', 'B', 'Q', 'K', 'B', 'N', 'R'];
  const board: (Piece | null)[][] = Array.from({ length: 8 }, () =>
    Array<Piece | null>(8).fill(null)
  );
  for (let c = 0; c < 8; c++) {
    board[0][c] = { color: 'b', type: back[c] };
    board[1][c] = { color: 'b', type: 'P' };
    board[6][c] = { color: 'w', type: 'P' };
    board[7][c] = { color: 'w', type: back[c] };
  }
  return board;
}

function getPseudoMoves(board: (Piece | null)[][], r: number, c: number): [number, number][] {
  const p = board[r][c];
  if (!p) return [];
  const moves: [number, number][] = [];
  const inBounds = (nr: number, nc: number) => nr >= 0 && nr < 8 && nc >= 0 && nc < 8;

  const slide = (dirs: [number, number][]) => {
    for (const [dr, dc] of dirs) {
      let nr = r + dr;
      let nc = c + dc;
      while (inBounds(nr, nc)) {
        const target = board[nr][nc];
        if (!target) {
          moves.push([nr, nc]);
        } else {
          if (target.color !== p.color) moves.push([nr, nc]);
          break;
        }
        nr += dr;
        nc += dc;
      }
    }
  };

  if (p.type === 'P') {
    const dir = p.color === 'w' ? -1 : 1;
    const startRow = p.color === 'w' ? 6 : 1;
    if (inBounds(r + dir, c) && !board[r + dir][c]) {
      moves.push([r + dir, c]);
      if (r === startRow && !board[r + dir * 2][c]) {
        moves.push([r + dir * 2, c]);
      }
    }
    for (const dc of [-1, 1]) {
      if (inBounds(r + dir, c + dc) && board[r + dir][c + dc]?.color === (p.color === 'w' ? 'b' : 'w')) {
        moves.push([r + dir, c + dc]);
      }
    }
  } else if (p.type === 'N') {
    const jumps = [[-2, -1], [-2, 1], [-1, -2], [-1, 2], [1, -2], [1, 2], [2, -1], [2, 1]];
    for (const [dr, dc] of jumps) {
      const nr = r + dr;
      const nc = c + dc;
      if (inBounds(nr, nc) && board[nr][nc]?.color !== p.color) moves.push([nr, nc]);
    }
  } else if (p.type === 'B') {
    slide([[-1, -1], [-1, 1], [1, -1], [1, 1]]);
  } else if (p.type === 'R') {
    slide([[-1, 0], [1, 0], [0, -1], [0, 1]]);
  } else if (p.type === 'Q') {
    slide([[-1, -1], [-1, 1], [1, -1], [1, 1], [-1, 0], [1, 0], [0, -1], [0, 1]]);
  } else if (p.type === 'K') {
    for (let dr = -1; dr <= 1; dr++) {
      for (let dc = -1; dc <= 1; dc++) {
        if (dr === 0 && dc === 0) continue;
        const nr = r + dr;
        const nc = c + dc;
        if (inBounds(nr, nc) && board[nr][nc]?.color !== p.color) moves.push([nr, nc]);
      }
    }
  }
  return moves;
}

export const ChessGame: React.FC<{ muted: boolean }> = ({ muted }) => {
  const [board, setBoard] = useState<(Piece | null)[][]>(() => createInitialBoard());
  const [turn, setTurn] = useState<Color>('w');
  const [selected, setSelected] = useState<[number, number] | null>(null);
  const [captured, setCaptured] = useState<{ w: Piece[]; b: Piece[] }>({ w: [], b: [] });
  const [winner, setWinner] = useState<Color | null>(null);

  const validTargets = useMemo(() => {
    if (!selected) return new Set<string>();
    return new Set(getPseudoMoves(board, selected[0], selected[1]).map(([r, c]) => `${r}-${c}`));
  }, [board, selected]);

  const handleCellClick = (r: number, c: number) => {
    if (winner) return;
    const cell = board[r][c];

    if (selected && validTargets.has(`${r}-${c}`)) {
      const [sr, sc] = selected;
      const moving = board[sr][sc];
      if (!moving) return;
      const nextBoard = board.map((row) => [...row]);
      const taken = nextBoard[r][c];
      nextBoard[sr][sc] = null;
      // Pawn promotion to Queen
      if (moving.type === 'P' && (r === 0 || r === 7)) {
        nextBoard[r][c] = { color: moving.color, type: 'Q' };
      } else {
        nextBoard[r][c] = moving;
      }

      if (taken) {
        sound.sparkle(muted);
        setCaptured((prev) => ({
          ...prev,
          [moving.color]: [...prev[moving.color], taken],
        }));
        if (taken.type === 'K') {
          setWinner(moving.color);
        }
      } else {
        sound.place(muted);
      }

      setBoard(nextBoard);
      setSelected(null);
      setTurn((t) => (t === 'w' ? 'b' : 'w'));
      return;
    }

    if (cell && cell.color === turn) {
      sound.pop(muted);
      setSelected([r, c]);
    } else {
      setSelected(null);
    }
  };

  const reset = () => {
    sound.pop(muted);
    setBoard(createInitialBoard());
    setTurn('w');
    setSelected(null);
    setCaptured({ w: [], b: [] });
    setWinner(null);
  };

  return (
    <div className="flex h-full w-full flex-col items-center justify-center gap-3 p-3 md:flex-row md:gap-6">
      <div className="overflow-hidden rounded-2xl border-4 border-[#5C3D2E] shadow-xl">
        <div className="grid grid-cols-8">
          {board.map((row, r) =>
            row.map((cell, c) => {
              const isLight = (r + c) % 2 === 0;
              const isSel = selected?.[0] === r && selected?.[1] === c;
              const isTarget = validTargets.has(`${r}-${c}`);
              return (
                <button
                  key={`${r}-${c}`}
                  type="button"
                  onClick={() => handleCellClick(r, c)}
                  className="relative flex h-10 w-10 cursor-pointer items-center justify-center text-3xl leading-none transition sm:h-12 sm:w-12 md:h-13 md:w-13 md:text-4xl"
                  style={{
                    backgroundColor: isSel
                      ? '#F6D365'
                      : isLight
                        ? '#F5E4CA'
                        : '#B5835A',
                  }}
                >
                  {isTarget && (
                    <span
                      className={`pointer-events-none absolute rounded-full ${
                        cell ? 'inset-1 border-4 border-[#3D9970]/80' : 'h-3.5 w-3.5 bg-[#3D9970]/65'
                      }`}
                    />
                  )}
                  {cell && (
                    <span
                      className="select-none drop-shadow-sm"
                      style={{ color: cell.color === 'w' ? '#FFFFFF' : '#2C2220', textShadow: cell.color === 'w' ? '0 1px 2px #4A3528' : undefined }}
                    >
                      {SYMBOLS[cell.color][cell.type]}
                    </span>
                  )}
                </button>
              );
            })
          )}
        </div>
      </div>

      {/* Info & Captured Panel */}
      <div className="flex w-full max-w-[230px] flex-col gap-3 rounded-2xl border-2 border-[#4A3528]/12 bg-white p-4 shadow-md">
        <div className="rounded-xl bg-[#F3E7D6] p-3 text-center">
          {winner ? (
            <div className="font-display text-lg font-bold text-[#3D9970]">
              {winner === 'w' ? 'Beyaz' : 'Siyah'} Kazandı!
            </div>
          ) : (
            <div className="font-extrabold text-[#4A3528]">
              Sıra: {turn === 'w' ? 'Beyaz ♔' : 'Siyah ♚'}
            </div>
          )}
        </div>

        <div className="rounded-xl bg-[#FAF4EC] p-2.5 text-xs font-bold text-[#6E5648]">
          <div>Beyazın Aldıkları:</div>
          <div className="mt-1 min-h-6 text-lg text-[#2C2220]">
            {captured.w.map((p, i) => <span key={i}>{SYMBOLS[p.color][p.type]}</span>)}
          </div>
          <div className="mt-2">Siyahın Aldıkları:</div>
          <div className="mt-1 min-h-6 text-lg text-[#8D6E63]">
            {captured.b.map((p, i) => <span key={i}>{SYMBOLS[p.color][p.type]}</span>)}
          </div>
        </div>

        <button
          type="button"
          onClick={reset}
          className="w-full cursor-pointer rounded-xl bg-[#5C3D2E] py-2.5 text-sm font-extrabold text-white hover:bg-[#4A3024]"
        >
          Yeni Oyun
        </button>
      </div>
    </div>
  );
};
