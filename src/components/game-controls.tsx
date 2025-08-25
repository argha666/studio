'use client';

import { Chess } from 'chess.js';
import { RotateCcw, Undo2, Lightbulb, Users, Bot } from 'lucide-react';
import { Button } from './ui/button';
import { Card, CardContent, CardHeader, CardTitle } from './ui/card';
import { ScrollArea } from './ui/scroll-area';
import { Tabs, TabsList, TabsTrigger } from './ui/tabs';
import { Separator } from './ui/separator';

interface GameControlsProps {
  game: Chess;
  gameMode: 'pvp' | 'pvc';
  setGameMode: (mode: 'pvp' | 'pvc') => void;
  onRestart: () => void;
  onUndo: () => void;
  aiExplanation: string;
}

export function GameControls({ game, gameMode, setGameMode, onRestart, onUndo, aiExplanation }: GameControlsProps) {
  const moveHistory = game.history({ verbose: true });

  const getGameStatus = () => {
    if (game.isCheckmate()) return `Checkmate! ${game.turn() === 'w' ? 'Black' : 'White'} wins.`;
    if (game.isStalemate()) return "Stalemate - It's a draw.";
    if (game.isThreefoldRepetition()) return "Draw by threefold repetition.";
    if (game.isInsufficientMaterial()) return "Draw by insufficient material.";
    if (game.isDraw()) return "It's a draw.";
    if (game.isCheck()) return `Check! ${game.turn() === 'w' ? 'White' : 'Black'} to move.`;
    return `${game.turn() === 'w' ? 'White' : 'Black'} to move.`;
  };

  return (
    <Card className="shadow-lg h-full flex flex-col bg-card text-card-foreground">
      <CardHeader>
        <CardTitle className="font-headline text-2xl">Game Controls</CardTitle>
        <p className="text-muted-foreground">{getGameStatus()}</p>
      </CardHeader>
      <CardContent className="flex-grow flex flex-col gap-4">
        <Tabs value={gameMode} onValueChange={(value) => setGameMode(value as 'pvp' | 'pvc')} className="w-full">
          <TabsList className="grid w-full grid-cols-2">
            <TabsTrigger value="pvc"><Bot className="mr-2 h-4 w-4" />Player vs AI</TabsTrigger>
            <TabsTrigger value="pvp"><Users className="mr-2 h-4 w-4" />Player vs Player</TabsTrigger>
          </TabsList>
        </Tabs>
        
        <div className="flex gap-2">
          <Button onClick={onRestart} variant="secondary" className="w-full">
            <RotateCcw className="mr-2 h-4 w-4" />
            Restart
          </Button>
          <Button onClick={onUndo} variant="secondary" className="w-full" disabled={moveHistory.length === 0}>
            <Undo2 className="mr-2 h-4 w-4" />
            Undo
          </Button>
        </div>

        <Separator />
        
        <div className="flex-grow flex flex-col min-h-0">
            <h3 className="text-lg font-semibold mb-2 font-headline">Move History</h3>
            <ScrollArea className="flex-grow h-48 border rounded-md p-2 bg-background dark:bg-muted">
                {moveHistory.length === 0 ? (
                    <p className="text-muted-foreground text-center pt-4">No moves yet.</p>
                ) : (
                    <ol className="space-y-1">
                    {moveHistory.reduce((acc, move, index) => {
                        if (index % 2 === 0) {
                        acc.push([move]);
                        } else {
                        acc[acc.length - 1].push(move);
                        }
                        return acc;
                    }, [] as any[][]).map((turn, i) => (
                        <li key={i} className="flex items-center gap-4 text-sm px-2 py-1 rounded-md hover:bg-muted/50">
                            <span className="font-bold w-6">{i + 1}.</span>
                            <span className="w-16">{turn[0]?.san}</span>
                            {turn[1] && <span className="w-16">{turn[1]?.san}</span>}
                        </li>
                    ))}
                    </ol>
                )}
            </ScrollArea>
        </div>
        
        {gameMode === 'pvc' && aiExplanation && (
            <div className="mt-auto">
                <Separator className="my-4" />
                <h3 className="text-lg font-semibold mb-2 font-headline flex items-center">
                    <Lightbulb className="mr-2 h-5 w-5 text-accent" />
                    AI Suggestion
                </h3>
                <p className="text-sm text-muted-foreground bg-muted p-3 rounded-md">{aiExplanation}</p>
            </div>
        )}
      </CardContent>
    </Card>
  );
}
