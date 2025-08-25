'use client';

import { useState, useEffect, useMemo, useCallback } from 'react';
import { Chess } from 'chess.js';
import type { Square, Move, Piece } from 'chess.js';
import { ChessBoard } from '@/components/chess-board';
import { GameControls } from '@/components/game-controls';
import { PromotionDialog } from '@/components/promotion-dialog';
import { suggestMove } from '@/ai/flows/suggest-move';
import { useToast } from '@/hooks/use-toast';
import { Card } from '@/components/ui/card';

type GameMode = 'pvp' | 'pvc';

export default function Home() {
  const [game, setGame] = useState(() => new Chess());
  const [board, setBoard] = useState(game.board());
  const [selectedSquare, setSelectedSquare] = useState<Square | null>(null);
  const [legalMoves, setLegalMoves] = useState<string[]>([]);
  const [promotionMove, setPromotionMove] = useState<Move | null>(null);
  const [gameMode, setGameMode] = useState<GameMode>('pvc');
  const [aiExplanation, setAiExplanation] = useState('');
  const [isAiThinking, setIsAiThinking] = useState(false);
  const { toast } = useToast();

  const isPlayerTurn = useMemo(() => {
    if (gameMode === 'pvp') return true;
    return game.turn() === 'w';
  }, [game, gameMode]);

  const kingInCheckSquare = useMemo(() => {
    if (!game.isCheck()) return null;
    const kingPos = board
      .flat()
      .find(
        (p) => p?.type === 'k' && p.color === game.turn()
      );
    return kingPos?.square || null;
  }, [game, board]);

  const makeMove = useCallback(
    (move: string | Move) => {
      try {
        const result = game.move(move);
        if (result) {
          setBoard(game.board());
          return result;
        }
      } catch (e) {
        // This can happen with promotion moves, chess.js is a bit weird.
        // We will handle it gracefully.
      }
      return null;
    },
    [game]
  );
  
  const triggerAiMove = useCallback(async () => {
    if (game.isGameOver() || game.turn() !== 'b') return;
  
    setIsAiThinking(true);
    setAiExplanation('');
  
    try {
      const { move, explanation } = await suggestMove({ boardStateFen: game.fen() });
      setAiExplanation(explanation);
      const moveResult = makeMove(move);
      if (!moveResult) {
         // Fallback if suggested move is illegal
        const moves = game.moves();
        if(moves.length > 0) {
            makeMove(moves[Math.floor(Math.random() * moves.length)]);
        }
      }
    } catch (error) {
      console.error('AI move failed:', error);
      toast({
        title: 'AI Error',
        description: 'The AI failed to make a move. A random move was made instead.',
        variant: 'destructive',
      });
      // Fallback to a random move if AI fails
      const moves = game.moves();
      if(moves.length > 0) {
        makeMove(moves[Math.floor(Math.random() * moves.length)]);
      }
    } finally {
      setIsAiThinking(false);
    }
  }, [game, makeMove, toast]);

  useEffect(() => {
    if (gameMode === 'pvc' && game.turn() === 'b' && !game.isGameOver()) {
      // Add a small delay for better UX
      const timer = setTimeout(() => triggerAiMove(), 500);
      return () => clearTimeout(timer);
    }
  }, [game.turn(), game.history().length, gameMode, game, triggerAiMove]);

  const handleSquareClick = (square: Square) => {
    if (!isPlayerTurn || game.isGameOver()) return;

    if (selectedSquare) {
      const move = {
        from: selectedSquare,
        to: square,
        promotion: 'q', // Default to queen, will be updated by dialog if needed
      };

      const isPromotion = legalMoves.some(
        (m) => m.startsWith(`${selectedSquare}${square}`) && m.includes('=')
      );

      if (isPromotion) {
        setPromotionMove(move as Move);
        return;
      }
      
      const moveResult = makeMove(move);

      if (moveResult) {
        setSelectedSquare(null);
        setLegalMoves([]);
      } else {
        // If the move is invalid, maybe it's a click on another piece.
        // Select the new piece instead.
        const piece = game.get(square);
        if (piece && piece.color === game.turn()) {
          setSelectedSquare(square);
          const moves = game.moves({ square, verbose: true });
          setLegalMoves(moves.map((m) => m.to));
        } else {
          setSelectedSquare(null);
          setLegalMoves([]);
        }
      }
    } else {
      const piece = game.get(square);
      if (piece && piece.color === game.turn()) {
        setSelectedSquare(square);
        const moves = game.moves({ square, verbose: true });
        setLegalMoves(moves.map((m) => m.to));
      }
    }
  };

  const handlePromotionSelect = (piece: 'q' | 'r' | 'b' | 'n') => {
    if (!promotionMove) return;
    const moveWithPromotion = { ...promotionMove, promotion: piece };
    
    if (makeMove(moveWithPromotion)) {
      setPromotionMove(null);
      setSelectedSquare(null);
      setLegalMoves([]);
    }
  };

  const handleRestart = useCallback(() => {
    const newGame = new Chess();
    setGame(newGame);
    setBoard(newGame.board());
    setSelectedSquare(null);
    setLegalMoves([]);
    setPromotionMove(null);
    setAiExplanation('');
    setIsAiThinking(false);
  }, []);

  const handleUndo = useCallback(() => {
    game.undo();
    if (gameMode === 'pvc' && game.turn() === 'b') {
      game.undo();
    }
    setBoard(game.board());
    setSelectedSquare(null);
    setLegalMoves([]);
    setAiExplanation('');
  }, [game, gameMode]);

  return (
    <main className="flex min-h-screen flex-col items-center justify-center p-4 bg-background dark:bg-background">
      <div className="w-full max-w-7xl mx-auto">
        <h1 className="text-4xl font-bold text-center mb-4 text-foreground dark:text-foreground font-headline">ChessMate</h1>
        <div className="flex flex-col lg:flex-row gap-8">
          <Card className="lg:w-2/3 p-4 shadow-lg relative aspect-square flex items-center justify-center bg-card">
            <ChessBoard
              board={board}
              onSquareClick={handleSquareClick}
              legalMoves={legalMoves}
              selectedSquare={selectedSquare}
              kingInCheckSquare={kingInCheckSquare}
              isBoardFlipped={gameMode === 'pvc' && game.turn() === 'b'}
            />
             {(isAiThinking || (gameMode === 'pvc' && !isPlayerTurn && !game.isGameOver())) && (
              <div className="absolute inset-0 bg-black/30 flex items-center justify-center rounded-lg">
                <div className="text-white text-2xl font-bold">AI is thinking...</div>
              </div>
            )}
          </Card>
          <div className="lg:w-1/3">
            <GameControls
              game={game}
              gameMode={gameMode}
              setGameMode={setGameMode}
              onRestart={handleRestart}
              onUndo={handleUndo}
              aiExplanation={aiExplanation}
            />
          </div>
        </div>
      </div>
      {promotionMove && (
        <PromotionDialog
          onSelect={handlePromotionSelect}
          color={game.turn() === 'w' ? 'b' : 'w'} // The color of the promoted piece is the one who just moved
        />
      )}
    </main>
  );
}
