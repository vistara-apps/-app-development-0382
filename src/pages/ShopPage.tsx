import React, { useState } from 'react';
import { motion } from 'framer-motion';
import { ArrowLeft, ShoppingBag, Music, Lock, Check, CreditCard } from 'lucide-react';
import { useNavigate } from 'react-router-dom';
import { ConnectButton } from '@rainbow-me/rainbowkit';
import Button from '../components/ui/Button';
import Modal from '../components/ui/Modal';
import { useGameStore } from '../store/gameStore';
import { usePaymentContext } from '../hooks/usePayment';

interface SongPack {
  id: string;
  title: string;
  description: string;
  price: string;
  songs: Array<{
    id: string;
    title: string;
    artist: string;
    difficultyLevel: number;
  }>;
  isPurchased: boolean;
}

export default function ShopPage() {
  const navigate = useNavigate();
  const { user, purchaseSongPack } = useGameStore();
  const { createSession } = usePaymentContext();
  const [selectedPack, setSelectedPack] = useState<SongPack | null>(null);
  const [showPurchaseModal, setShowPurchaseModal] = useState(false);
  const [isProcessing, setIsProcessing] = useState(false);
  const [purchaseComplete, setPurchaseComplete] = useState(false);

  const songPacks: SongPack[] = [
    {
      id: 'electronic-pack',
      title: 'Electronic Vibes',
      description: 'High-energy electronic tracks perfect for advanced players',
      price: '$2.99',
      songs: [
        { id: '3', title: 'Digital Pulse', artist: 'Techno Titans', difficultyLevel: 3 },
        { id: '4', title: 'Cyber Storm', artist: 'Electric Dreams', difficultyLevel: 4 },
        { id: '5', title: 'Neon Flow', artist: 'Synth Masters', difficultyLevel: 3 },
      ],
      isPurchased: user?.purchasedSongPacks.includes('electronic-pack') || false,
    },
    {
      id: 'classic-pack',
      title: 'Classic Beats',
      description: 'Timeless rhythms with a modern twist',
      price: '$1.99',
      songs: [
        { id: '6', title: 'Retro Wave', artist: 'Vintage Sounds', difficultyLevel: 2 },
        { id: '7', title: 'Funky Groove', artist: 'Classic Collective', difficultyLevel: 2 },
        { id: '8', title: 'Jazz Fusion', artist: 'Smooth Operators', difficultyLevel: 3 },
      ],
      isPurchased: user?.purchasedSongPacks.includes('classic-pack') || false,
    },
    {
      id: 'expert-pack',
      title: 'Expert Challenge',
      description: 'For rhythm masters only - insane difficulty!',
      price: '$4.99',
      songs: [
        { id: '9', title: 'Chaos Theory', artist: 'Complexity', difficultyLevel: 5 },
        { id: '10', title: 'Lightning Speed', artist: 'Velocity', difficultyLevel: 5 },
        { id: '11', title: 'Perfect Storm', artist: 'Mayhem', difficultyLevel: 4 },
      ],
      isPurchased: user?.purchasedSongPacks.includes('expert-pack') || false,
    },
  ];

  const handlePurchase = async (pack: SongPack) => {
    if (!user) {
      alert('Please connect your wallet to make purchases');
      return;
    }

    setSelectedPack(pack);
    setShowPurchaseModal(true);
  };

  const confirmPurchase = async () => {
    if (!selectedPack) return;

    setIsProcessing(true);
    try {
      await createSession(selectedPack.price);
      purchaseSongPack(selectedPack.id);
      setPurchaseComplete(true);
    } catch (error) {
      console.error('Purchase failed:', error);
      alert('Purchase failed. Please try again.');
    } finally {
      setIsProcessing(false);
    }
  };

  const closePurchaseModal = () => {
    setShowPurchaseModal(false);
    setSelectedPack(null);
    setPurchaseComplete(false);
    setIsProcessing(false);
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
            <h1 className="text-2xl font-bold text-text-primary">Song Shop</h1>
            <p className="text-sm text-text-secondary">Expand your music library</p>
          </div>
        </div>
        
        <ConnectButton />
      </header>

      {/* Featured Banner */}
      <div className="p-4">
        <motion.div
          initial={{ opacity: 0, y: 20 }}
          animate={{ opacity: 1, y: 0 }}
          className="bg-gradient-to-r from-primary/20 to-accent/20 rounded-lg p-6 border border-primary/30"
        >
          <div className="flex items-center space-x-4">
            <div className="w-16 h-16 bg-gradient-to-br from-primary to-accent rounded-full flex items-center justify-center">
              <Music className="w-8 h-8 text-white" />
            </div>
            <div className="flex-1">
              <h2 className="text-xl font-bold text-text-primary mb-2">New Song Packs Available!</h2>
              <p className="text-text-secondary">
                Unlock new challenges and expand your rhythm skills with our carefully curated song collections.
              </p>
            </div>
          </div>
        </motion.div>
      </div>

      {/* Song Packs */}
      <div className="p-4 space-y-6">
        {songPacks.map((pack, index) => (
          <motion.div
            key={pack.id}
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ delay: index * 0.1 }}
            className="bg-surface rounded-lg border border-surface/50 overflow-hidden"
          >
            {/* Pack Header */}
            <div className="p-6 border-b border-surface/30">
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className="text-xl font-bold text-text-primary mb-2">{pack.title}</h3>
                  <p className="text-text-secondary mb-4">{pack.description}</p>
                  <div className="flex items-center space-x-4 text-sm text-text-secondary">
                    <span>{pack.songs.length} songs</span>
                    <span>•</span>
                    <span>Difficulty: {Math.min(...pack.songs.map(s => s.difficultyLevel))}-{Math.max(...pack.songs.map(s => s.difficultyLevel))}/5</span>
                  </div>
                </div>
                
                <div className="text-right">
                  <div className="text-2xl font-bold text-accent mb-2">{pack.price}</div>
                  {pack.isPurchased ? (
                    <Button variant="secondary" size="sm" icon={Check} disabled>
                      Owned
                    </Button>
                  ) : (
                    <Button
                      size="sm"
                      icon={user ? ShoppingBag : Lock}
                      onClick={() => handlePurchase(pack)}
                      disabled={!user}
                    >
                      {user ? 'Buy Now' : 'Connect Wallet'}
                    </Button>
                  )}
                </div>
              </div>
            </div>

            {/* Song List */}
            <div className="p-6">
              <h4 className="font-semibold text-text-primary mb-4">Included Songs:</h4>
              <div className="space-y-3">
                {pack.songs.map((song) => (
                  <div key={song.id} className="flex items-center justify-between py-2">
                    <div className="flex-1">
                      <h5 className="font-medium text-text-primary">{song.title}</h5>
                      <p className="text-sm text-text-secondary">{song.artist}</p>
                    </div>
                    <div className="flex items-center space-x-2">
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
                      {pack.isPurchased ? (
                        <Check className="w-4 h-4 text-success" />
                      ) : (
                        <Lock className="w-4 h-4 text-text-secondary" />
                      )}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </motion.div>
        ))}
      </div>

      {/* Purchase Modal */}
      <Modal
        isOpen={showPurchaseModal}
        onClose={closePurchaseModal}
        title={purchaseComplete ? "Purchase Complete!" : "Confirm Purchase"}
        variant="purchaseConfirmation"
      >
        {purchaseComplete ? (
          <div className="text-center space-y-4">
            <div className="w-16 h-16 bg-success/20 rounded-full flex items-center justify-center mx-auto">
              <Check className="w-8 h-8 text-success" />
            </div>
            <h3 className="text-lg font-semibold text-text-primary">
              Successfully purchased {selectedPack?.title}!
            </h3>
            <p className="text-text-secondary">
              Your new songs are now available in your library.
            </p>
            <div className="flex flex-col space-y-3">
              <Button onClick={() => navigate('/')}>
                Go to Library
              </Button>
              <Button variant="outline" onClick={closePurchaseModal}>
                Continue Shopping
              </Button>
            </div>
          </div>
        ) : selectedPack ? (
          <div className="space-y-6">
            <div className="text-center">
              <h3 className="text-lg font-semibold text-text-primary mb-2">
                {selectedPack.title}
              </h3>
              <p className="text-text-secondary mb-4">{selectedPack.description}</p>
              <div className="text-3xl font-bold text-accent">{selectedPack.price}</div>
            </div>
            
            <div className="space-y-3">
              <h4 className="font-medium text-text-primary">What you'll get:</h4>
              <ul className="space-y-2">
                {selectedPack.songs.map((song) => (
                  <li key={song.id} className="flex items-center space-x-2 text-text-secondary">
                    <Music className="w-4 h-4" />
                    <span>{song.title} by {song.artist}</span>
                  </li>
                ))}
              </ul>
            </div>
            
            <div className="flex flex-col space-y-3">
              <Button
                size="lg"
                icon={CreditCard}
                onClick={confirmPurchase}
                disabled={isProcessing}
                className="w-full"
              >
                {isProcessing ? 'Processing...' : `Purchase for ${selectedPack.price}`}
              </Button>
              <Button
                variant="outline"
                onClick={closePurchaseModal}
                disabled={isProcessing}
                className="w-full"
              >
                Cancel
              </Button>
            </div>
          </div>
        ) : null}
      </Modal>
    </div>
  );
}