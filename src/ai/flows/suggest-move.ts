'use server';

/**
 * @fileOverview An AI agent that suggests a chess move for the user.
 *
 * - suggestMove - A function that suggests a move for the user.
 * - SuggestMoveInput - The input type for the suggestMove function.
 * - SuggestMoveOutput - The return type for the suggestMove function.
 */

import {ai} from '@/ai/genkit';
import {z} from 'genkit';

const SuggestMoveInputSchema = z.object({
  boardStateFen: z
    .string()
    .describe('The current state of the chess board in FEN notation.'),
});
export type SuggestMoveInput = z.infer<typeof SuggestMoveInputSchema>;

const SuggestMoveOutputSchema = z.object({
  move: z.string().describe('The suggested move in algebraic notation.'),
  explanation: z
    .string()
    .describe('The explanation for why the move was suggested.'),
});
export type SuggestMoveOutput = z.infer<typeof SuggestMoveOutputSchema>;

export async function suggestMove(input: SuggestMoveInput): Promise<SuggestMoveOutput> {
  return suggestMoveFlow(input);
}

const prompt = ai.definePrompt({
  name: 'suggestMovePrompt',
  input: {schema: SuggestMoveInputSchema},
  output: {schema: SuggestMoveOutputSchema},
  prompt: `You are a chess grandmaster. Given the current state of the board,
you will suggest the best move for the current player.

Board State (FEN Notation): {{{boardStateFen}}}

Respond with the move in algebraic notation, and a brief explanation of why
the move is good. Focus on the tactical and strategic advantages.

Output:
Move: <move>
Explanation: <explanation>`,
});

const suggestMoveFlow = ai.defineFlow(
  {
    name: 'suggestMoveFlow',
    inputSchema: SuggestMoveInputSchema,
    outputSchema: SuggestMoveOutputSchema,
  },
  async input => {
    const {output} = await prompt(input);
    return output!;
  }
);
