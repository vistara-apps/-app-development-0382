import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { Play, Trophy, ShoppingBag, Music, Zap } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useGameStore } from '../store/gameStore';

export default function HomePage() {
  const navigate = useNavigate();
  const { songs, user } = useGameStore();
  const [showTutorial, setShowTutorial] = useState(false);

  const availableSongs = songs.filter(song => song.isPurchased);

  const handleSongSelect = (songId: string) => {
    navigate(`/game/${songId}`);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-bg via-surface to-bg">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-surface">
        <motion.div
          initial={{ opacity: 0, x: -20 }}
          animate={{ opacity: 1, x: 0 }}
          className="flex items-center space-x-3"
        >
          <div className="w-10 h-10 bg-gradient-to-br from-primary to-accent rounded-lg flex items-center justify-center">
            <Music className="w-6 h-6 text-white" />
          </div>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">RhythmVerse</h1>
            <p className="text-sm text-text-secondary">Tap to the beat</p>
          </div>
        </motion.div>
        
        <ConnectButton />
      </header>

      {/* Hero Section */}
      <section className="px-4 py-8 text-center">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.2 }}
        >
          <h2 className="text-4xl font-bold text-text-primary mb-4">
            Your Pocket-Sized
            <span className="block text-accent">Music Adventure</span>
          </h2>
          <p className="text-lg text-text-secondary mb-8 max-w-md mx-auto">
            Tap falling tiles in sync with the music. Simple to learn, impossible to master.
          </p>
          
          <div className="flex flex-col sm:flex-row items-center justify-center space-y-4 sm:space-y-0 sm:space-x-4">
            <Button
              size="lg"
              icon={Play}
              onClick={() => setShowTutorial(true)}
              className="w-full sm:w-auto"
            >
              Start Playing
            </Button>
            <Button
              variant="outline"
              size="lg"
              icon={Zap}
              onClick={() => setShowTutorial(true)}
              className="w-full sm:w-auto"
            >
              Tutorial
            </Button>
          </div>
        </motion.div>
      </section>

      {/* Song Library */}
      <section className="px-4 py-8">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          transition={{ delay: 0.4 }}
        >
          <h3 className="text-2xl font-semibold text-text-primary mb-6">Song Library</h3>
          
          <div className="grid gap-4">
            {availableSongs.map((song, index) => (
              <motion.div
                key={song.id}
                initial={{ opacity: 0, x: -20 }}
                animate={{ opacity: 1, x: 0 }}
                transition={{ delay: 0.1 * index }}
                className="bg-surface rounded-lg p-4 border border-surface/50 hover:border-primary/50 transition-colors cursor-pointer"
                onClick={() => handleSongSelect(song.id)}
              >
                <div className="flex items-center justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-text-primary">{song.title}</h4>
                    <p className="text-text-secondary text-sm">{song.artist}</p>
                    <div className="flex items-center space-x-4 mt-2 text-xs text-text-secondary">
                      <span>Difficulty: {song.difficultyLevel}/5</span>
                      <span>BPM: {song.bpm}</span>
                      <span>{Math.floor(song.duration / 60)}:{(song.duration % 60).toString().padStart(2, '0')}</span>
                    </div>
                  </div>
                  
                  <div className="flex flex-col items-center space-y-2">
                    <div className="flex">
                      {[...Array(5)].map((_, i) => (
                        <div
                          key={i}
                          className={`w-2 h-2 rounded-full ${
                            i < song.difficultyLevel ? 'bg-accent' : 'bg-surface'
                          }`}
                        />
                      ))}
                    </div>
                    <Button size="sm" icon={Play}>
                      Play
                    </Button>
                  </div>
                </div>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* Quick Actions */}
      <section className="px-4 py-8">
        <div className="grid grid-cols-2 gap-4">
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.6 }}
          >
            <Button
              variant="secondary"
              size="lg"
              icon={Trophy}
              onClick={() => navigate('/leaderboard')}
              className="w-full h-20 flex-col"
            >
              <span className="text-lg font-semibold">Leaderboard</span>
              <span className="text-sm opacity-70">View Rankings</span>
            </Button>
          </motion.div>
          
          <motion.div
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ delay: 0.7 }}
          >
            <Button
              variant="secondary"
              size="lg"
              icon={ShoppingBag}
              onClick={() => navigate('/shop')}
              className="w-full h-20 flex-col"
            >
              <span className="text-lg font-semibold">Shop</span>
              <span className="text-sm opacity-70">New Songs</span>
            </Button>
          </motion.div>
        </div>
      </section>

      {/* Tutorial Modal */}
      <Modal
        isOpen={showTutorial}
        onClose={() => setShowTutorial(false)}
        title="How to Play"
      >
        <div className="space-y-4">
          <div className="text-center">
            <div className="w-20 h-20 bg-primary/20 rounded-full flex items-center justify-center mx-auto mb-4">
              <Music className="w-10 h-10 text-primary" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary mb-2">Welcome to RhythmVerse!</h3>
          </div>
          
          <div className="space-y-3 text-text-secondary">
            <p>🎵 <strong>Tap tiles</strong> as they fall down the screen</p>
            <p>🎯 <strong>Time your taps</strong> to match the music beat</p>
            <p>🔥 <strong>Build combos</strong> for higher scores</p>
            <p>🏆 <strong>Compete</strong> on global leaderboards</p>
            <p>🎼 <strong>Unlock</strong> new songs and challenge yourself</p>
          </div>
          
          <div className="pt-4">
            <Button
              onClick={() => {
                setShowTutorial(false);
                if (availableSongs.length > 0) {
                  handleSongSelect(availableSongs[0].id);
                }
              }}
              className="w-full"
              size="lg"
            >
              Start First Song
            </Button>
          </div>
        </div>
      </Modal>
    </div>
  );
}