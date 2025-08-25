'use client';

import { Piece } from 'chess.js';
import React from 'react';

// SVG components for each piece
const WhitePawn = () => <svg viewBox="0 0 45 45"><g fill="none" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.5 11.63V6M22.5 25s4.5-7.5 3-10.5c0 0-1.5-3-3-3-1.5 0-3 3-3 3 1.5 3 3 10.5 3 10.5" strokeLinecap="butt" /><path d="M22.5 25h-9c-1.5 0-3 1.5-3 3v2.5h18V28c0-1.5-1.5-3-3-3h-3zM12 39.5h21" fill="#FFF" /></g></svg>;
const BlackPawn = () => <svg viewBox="0 0 45 45"><g fill="#000" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.5 11.63V6M22.5 25s4.5-7.5 3-10.5c0 0-1.5-3-3-3-1.5 0-3 3-3 3 1.5 3 3 10.5 3 10.5" stroke="#fff" strokeLinecap="butt" /><path d="M22.5 25h-9c-1.5 0-3 1.5-3 3v2.5h18V28c0-1.5-1.5-3-3-3h-3zM12 39.5h21" stroke="#fff"/></g></svg>;

const WhiteRook = () => <svg viewBox="0 0 45 45"><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" strokeLinecap="butt" /><path d="M34 14l-3 3H14l-3-3" /><path d="M31 17v12.5H14V17" strokeLinecap="butt" strokeLinejoin="miter" /><path d="M31 29.5l1.5 2.5h-20l1.5-2.5" /><path d="M14 17h17" fill="none" strokeLinejoin="miter" /></g></svg>;
const BlackRook = () => <svg viewBox="0 0 45 45"><g fill="#000" fillRule="evenodd" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 39h27v-3H9v3zM12 36v-4h21v4H12zM11 14V9h4v2h5V9h5v2h5V9h4v5" strokeLinecap="butt" /><path d="M34 14l-3 3H14l-3-3" /><path d="M31 17v12.5H14V17" strokeLinecap="butt" strokeLinejoin="miter" /><path d="M31 29.5l1.5 2.5h-20l1.5-2.5" /><path d="M14 17h17" fill="none" strokeLinejoin="miter" /></g></svg>;

const WhiteKnight = () => <svg viewBox="0 0 45 45"><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c-4.5-9-4-11-4-16 0-4.5 4-8.5 4-13s-1.5-5.5-3-6c-2-.5-4 4-4 4" /><path d="M24 18c.5-2 2.5-3 4-2.5s2.5 4 2 6-2.5 3-4 2.5-2.5-4-2-6z" fill="#FFF" /><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z" fill="#000" /><path d="M15 15.5c-1.5 2.5-3 5-3 7.5s1.5 5 3 7.5" fill="none" strokeLinecap="butt" /></g></svg>;
const BlackKnight = () => <svg viewBox="0 0 45 45"><g fill="#000" fillRule="evenodd" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22 10c10.5 1 16.5 8 16 29H15c-4.5-9-4-11-4-16 0-4.5 4-8.5 4-13s-1.5-5.5-3-6c-2-.5-4 4-4 4" /><path d="M24 18c.5-2 2.5-3 4-2.5s2.5 4 2 6-2.5 3-4 2.5-2.5-4-2-6z" fill="#000" stroke="#fff" /><path d="M9.5 25.5a.5.5 0 1 1-1 0 .5.5 0 0 1 1 0z" fill="#fff" /><path d="M15 15.5c-1.5 2.5-3 5-3 7.5s1.5 5 3 7.5" fill="none" strokeLinecap="butt" /></g></svg>;

