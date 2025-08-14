import React from 'react';
import { motion } from 'framer-motion';

interface ProgressBarProps {
  progress: number; // 0-100
  variant?: 'songProgress';
  className?: string;
}

export default function ProgressBar({ progress, variant = 'songProgress', className = '' }: ProgressBarProps) {
  return (
    <div className={`w-full bg-surface rounded-lg overflow-hidden ${className}`}>
      <motion.div
        className="h-2 bg-gradient-to-r from-primary to-accent rounded-lg"
        initial={{ width: 0 }}
        animate={{ width: `${Math.min(100, Math.max(0, progress))}%` }}
        transition={{ duration: 0.3 }}
      />
    </div>
  );
}