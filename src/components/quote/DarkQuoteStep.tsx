import React from 'react';
import { motion } from 'framer-motion';
import { Check } from 'lucide-react';

interface DarkQuoteStepProps {
  currentStep: number;
  totalSteps?: number;
}

const steps = ['Select Event', 'Pick Services', 'Your Details'];

const DarkQuoteStep: React.FC<DarkQuoteStepProps> = ({ currentStep, totalSteps = 3 }) => {
  return (
    <div className="w-full py-6">
      <div className="flex justify-between items-center relative">
        {/* Track line */}
        <div className="absolute left-0 right-0 top-5 h-px bg-white/10 z-0">
          <motion.div
            className="h-full bg-gradient-to-r from-orange-500 to-orange-400"
            initial={{ width: '0%' }}
            animate={{ width: `${((currentStep - 1) / (totalSteps - 1)) * 100}%` }}
            transition={{ duration: 0.4, ease: 'easeInOut' }}
          />
        </div>

        {steps.map((step, index) => {
          const stepNumber = index + 1;
          const isActive = stepNumber === currentStep;
          const isCompleted = stepNumber < currentStep;

          return (
            <div key={step} className="relative z-10 flex flex-col items-center gap-2.5">
              <motion.div
                initial={false}
                animate={{ scale: isActive ? 1.1 : 1 }}
                transition={{ duration: 0.2 }}
                className={`w-10 h-10 rounded-full flex items-center justify-center text-sm font-bold font-outfit border transition-all duration-300 ${
                  isActive
                    ? 'bg-orange-500 border-orange-500 text-white shadow-lg shadow-orange-500/30'
                    : isCompleted
                    ? 'bg-orange-500/20 border-orange-500/60 text-orange-400'
                    : 'bg-white/5 border-white/10 text-white/30'
                }`}
              >
                {isCompleted ? <Check className="w-4 h-4" /> : stepNumber}
              </motion.div>
              <span
                className={`text-[10px] md:text-xs font-outfit font-bold uppercase tracking-widest whitespace-nowrap transition-colors duration-300 ${
                  isActive ? 'text-white' : isCompleted ? 'text-orange-400/70' : 'text-white/25'
                }`}
              >
                {step}
              </span>
            </div>
          );
        })}
      </div>
    </div>
  );
};

export default DarkQuoteStep;