const WhiteBishop = () => <svg viewBox="0 0 45 45"><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 36h27v-2H9v2zm11-11.5L25 29" strokeLinecap="butt" /><path d="M14.5 32.5l5-5" strokeLinecap="butt" /><path d="M25 29l5-5" strokeLinecap="butt" /><path d="M17.5 24.5l5-5" strokeLinecap="butt" /><path d="M22.5 24.5c1.5-1.5 3-1.5 3 0 0 1.5-1.5 1.5-3 0zm0 0c-1.5-1.5-3-1.5-3 0 0 1.5 1.5 1.5 3 0z" /><path d="M22.5 14c-1.5-1.5-3-1.5-3 0L18 15.5s-2-1.5-3.5-1.5-3 1-3.5 3c-.5 2 0 4.5 0 4.5s1.5 1.5 2.5 1.5c1 0 1-1.5 1-1.5s.5-1.5 2.5-1.5 2.5 1.5 2.5 1.5-1 1.5-1 1.5c1 0 2.5-1.5 2.5-1.5s.5-2.5 0-4.5c-.5-2-2-3-3.5-3s-3.5 1.5-3.5 1.5L21 14c0-1.5 1-1.5 1.5 0z" /><path d="M22.5 12.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" /></g></svg>;
const BlackBishop = () => <svg viewBox="0 0 45 45"><g fill="#000" fillRule="evenodd" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M9 36h27v-2H9v2zm11-11.5L25 29" strokeLinecap="butt" /><path d="M14.5 32.5l5-5" strokeLinecap="butt" /><path d="M25 29l5-5" strokeLinecap="butt" /><path d="M17.5 24.5l5-5" strokeLinecap="butt" /><path d="M22.5 24.5c1.5-1.5 3-1.5 3 0 0 1.5-1.5 1.5-3 0zm0 0c-1.5-1.5-3-1.5-3 0 0 1.5 1.5 1.5 3 0z" /><path d="M22.5 14c-1.5-1.5-3-1.5-3 0L18 15.5s-2-1.5-3.5-1.5-3 1-3.5 3c-.5 2 0 4.5 0 4.5s1.5 1.5 2.5 1.5c1 0 1-1.5 1-1.5s.5-1.5 2.5-1.5 2.5 1.5 2.5 1.5-1 1.5-1 1.5c1 0 2.5-1.5 2.5-1.5s.5-2.5 0-4.5c-.5-2-2-3-3.5-3s-3.5 1.5-3.5 1.5L21 14c0-1.5 1-1.5 1.5 0z" /><path d="M22.5 12.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0z" /></g></svg>;

const WhiteQueen = () => <svg viewBox="0 0 45 45"><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM22.5 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM37 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15L14.5 11v14L7.5 14l1.5 12z" /><path d="M9 26c0 2 1.5 4 3.5 4h16c2 0 3.5-2 3.5-4" strokeLinecap="butt" /><path d="M11 30v2.5h23V30" /><path d="M12 39.5h21v-3H12v3z" strokeLinecap="butt" /></g></svg>;
const BlackQueen = () => <svg viewBox="0 0 45 45"><g fill="#000" fillRule="evenodd" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M8 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM22.5 9.5a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM37 12a2.5 2.5 0 1 1-5 0 2.5 2.5 0 0 1 5 0zM9 26c8.5-1.5 21-1.5 27 0l2-12-7 11V11l-5.5 13.5-3-15-3 15L14.5 11v14L7.5 14l1.5 12z" /><path d="M9 26c0 2 1.5 4 3.5 4h16c2 0 3.5-2 3.5-4" strokeLinecap="butt" /><path d="M11 30v2.5h23V30" /><path d="M12 39.5h21v-3H12v3z" strokeLinecap="butt" /></g></svg>;

const WhiteKing = () => <svg viewBox="0 0 45 45"><g fill="#FFF" fillRule="evenodd" stroke="#000" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.5 11.5V6M20 8h5" strokeLinecap="butt" /><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1.5-3-3-3-1.5 0-3 3-3 3 1.5 3 3 10.5 3 10.5" strokeLinecap="butt" /><path d="M22.5 25h-9c-1.5 0-3 1.5-3 3v2.5h18V28c0-1.5-1.5-3-3-3h-3zM12 39.5h21" /><path d="M11.5 30.5h22v-3h-22v3z" strokeLinecap="butt" /></g></svg>;
const BlackKing = () => <svg viewBox="0 0 45 45"><g fill="#000" fillRule="evenodd" stroke="#fff" strokeWidth="1.5" strokeLinecap="round" strokeLinejoin="round"><path d="M22.5 11.5V6M20 8h5" strokeLinecap="butt" /><path d="M22.5 25s4.5-7.5 3-10.5c0 0-1.5-3-3-3-1.5 0-3 3-3 3 1.5 3 3 10.5 3 10.5" strokeLinecap="butt" /><path d="M22.5 25h-9c-1.5 0-3 1.5-3 3v2.5h18V28c0-1.5-1.5-3-3-3h-3zM12 39.5h21" /><path d="M11.5 30.5h22v-3h-22v3z" strokeLinecap="butt" /></g></svg>;

const pieceMap = {
  w: {
    p: WhitePawn, r: WhiteRook, n: WhiteKnight, b: WhiteBishop, q: WhiteQueen, k: WhiteKing
  },
  b: {
    p: BlackPawn, r: BlackRook, n: BlackKnight, b: BlackBishop, q: BlackQueen, k: BlackKing
  }
};

interface ChessPieceProps {
  piece: Piece;
  className?: string;
}

export function ChessPiece({ piece, className }: ChessPieceProps) {
  const PieceComponent = pieceMap[piece.color][piece.type];
  if (!PieceComponent) return null;

  return (
    <div className={`w-full h-full p-1 drop-shadow-lg ${className}`}>
      <PieceComponent />
    </div>
  );
}
