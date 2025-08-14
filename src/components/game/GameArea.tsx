import React, { useState, useEffect, useCallback } from 'react';
import { motion } from 'framer-motion';
import GameLane from './GameLane';
import { TileData } from './Tile';
import { useGameStore } from '../../store/gameStore';

interface GameAreaProps {
  isPlaying: boolean;
  onScoreUpdate: (score: number, combo: number, accuracy: number) => void;
}

export default function GameArea({ isPlaying, onScoreUpdate }: GameAreaProps) {
  const { gameState } = useGameStore();
  const [lanes, setLanes] = useState<TileData[][]>([[], [], [], []]);
  const [activeLanes, setActiveLanes] = useState<boolean[]>([false, false, false, false]);
  const [gameTime, setGameTime] = useState(0);
  const [totalTiles, setTotalTiles] = useState(0);
  const [hitTiles, setHitTiles] = useState(0);

  // Generate tiles based on song BPM and difficulty
  const generateTiles = useCallback(() => {
    if (!gameState.currentSong) return;

    const { bpm, difficultyLevel, duration } = gameState.currentSong;
    const beatInterval = 60 / bpm; // seconds per beat
    const tilesPerBeat = difficultyLevel; // more tiles for higher difficulty
    const totalBeats = Math.floor(duration / beatInterval);
    
    const newLanes: TileData[][] = [[], [], [], []];
    let tileId = 0;

    for (let beat = 0; beat < totalBeats; beat++) {
      const timeInMs = beat * beatInterval * 1000;
      
      // Generate tiles based on difficulty
      for (let i = 0; i < tilesPerBeat; i++) {
        if (Math.random() < 0.6) { // 60% chance to spawn a tile
          const lane = Math.floor(Math.random() * 4);
          const tile: TileData = {
            id: `tile-${tileId++}`,
            lane,
            timing: timeInMs,
            type: 'tap',
          };
          newLanes[lane].push(tile);
        }
      }
    }

    setLanes(newLanes);
    setTotalTiles(newLanes.flat().length);
  }, [gameState.currentSong]);

  // Game loop
  useEffect(() => {
    if (!isPlaying) return;

    const interval = setInterval(() => {
      setGameTime(prev => prev + 50);
    }, 50);

    return () => clearInterval(interval);
  }, [isPlaying]);

  // Initialize tiles when song changes
  useEffect(() => {
    if (gameState.currentSong) {
      generateTiles();
      setGameTime(0);
      setHitTiles(0);
    }
  }, [gameState.currentSong, generateTiles]);

  // Update tile positions
  useEffect(() => {
    if (!isPlaying) return;

    setLanes(prevLanes => 
      prevLanes.map(lane => 
        lane.map(tile => ({
          ...tile,
          timing: tile.timing - gameTime + window.innerHeight - 200
        })).filter(tile => tile.timing > -100) // Remove tiles that have passed
      )
    );
  }, [gameTime, isPlaying]);

  const handleTileTap = useCallback((tileId: string) => {
    setLanes(prevLanes => {
      const newLanes = prevLanes.map(lane => 
        lane.filter(tile => {
          if (tile.id === tileId) {
            // Check if tile is in hit zone (bottom 100px)
            const isInHitZone = tile.timing >= window.innerHeight - 200 && tile.timing <= window.innerHeight - 100;
            if (isInHitZone) {
              setHitTiles(prev => prev + 1);
              return false; // Remove the tile
            }
          }
          return true;
        })
      );
      return newLanes;
    });

    // Update score and combo
    const newScore = gameState.score + 100;
    const newCombo = gameState.combo + 1;
    const newAccuracy = totalTiles > 0 ? (hitTiles / totalTiles) * 100 : 100;

    onScoreUpdate(newScore, newCombo, newAccuracy);
  }, [gameState.score, gameState.combo, hitTiles, totalTiles, onScoreUpdate]);

  const handleLaneTouch = (laneIndex: number) => {
    setActiveLanes(prev => {
      const newActive = [...prev];
      newActive[laneIndex] = true;
      setTimeout(() => {
        setActiveLanes(current => {
          const updated = [...current];
          updated[laneIndex] = false;
          return updated;
        });
      }, 150);
      return newActive;
    });

    // Find active tile in this lane
    const activeTile = lanes[laneIndex].find(tile => 
      tile.timing >= window.innerHeight - 200 && tile.timing <= window.innerHeight - 100
    );

    if (activeTile) {
      handleTileTap(activeTile.id);
    }
  };

  return (
    <div className="flex h-full bg-gradient-to-b from-bg to-surface game-area">
      {lanes.map((laneTiles, index) => (
        <div
          key={index}
          className="flex-1 relative"
          onTouchStart={(e) => {
            e.preventDefault();
            handleLaneTouch(index);
          }}
          onClick={() => handleLaneTouch(index)}
        >
          <GameLane
            laneIndex={index}
            tiles={laneTiles}
            onTileTap={handleTileTap}
            isActive={activeLanes[index]}
          />
        </div>
      ))}
      
      {/* Visual effects */}
      <motion.div
        className="absolute inset-0 pointer-events-none"
        animate={{
          background: isPlaying 
            ? 'linear-gradient(to bottom, rgba(59, 130, 246, 0.1), transparent)'
            : 'transparent'
        }}
      />
    </div>
  );
}