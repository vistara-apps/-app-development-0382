import React from 'react';
import { motion } from 'framer-motion';

export interface TileData {
  id: string;
  lane: number;
  timing: number;
  duration?: number;
  type: 'tap' | 'hold';
}

interface TileProps {
  tile: TileData;
  position: number;
  onTap: (tileId: string) => void;
  variant?: 'active' | 'inactive' | 'missed';
}

export default function Tile({ tile, position, onTap, variant = 'active' }: TileProps) {
  const handleTap = () => {
    if (variant === 'active') {
      onTap(tile.id);
    }
  };

  const variants = {
    active: 'bg-primary border-primary/50 hover:bg-primary/90',
    inactive: 'bg-surface border-surface/50',
    missed: 'bg-danger border-danger/50',
  };

  return (
    <motion.div
      initial={{ y: -100, opacity: 0 }}
      animate={{ 
        y: position,
        opacity: variant === 'missed' ? 0.6 : 1,
      }}
      exit={{ y: window.innerHeight + 100, opacity: 0 }}
      transition={{ type: 'linear', duration: 0.1 }}
      className={`
        absolute w-full h-16 border-2 rounded-md cursor-pointer transition-all duration-150
        ${variants[variant]}
        ${variant === 'active' ? 'shadow-lg shadow-primary/25' : ''}
      `}
      onClick={handleTap}
      onTouchStart={(e) => {
        e.preventDefault();
        handleTap();
      }}
    >
      <div className="flex items-center justify-center h-full">
        <motion.div
          animate={variant === 'active' ? { scale: [1, 1.1, 1] } : {}}
          transition={{ duration: 0.5, repeat: Infinity }}
          className="w-8 h-8 bg-white/80 rounded-full"
        />
      </div>
    </motion.div>
  );
}