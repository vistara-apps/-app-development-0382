import { create } from 'zustand';
import { persist } from 'zustand/middleware';

export interface Song {
  id: string;
  title: string;
  artist: string;
  difficultyLevel: number;
  filePath: string;
  bpm: number;
  duration: number;
  isPurchased: boolean;
  packId?: string;
}

export interface User {
  id: string;
  displayName: string;
  highScore: number;
  purchasedSongPacks: string[];
}

export interface LeaderboardEntry {
  id: string;
  userId: string;
  songId: string;
  score: number;
  accuracy: number;
  timestamp: number;
  playerName: string;
}

export interface GameState {
  score: number;
  combo: number;
  accuracy: number;
  isPlaying: boolean;
  currentSong: Song | null;
}

interface GameStore {
  // State
  user: User | null;
  songs: Song[];
  leaderboard: LeaderboardEntry[];
  gameState: GameState;
  isLoading: boolean;
  
  // Actions
  setUser: (user: User | null) => void;
  setSongs: (songs: Song[]) => void;
  setCurrentSong: (song: Song | null) => void;
  updateGameState: (updates: Partial<GameState>) => void;
  addLeaderboardEntry: (entry: LeaderboardEntry) => void;
  purchaseSongPack: (packId: string) => void;
  setLoading: (loading: boolean) => void;
  resetGameState: () => void;
}

const initialGameState: GameState = {
  score: 0,
  combo: 0,
  accuracy: 100,
  isPlaying: false,
  currentSong: null,
};

const defaultSongs: Song[] = [
  {
    id: '1',
    title: 'Electric Dreams',
    artist: 'Synthwave Studios',
    difficultyLevel: 1,
    filePath: '/audio/electric-dreams.mp3',
    bpm: 128,
    duration: 180,
    isPurchased: true,
  },
  {
    id: '2',
    title: 'Neon Nights',
    artist: 'Cyber Collective',
    difficultyLevel: 2,
    filePath: '/audio/neon-nights.mp3',
    bpm: 140,
    duration: 200,
    isPurchased: true,
  },
  {
    id: '3',
    title: 'Digital Pulse',
    artist: 'Techno Titans',
    difficultyLevel: 3,
    filePath: '/audio/digital-pulse.mp3',
    bpm: 160,
    duration: 220,
    isPurchased: false,
    packId: 'electronic-pack',
  },
];

export const useGameStore = create<GameStore>()(
  persist(
    (set, get) => ({
      // Initial state
      user: null,
      songs: defaultSongs,
      leaderboard: [],
      gameState: initialGameState,
      isLoading: true,

      // Actions
      setUser: (user) => set({ user }),
      
      setSongs: (songs) => set({ songs }),
      
      setCurrentSong: (song) => set((state) => ({
        gameState: { ...state.gameState, currentSong: song }
      })),
      
      updateGameState: (updates) => set((state) => ({
        gameState: { ...state.gameState, ...updates }
      })),
      
      addLeaderboardEntry: (entry) => set((state) => ({
        leaderboard: [entry, ...state.leaderboard]
          .sort((a, b) => b.score - a.score)
          .slice(0, 100) // Keep top 100
      })),
      
      purchaseSongPack: (packId) => set((state) => {
        const updatedUser = state.user ? {
          ...state.user,
          purchasedSongPacks: [...state.user.purchasedSongPacks, packId]
        } : null;
        
        const updatedSongs = state.songs.map(song => 
          song.packId === packId ? { ...song, isPurchased: true } : song
        );
        
        return {
          user: updatedUser,
          songs: updatedSongs
        };
      }),
      
      setLoading: (loading) => set({ isLoading: loading }),
      
      resetGameState: () => set({ gameState: initialGameState }),
    }),
    {
      name: 'rhythmverse-storage',
      partialize: (state) => ({
        user: state.user,
        songs: state.songs,
        leaderboard: state.leaderboard,
      }),
    }
  )
);

// Initialize app
setTimeout(() => {
  useGameStore.getState().setLoading(false);
}, 1500);