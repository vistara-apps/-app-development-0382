import React, { useState, useEffect, useRef } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { useParams, useNavigate } from 'react-router-dom';
import { Pause, Play, Home, RotateCcw } from 'lucide-react';
import GameArea from '../components/game/GameArea';
import ScoreDisplay from '../components/ui/ScoreDisplay';
import ProgressBar from '../components/ui/ProgressBar';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useGameStore } from '../store/gameStore';

export default function GameplayPage() {
  const { songId } = useParams<{ songId: string }>();
  const navigate = useNavigate();
  const { songs, gameState, setCurrentSong, updateGameState, resetGameState, addLeaderboardEntry, user } = useGameStore();
  
  const [isPlaying, setIsPlaying] = useState(false);
  const [isPaused, setIsPaused] = useState(false);
  const [gameProgress, setGameProgress] = useState(0);
  const [showResults, setShowResults] = useState(false);
  const [gameStartTime, setGameStartTime] = useState<number | null>(null);
  
  const audioRef = useRef<HTMLAudioElement | null>(null);

  const song = songs.find(s => s.id === songId);

  useEffect(() => {
    if (song) {
      setCurrentSong(song);
      resetGameState();
    } else {
      navigate('/');
    }
  }, [song, setCurrentSong, resetGameState, navigate]);

  useEffect(() => {
    if (!song) return;

    // Create audio element for background music simulation
    // In a real implementation, you would load actual audio files
    const audio = new Audio();
    audio.loop = false;
    audio.volume = 0.7;
    audioRef.current = audio;

    return () => {
      if (audioRef.current) {
        audioRef.current.pause();
        audioRef.current = null;
      }
    };
  }, [song]);

  const startGame = () => {
    setIsPlaying(true);
    setIsPaused(false);
    setGameStartTime(Date.now());
    updateGameState({ isPlaying: true });
    
    if (audioRef.current) {
      audioRef.current.play().catch(console.error);
    }
  };

  const pauseGame = () => {
    setIsPaused(true);
    setIsPlaying(false);
    updateGameState({ isPlaying: false });
    
    if (audioRef.current) {
      audioRef.current.pause();
    }
  };

  const resumeGame = () => {
    setIsPaused(false);
    setIsPlaying(true);
    updateGameState({ isPlaying: true });
    
    if (audioRef.current) {
      audioRef.current.play().catch(console.error);
    }
  };

  const endGame = () => {
    setIsPlaying(false);
    setShowResults(true);
    updateGameState({ isPlaying: false });
    
    if (audioRef.current) {
      audioRef.current.pause();
    }

    // Add to leaderboard
    if (song && user) {
      const entry = {
        id: `${user.id}-${song.id}-${Date.now()}`,
        userId: user.id,
        songId: song.id,
        score: gameState.score,
        accuracy: gameState.accuracy,
        timestamp: Date.now(),
        playerName: user.displayName,
      };
      addLeaderboardEntry(entry);
    }
  };

  const restartGame = () => {
    resetGameState();
    setGameProgress(0);
    setShowResults(false);
    setGameStartTime(null);
    startGame();
  };

  const handleScoreUpdate = (score: number, combo: number, accuracy: number) => {
    updateGameState({ score, combo, accuracy });
  };

  // Update game progress
  useEffect(() => {
    if (!isPlaying || !song || !gameStartTime) return;

    const interval = setInterval(() => {
      const elapsed = Date.now() - gameStartTime;
      const progress = Math.min((elapsed / 1000) / song.duration * 100, 100);
      setGameProgress(progress);

      if (progress >= 100) {
        endGame();
      }
    }, 100);

    return () => clearInterval(interval);
  }, [isPlaying, song, gameStartTime]);

  if (!song) {
    return (
      <div className="min-h-screen bg-bg flex items-center justify-center">
        <div className="text-center">
          <h2 className="text-xl text-text-primary mb-4">Song not found</h2>
          <Button onClick={() => navigate('/')}>Go Home</Button>
        </div>
      </div>
    );
  }

  return (
    <div className="min-h-screen bg-bg flex flex-col">
      {/* Header */}
      <header className="flex items-center justify-between p-4 bg-surface/50 backdrop-blur-sm border-b border-surface">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            icon={Home}
            onClick={() => navigate('/')}
          >
            Home
          </Button>
          <div>
            <h2 className="font-semibold text-text-primary">{song.title}</h2>
            <p className="text-sm text-text-secondary">{song.artist}</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          {!isPlaying && !isPaused && (
            <Button size="sm" icon={Play} onClick={startGame}>
              Start
            </Button>
          )}
          {isPlaying && (
            <Button size="sm" icon={Pause} onClick={pauseGame}>
              Pause
            </Button>
          )}
          {isPaused && (
            <Button size="sm" icon={Play} onClick={resumeGame}>
              Resume
            </Button>
          )}
        </div>
      </header>

      {/* Game Info */}
      <div className="px-4 py-2 bg-surface/30">
        <div className="flex items-center justify-between mb-2">
          <ScoreDisplay
            score={gameState.score}
            combo={gameState.combo}
            accuracy={gameState.accuracy}
          />
        </div>
        <ProgressBar progress={gameProgress} />
      </div>

      {/* Game Area */}
      <div className="flex-1 relative overflow-hidden">
        <GameArea
          isPlaying={isPlaying}
          onScoreUpdate={handleScoreUpdate}
        />
        
        {/* Overlay for paused state */}
        <AnimatePresence>
          {isPaused && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-40"
            >
              <div className="text-center">
                <h3 className="text-2xl font-bold text-text-primary mb-6">Game Paused</h3>
                <div className="flex flex-col space-y-4">
                  <Button size="lg" icon={Play} onClick={resumeGame}>
                    Resume
                  </Button>
                  <Button variant="outline" size="lg" icon={RotateCcw} onClick={restartGame}>
                    Restart
                  </Button>
                  <Button variant="secondary" size="lg" icon={Home} onClick={() => navigate('/')}>
                    Home
                  </Button>
                </div>
              </div>
            </motion.div>
          )}
        </AnimatePresence>

        {/* Start Game Overlay */}
        <AnimatePresence>
          {!isPlaying && !isPaused && !showResults && (
            <motion.div
              initial={{ opacity: 0 }}
              animate={{ opacity: 1 }}
              exit={{ opacity: 0 }}
              className="absolute inset-0 bg-black/60 backdrop-blur-sm flex items-center justify-center z-40"
            >
              <div className="text-center">
                <motion.div
                  initial={{ scale: 0.8 }}
                  animate={{ scale: 1 }}
                  className="mb-8"
                >
                  <h3 className="text-3xl font-bold text-text-primary mb-2">{song.title}</h3>
                  <p className="text-lg text-text-secondary mb-4">{song.artist}</p>
                  <div className="flex items-center justify-center space-x-6 text-sm text-text-secondary mb-8">
                    <span>Difficulty: {song.difficultyLevel}/5</span>
                    <span>BPM: {song.bpm}</span>
                    <span>{Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}</span>
                  </div>
                </motion.div>
                
                <Button size="lg" icon={Play} onClick={startGame} className="px-8">
                  Start Game
                </Button>
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>

      {/* Results Modal */}
      <Modal
        isOpen={showResults}
        onClose={() => setShowResults(false)}
        title="Song Complete!"
      >
        <div className="text-center space-y-6">
          <ScoreDisplay
            score={gameState.score}
            combo={gameState.combo}
            accuracy={gameState.accuracy}
            variant="large"
          />
          
          <div className="space-y-3">
            <div className="flex justify-between text-text-secondary">
              <span>Song:</span>
              <span className="text-text-primary">{song.title}</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Difficulty:</span>
              <span className="text-text-primary">{song.difficultyLevel}/5</span>
            </div>
            <div className="flex justify-between text-text-secondary">
              <span>Max Combo:</span>
              <span className="text-text-primary">{gameState.combo}x</span>
            </div>
          </div>
          
          <div className="flex flex-col space-y-3">
            <Button size="lg" icon={RotateCcw} onClick={restartGame}>
              Play Again
            </Button>
            <Button variant="outline" size="lg" onClick={() => navigate('/leaderboard')}>
              View Leaderboard
            </Button>
            <Button variant="secondary" size="lg" icon={Home} onClick={() => navigate('/')}>
              Home
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}