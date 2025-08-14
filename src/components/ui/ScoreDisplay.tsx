import React from 'react';
import { motion } from 'framer-motion';

interface ScoreDisplayProps {
  score: number;
  combo: number;
  accuracy: number;
  variant?: 'large' | 'small';
}

export default function ScoreDisplay({ score, combo, accuracy, variant = 'small' }: ScoreDisplayProps) {
  const isLarge = variant === 'large';
  
  return (
    <motion.div 
      initial={{ opacity: 0, y: -20 }}
      animate={{ opacity: 1, y: 0 }}
      className={`flex ${isLarge ? 'flex-col space-y-4' : 'items-center space-x-6'} text-text-primary`}
    >
      <div className={`text-center ${isLarge ? '' : 'flex-1'}`}>
        <div className={`font-bold ${isLarge ? 'text-4xl' : 'text-xl'} text-accent`}>
          {score.toLocaleString()}
        </div>
        <div className={`${isLarge ? 'text-lg' : 'text-sm'} text-text-secondary`}>Score</div>
      </div>
      
      <div className={`text-center ${isLarge ? '' : 'flex-1'}`}>
        <div className={`font-bold ${isLarge ? 'text-3xl' : 'text-lg'} text-primary`}>
          {combo}x
        </div>
        <div className={`${isLarge ? 'text-base' : 'text-sm'} text-text-secondary`}>Combo</div>
      </div>
      
      <div className={`text-center ${isLarge ? '' : 'flex-1'}`}>
        <div className={`font-bold ${isLarge ? 'text-3xl' : 'text-lg'} text-success`}>
          {accuracy.toFixed(1)}%
        </div>
        <div className={`${isLarge ? 'text-base' : 'text-sm'} text-text-secondary`}>Accuracy</div>
      </div>
    </motion.div>
  );
}