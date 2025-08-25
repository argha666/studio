'use client';

import type { Board, Square, Piece } from 'chess.js';
import { ChessPiece } from './chess-piece';
import { cn } from '@/lib/utils';

interface ChessBoardProps {
  board: Board;
  onSquareClick: (square: Square) => void;
  legalMoves: string[];
  selectedSquare: Square | null;
  kingInCheckSquare: Square | null;
  isBoardFlipped?: boolean;
}

export function ChessBoard({
  board,
  onSquareClick,
  legalMoves,
  selectedSquare,
  kingInCheckSquare,
  isBoardFlipped = false,
}: ChessBoardProps) {
  const ranks = isBoardFlipped ? [1, 2, 3, 4, 5, 6, 7, 8] : [8, 7, 6, 5, 4, 3, 2, 1];
  const files = isBoardFlipped ? ['h', 'g', 'f', 'e', 'd', 'c', 'b', 'a'] : ['a', 'b', 'c', 'd', 'e', 'f', 'g', 'h'];
  
  const getPieceOnSquare = (rank: number, file: string): Piece | null => {
      const square = `${file}${rank}` as Square;
      const rankIndex = 8 - rank;
      const fileIndex = file.charCodeAt(0) - 'a'.charCodeAt(0);
      return board[rankIndex]?.[fileIndex] || null;
  }

  return (
    <div className="relative aspect-square w-full max-w-full">
      <div className="grid grid-cols-8 grid-rows-8 w-full h-full border-2 border-primary rounded-md overflow-hidden shadow-2xl">
        {ranks.map((rank, rankIndex) =>
          files.map((file, fileIndex) => {
            const square = `${file}${rank}` as Square;
            const piece = getPieceOnSquare(rank, file);
            const isDark = (rankIndex + fileIndex) % 2 !== 0;

            const isLegalMove = legalMoves.includes(square);
            const isSelected = selectedSquare === square;
            const isCheck = kingInCheckSquare === square;
            
            return (
              <div
                key={square}
                onClick={() => onSquareClick(square)}
                className={cn(
                  'w-full h-full flex items-center justify-center cursor-pointer transition-colors duration-150',
                  isDark ? 'bg-primary' : 'bg-background',
                  isSelected && 'bg-yellow-400/80 dark:bg-yellow-600/80',
                  isCheck && 'bg-red-500/70 animate-pulse'
                )}
              >
                <div className="relative w-full h-full flex items-center justify-center">
                  {piece && <ChessPiece piece={piece} />}
                  {isLegalMove && (
                    <div
                      className={cn(
                        'absolute rounded-full transition-transform duration-100 ease-in-out',
                        piece
                          ? 'w-full h-full border-4 border-accent/70' // Capture move
                          : 'w-1/3 h-1/3 bg-accent/50' // Empty square move
                      )}
                    />
                  )}
                </div>
              </div>
            );
          })
        )}
      </div>
      {/* Files and Ranks Labels */}
      {files.map((file, index) => (
        <div key={file} className="absolute text-sm font-bold text-primary/80 dark:text-primary-foreground/80 select-none" style={{ left: `calc(${(index + 0.5) * 12.5}% - 0.5em)`, bottom: '-1.5em' }}>{file}</div>
      ))}
      {ranks.map((rank, index) => (
         <div key={rank} className="absolute text-sm font-bold text-primary/80 dark:text-primary-foreground/80 select-none" style={{ top: `calc(${(index + 0.5) * 12.5}% - 0.7em)`, left: '-1.5em' }}>{rank}</div>
      ))}
    </div>
  );
}
