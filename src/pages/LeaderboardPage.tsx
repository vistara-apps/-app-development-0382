import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, Trophy, Medal, Award, Crown } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import Button from '../components/ui/Button';
import { useGameStore } from '../store/gameStore';

export default function LeaderboardPage() {
  const navigate = useNavigate();
  const { leaderboard, songs, user } = useGameStore();
  const [selectedSong, setSelectedSong] = useState<string>('all');

  const filteredLeaderboard = selectedSong === 'all' 
    ? leaderboard 
    : leaderboard.filter(entry => entry.songId === selectedSong);

  const topEntries = filteredLeaderboard.slice(0, 100);

  const getRankIcon = (position: number) => {
    switch (position) {
      case 1:
        return <Crown className="w-6 h-6 text-yellow-400" />;
      case 2:
        return <Medal className="w-6 h-6 text-gray-400" />;
      case 3:
        return <Award className="w-6 h-6 text-amber-600" />;
      default:
        return <Trophy className="w-5 h-5 text-text-secondary" />;
    }
  };

  const getRankStyle = (position: number) => {
    switch (position) {
      case 1:
        return 'bg-gradient-to-r from-yellow-500/20 to-amber-500/20 border-yellow-500/30';
      case 2:
        return 'bg-gradient-to-r from-gray-400/20 to-slate-400/20 border-gray-400/30';
      case 3:
        return 'bg-gradient-to-r from-amber-600/20 to-orange-600/20 border-amber-600/30';
      default:
        return 'bg-surface border-surface/50';
    }
  };

  return (
    <div className="min-h-screen bg-bg">
      {/* Header */}
      <header className="flex items-center justify-between p-4 border-b border-surface">
        <div className="flex items-center space-x-4">
          <Button
            variant="outline"
            size="sm"
            icon={ArrowLeft}
            onClick={() => navigate('/')}
          >
            Back
          </Button>
          <div>
            <h1 className="text-2xl font-bold text-text-primary">Leaderboard</h1>
            <p className="text-sm text-text-secondary">Global Rankings</p>
          </div>
        </div>
        
        <div className="flex items-center space-x-2">
          <Trophy className="w-6 h-6 text-accent" />
        </div>
      </header>

      {/* Song Filter */}
      <div className="p-4 border-b border-surface">
        <div className="flex space-x-2 overflow-x-auto pb-2">
          <Button
            variant={selectedSong === 'all' ? 'primary' : 'outline'}
            size="sm"
            onClick={() => setSelectedSong('all')}
          >
            All Songs
          </Button>
          {songs.filter(song => song.isPurchased).map(song => (
            <Button
              key={song.id}
              variant={selectedSong === song.id ? 'primary' : 'outline'}
              size="sm"
              onClick={() => setSelectedSong(song.id)}
              className="whitespace-nowrap"
            >
              {song.title}
            </Button>
          ))}
        </div>
      </div>

      {/* Leaderboard List */}
      <div className="p-4">
        {topEntries.length === 0 ? (
          <motion.div
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            className="text-center py-12"
          >
            <Trophy className="w-16 h-16 text-text-secondary mx-auto mb-4" />
            <h3 className="text-xl font-semibold text-text-primary mb-2">No Scores Yet</h3>
            <p className="text-text-secondary mb-6">Be the first to set a high score!</p>
            <Button onClick={() => navigate('/')}>Start Playing</Button>
          </motion.div>
        ) : (
          <div className="space-y-3">
            {topEntries.map((entry, index) => {
              const position = index + 1;
              const song = songs.find(s => s.id === entry.songId);
              const isCurrentUser = user?.id === entry.userId;
              
              return (
                <motion.div
                  key={entry.id}
                  initial={{ opacity: 0, x: -20 }}
                  animate={{ opacity: 1, x: 0 }}
                  transition={{ delay: index * 0.05 }}
                  className={`
                    p-4 rounded-lg border transition-all duration-200
                    ${getRankStyle(position)}
                    ${isCurrentUser ? 'ring-2 ring-primary/50' : ''}
                  `}
                >
                  <div className="flex items-center space-x-4">
                    {/* Rank */}
                    <div className="flex items-center justify-center w-12 h-12 bg-surface/50 rounded-full">
                      {position <= 3 ? (
                        getRankIcon(position)
                      ) : (
                        <span className="font-bold text-text-primary">{position}</span>
                      )}
                    </div>

                    {/* Player Info */}
                    <div className="flex-1">
                      <div className="flex items-center space-x-2">
                        <h3 className="font-semibold text-text-primary">
                          {entry.playerName}
                          {isCurrentUser && (
                            <span className="ml-2 text-xs bg-primary/20 text-primary px-2 py-1 rounded">
                              You
                            </span>
                          )}
                        </h3>
                      </div>
                      
                      {song && selectedSong === 'all' && (
                        <p className="text-sm text-text-secondary">{song.title}</p>
                      )}
                      
                      <div className="flex items-center space-x-4 mt-1 text-xs text-text-secondary">
                        <span>Accuracy: {entry.accuracy.toFixed(1)}%</span>
                        <span>{new Date(entry.timestamp).toLocaleDateString()}</span>
                      </div>
                    </div>

                    {/* Score */}
                    <div className="text-right">
                      <div className="font-bold text-xl text-accent">
                        {entry.score.toLocaleString()}
                      </div>
                      <div className="text-xs text-text-secondary">points</div>
                    </div>
                  </div>
                </motion.div>
              );
            })}
          </div>
        )}
      </div>

      {/* User's Best Score */}
      {user && topEntries.length > 0 && (
        <div className="p-4 border-t border-surface">
          <h3 className="text-lg font-semibold text-text-primary mb-3">Your Best</h3>
          {(() => {
            const userEntries = topEntries.filter(entry => entry.userId === user.id);
            const bestEntry = userEntries[0];
            
            if (!bestEntry) {
              return (
                <div className="text-center py-4">
                  <p className="text-text-secondary">No scores yet. Start playing to appear on the leaderboard!</p>
                </div>
              );
            }

            const userRank = topEntries.findIndex(entry => entry.id === bestEntry.id) + 1;
            
            return (
              <div className="bg-primary/10 border border-primary/30 rounded-lg p-4">
                <div className="flex items-center justify-between">
                  <div>
                    <div className="flex items-center space-x-2">
                      <span className="font-semibold text-text-primary">Rank #{userRank}</span>
                      {userRank <= 10 && <Trophy className="w-4 h-4 text-accent" />}
                    </div>
                    <div className="text-sm text-text-secondary">
                      {bestEntry.accuracy.toFixed(1)}% accuracy
                    </div>
                  </div>
                  <div className="text-right">
                    <div className="font-bold text-xl text-accent">
                      {bestEntry.score.toLocaleString()}
                    </div>
                    <div className="text-xs text-text-secondary">points</div>
                  </div>
                </div>
              </div>
            );
          })()}
        </div>
      )}
    </div>
  );
}