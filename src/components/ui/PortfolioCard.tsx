import React, { useState, useRef } from 'react';
import { motion } from 'framer-motion';
import { useNavigate } from 'react-router-dom';
import { ArrowRight } from 'lucide-react';

interface PortfolioCardProps {
  image: string;
  title: string;
  category: string;
  onClick: () => void;
  index: number;
}

export const PortfolioCard: React.FC<PortfolioCardProps> = ({
  image,
  title,
  category,
  onClick,
  index
}) => {
  const [revealed, setRevealed] = useState(false);
  const isTouchDevice = useRef(false);

  const handleTouchStart = () => {
    isTouchDevice.current = true;
  };

  const handleCardClick = (e: React.MouseEvent) => {
    if (!isTouchDevice.current) return;
    e.preventDefault();
    setRevealed(prev => !prev);
  };

  const handleViewClick = (e: React.MouseEvent) => {
    e.preventDefault();
    e.stopPropagation();
    onClick();
  };

  return (
    <motion.div
      initial={{ opacity: 0, y: 30 }}
      whileInView={{ opacity: 1, y: 0 }}
      viewport={{ once: true, margin: '-50px' }}
      transition={{ duration: 0.6, delay: (index % 6) * 0.1 }}
      className="group w-3/4 sm:w-full break-inside-avoid mb-6 mx-auto"
      onTouchStart={handleTouchStart}
    >
      <div
        onClick={handleCardClick}
        className="block relative w-full rounded-xl bg-slate-900 shadow-lg hover:shadow-2xl hover:shadow-orange-500/10 transition-all duration-500 aspect-[4/5] cursor-pointer overflow-hidden"
      >
        {/* Background Image with smooth zoom & soft blur */}
        <img
          src={image}
          alt={title}
          className={`absolute inset-0 w-full h-full object-cover transition-all duration-700 ease-out ${
            revealed ? 'scale-110 blur-[3px]' : 'group-hover:scale-110 group-hover:blur-[3px]'
          }`}
          style={{ zIndex: 0 }}
          loading="lazy"
        />

        {/* Glassmorphic dark gradient overlay */}
        <div
          className={`absolute inset-0 transition-all duration-500 backdrop-blur-md bg-gradient-to-t from-slate-950/90 via-slate-950/60 to-slate-950/30 ${
            revealed ? 'opacity-100' : 'opacity-0 group-hover:opacity-100'
          }`}
          style={{ zIndex: 10 }}
        />

        {/* Content */}
        <div
          className={`absolute inset-0 flex flex-col justify-end transition-all duration-500 ${
            revealed
              ? 'opacity-100 translate-y-0'
              : 'opacity-0 translate-y-4 group-hover:opacity-100 group-hover:translate-y-0'
          }`}
          style={{ zIndex: 20, padding: '18px' }}
        >
          <span className="text-orange-400 text-[10px] font-outfit font-bold uppercase tracking-widest mb-1.5">
            {category}
          </span>
          <h3 className="text-base sm:text-lg font-outfit font-extrabold text-white leading-tight mb-3 drop-shadow-md">
            {title}
          </h3>

          {/* View button */}
          <div
            onClick={handleViewClick}
            className="inline-flex items-center gap-2 text-white font-outfit font-bold uppercase tracking-wider bg-gradient-to-r from-orange-500 to-pink-500 hover:from-orange-600 hover:to-pink-600 rounded-full shadow-lg shadow-orange-500/20 transition-all duration-300 w-max cursor-pointer"
            style={{ fontSize: '11px', padding: '8px 16px' }}
          >
            <span>View Photo</span>
            <ArrowRight className="w-3.5 h-3.5" />
          </div>
        </div>

        {/* Mobile hint */}
        {!revealed && (
          <div
            className="absolute bottom-3 left-1/2 -translate-x-1/2 sm:hidden flex items-center gap-1 bg-black/60 backdrop-blur-md rounded-full px-3 py-1 border border-white/10"
            style={{ zIndex: 15 }}
          >
            <span className="text-white/80 text-[9px] font-outfit font-semibold uppercase tracking-widest">
              Tap to view
            </span>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default PortfolioCard;
