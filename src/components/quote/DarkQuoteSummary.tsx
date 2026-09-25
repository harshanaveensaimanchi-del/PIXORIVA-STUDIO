import React, { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { ChevronUp, ChevronDown, Receipt } from 'lucide-react';
import { useQuote } from '../../hooks/useQuote';
import { QuoteService } from '../../data/quoteServices';

const DarkQuoteSummary: React.FC = () => {
  const { selectedEvent, selectedServices } = useQuote();
  const [isExpandedMobile, setIsExpandedMobile] = useState(false);

  const Content = () => (
    <div className="flex flex-col gap-5 h-full">
      <div className="flex items-center gap-3">
        <div className="w-8 h-8 rounded-full bg-orange-500/10 border border-orange-500/20 flex items-center justify-center flex-shrink-0">
          <Receipt className="w-4 h-4 text-orange-400" />
        </div>
        <div>
          <p className="text-[10px] font-outfit font-black uppercase tracking-[0.2em] text-white/30">Your Quote</p>
          <p className="text-sm font-outfit font-bold text-orange-400 leading-tight">
            {selectedEvent ? selectedEvent.name : 'No event selected'}
          </p>
        </div>
      </div>

      <div className="h-px bg-white/5" />

      <div className="flex-1 overflow-y-auto min-h-[100px] space-y-1 pr-1 custom-scrollbar">
        <AnimatePresence>
          {selectedServices.length > 0 ? (
            selectedServices.map((service: QuoteService) => (
              <motion.div
                key={service.id}
                initial={{ opacity: 0, x: -8 }}
                animate={{ opacity: 1, x: 0 }}
                exit={{ opacity: 0, x: -8 }}
                transition={{ duration: 0.2 }}
                className="py-2"
              >
                <span className="text-sm font-inter text-white/70 leading-snug">{service.name}</span>
              </motion.div>
            ))
          ) : (
            <p className="text-xs font-inter text-white/20 italic pt-2">
              Select services to see your estimate
            </p>
          )}
        </AnimatePresence>
      </div>
    </div>
  );

  return (
    <>
      <div className="hidden lg:flex flex-col sticky top-28 w-72 xl:w-80 rounded-2xl border border-white/[0.07] bg-white/[0.03] p-6 h-fit">
        <Content />
      </div>

      <div className="lg:hidden fixed bottom-0 left-0 right-0 z-40 border-t border-white/10 bg-black/90 backdrop-blur-xl rounded-t-2xl shadow-[0_-8px_40px_rgba(0,0,0,0.6)]">
        <button
          onClick={() => setIsExpandedMobile(v => !v)}
          className="w-full px-5 py-4 flex justify-between items-center"
        >
          <div className="flex flex-col items-start">
            <span className="text-[10px] font-outfit font-black uppercase tracking-[0.2em] text-white/30 mb-0.5">
              Selected Services
            </span>
            <span className="text-lg font-outfit font-black text-orange-400">{selectedServices.length}</span>
          </div>
          <div className="flex items-center gap-2 text-xs font-outfit font-bold text-white/50 bg-white/5 px-4 py-2 rounded-full border border-white/10">
            {isExpandedMobile ? 'Hide' : 'Details'}
            {isExpandedMobile
              ? <ChevronDown className="w-3.5 h-3.5" />
              : <ChevronUp className="w-3.5 h-3.5" />
            }
          </div>
        </button>

        <AnimatePresence>
          {isExpandedMobile && (
            <motion.div
              initial={{ height: 0, opacity: 0 }}
              animate={{ height: 'auto', opacity: 1 }}
              exit={{ height: 0, opacity: 0 }}
              transition={{ duration: 0.25 }}
              className="overflow-hidden border-t border-white/5"
            >
              <div className="px-5 pb-6 pt-4 max-h-[45vh] overflow-y-auto">
                <Content />
              </div>
            </motion.div>
          )}
        </AnimatePresence>
      </div>
    </>
  );
};

export default DarkQuoteSummary;
