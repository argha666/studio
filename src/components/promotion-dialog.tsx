'use client';

import {
  AlertDialog,
  AlertDialogContent,
  AlertDialogHeader,
  AlertDialogTitle,
  AlertDialogDescription,
} from '@/components/ui/alert-dialog';
import { Button } from './ui/button';
import { ChessPiece } from './chess-piece';
import type { Piece } from 'chess.js';

interface PromotionDialogProps {
  onSelect: (piece: 'q' | 'r' | 'b' | 'n') => void;
  color: 'w' | 'b';
}

export function PromotionDialog({ onSelect, color }: PromotionDialogProps) {
  const promotionPieces: ('q' | 'r' | 'b' | 'n')[] = ['q', 'r', 'b', 'n'];

  return (
    <AlertDialog open={true}>
      <AlertDialogContent>
        <AlertDialogHeader>
          <AlertDialogTitle>Promote Pawn</AlertDialogTitle>
          <AlertDialogDescription>
            Choose a piece to promote your pawn to.
          </AlertDialogDescription>
        </AlertDialogHeader>
        <div className="flex justify-around items-center py-4">
          {promotionPieces.map((p) => (
            <Button
              key={p}
              onClick={() => onSelect(p)}
              variant="ghost"
              className="h-20 w-20 p-2"
            >
              <ChessPiece piece={{ type: p, color } as Piece} />
            </Button>
          ))}
        </div>
      </AlertDialogContent>
    </AlertDialog>
  );
}
