import React from 'react';
import { motion } from 'framer-motion';
import Tile, { TileData } from './Tile';

interface GameLaneProps {
  laneIndex: number;
  tiles: TileData[];
  onTileTap: (tileId: string) => void;
  isActive: boolean;
}

export default function GameLane({ laneIndex, tiles, onTileTap, isActive }: GameLaneProps) {
  return (
    <div className="relative flex-1 h-full border-l border-r border-surface/30 game-area">
      {/* Tap Zone */}
      <motion.div
        animate={isActive ? { backgroundColor: 'rgba(59, 130, 246, 0.2)' } : {}}
        className="absolute bottom-0 left-0 right-0 h-20 border-2 border-primary/50 rounded-t-lg bg-primary/10"
      >
        <div className="flex items-center justify-center h-full">
          <div className="w-12 h-12 border-2 border-primary rounded-full bg-primary/20" />
        </div>
      </motion.div>

      {/* Tiles */}
      {tiles.map((tile) => (
        <Tile
          key={tile.id}
          tile={tile}
          position={tile.timing}
          onTap={onTileTap}
          variant="active"
        />
      ))}

      {/* Lane Background Effects */}
      <div className="absolute inset-0 pointer-events-none">
        <div className="h-full bg-gradient-to-b from-transparent via-transparent to-primary/5" />
      </div>
    </div>
  );
}