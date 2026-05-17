import React from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { CardData } from '../types';

interface CardProps {
  card: CardData;
  onClick: () => void;
  index: number;
}

export const Card: React.FC<CardProps> = ({ card, onClick, index }) => {
  const gradients = [
    'from-[#FFB7B2] to-[#FF9AA2]',
    'from-[#B5EAD7] to-[#88D8B0]',
    'from-[#C7CEEA] to-[#A3B0F0]',
    'from-[#E2F0CB] to-[#C7E59C]',
    'from-[#FFDAC1] to-[#FFB347]'
  ];
  const gradient = gradients[index % gradients.length];

  return (
    <motion.div
      layout
      initial={{ scale: 0, opacity: 0 }}
      animate={{ scale: 1, opacity: 1 }}
      transition={{ delay: index * 0.02, type: 'spring', stiffness: 260, damping: 20 }}
      className="relative aspect-square w-full perspective-1000 cursor-pointer"
      onClick={onClick}
    >
      <motion.div
        className="w-full h-full relative preserve-3d"
        animate={{ rotateY: card.isFlipped || card.isMatched ? 180 : 0 }}
        transition={{ duration: 0.6, type: 'spring', stiffness: 100, damping: 15 }}
      >
        {/* Front of card (Face Down) */}
        <div className={`absolute inset-0 backface-hidden flex items-center justify-center rounded-3xl bg-gradient-to-br ${gradient} shadow-lg shadow-black/5`}>
          <div className="w-1/2 h-1/2 rounded-full bg-white/20 flex items-center justify-center backdrop-blur-sm">
            <span className="text-white text-3xl font-black font-heading">?</span>
          </div>
        </div>

        {/* Back of card (Face Up) */}
        <div 
          className={`absolute inset-0 backface-hidden rotate-y-180 flex items-center justify-center rounded-3xl bg-white shadow-sm border-2 border-natural-muted ${card.isMatched ? 'opacity-50 grayscale' : ''}`}
        >
          <span className="text-4xl md:text-5xl select-none">{card.icon}</span>
          
          {card.isMatched && (
            <motion.div
              initial={{ scale: 0 }}
              animate={{ scale: 1.2, opacity: 0 }}
              transition={{ duration: 0.5 }}
              className="absolute inset-0 bg-natural-sage/10 rounded-3xl"
            />
          )}
        </div>
      </motion.div>
    </motion.div>
  );
};
