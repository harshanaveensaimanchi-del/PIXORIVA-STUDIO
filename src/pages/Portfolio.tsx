import { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import SectionTitle from '../components/ui/SectionTitle';
import PortfolioCard from '../components/ui/PortfolioCard';
import Lightbox from '../components/ui/Lightbox';
import { portfolioData as staticPortfolioData } from '../data/portfolioData';
import { doc, onSnapshot } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Loader2 } from 'lucide-react';

const categories = [
  'ALL',
  'WEDDING',
  'PRE-WEDDING',
  'PORTRAIT',
  'EVENT',
  'COMMERCIAL',
  'DESIGN',
  'VIDEO'
];

export const Portfolio = () => {
  const [activeTab, setActiveTab] = useState('ALL');
  const [lightboxOpen, setLightboxOpen] = useState(false);
  const [lightboxIndex, setLightboxIndex] = useState(0);
  const [items, setItems] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    // Real-time instant stream listener with local browser caching
    const unsubscribe = onSnapshot(
      doc(db, 'settings', 'portfolio'),
      (snap) => {
        const data = snap.data();
        const firebaseItems = Array.isArray(data?.items)
          ? data.items.map((item: any) => ({
            ...item,
            image: item.mediaUrl || item.image
          }))
          : [];

        if (firebaseItems.length > 0) {
          setItems(firebaseItems);
        } else {
          setItems(staticPortfolioData);
        }
        setLoading(false);
      },
      (err) => {
        console.warn('Using static portfolio data:', err);
        setItems(staticPortfolioData);
        setLoading(false);
      }
    );

    return () => unsubscribe();
  }, []);

  // Filter items based on active tab
  const filteredItems = activeTab === 'ALL' 
    ? items 
    : items.filter(item => (item.category || '').toUpperCase() === activeTab);

  // Map to lightbox format
  const lightboxImages = filteredItems.map(item => ({
    src: item.image || item.mediaUrl,
    title: item.title,
    category: item.category
  }));

  const openLightbox = (index: number) => {
    setLightboxIndex(index);
    setLightboxOpen(true);
  };

  return (
    <div className="bg-gradient-to-b from-white to-slate-50" style={{ paddingTop: '120px', paddingBottom: '8rem', minHeight: 'calc(100vh - 64px)' }}>
      <div className="w-full mx-auto px-8 sm:px-12 lg:px-20">
        <div className="w-full flex flex-col items-center text-center">
          <SectionTitle 
            eyebrow="OUR WORK"
            title="Portfolio"
            subtitle="A curated collection of our finest work across photography, videography, and design."
            gradient={true}
            align="center"
          />
        </div>

        {loading ? (
          <div className="py-20 flex flex-col items-center justify-center gap-4 text-slate-400">
            <Loader2 className="w-8 h-8 animate-spin text-orange-500" />
            <p className="font-outfit text-sm font-medium">Loading portfolio showcase...</p>
          </div>
        ) : (
          <>
            {/* Filter Tabs */}
            <div className="flex overflow-x-auto scrollbar-hide justify-start gap-3 snap-x px-4 sm:justify-center sm:px-0" style={{ marginTop: '3rem', marginBottom: '2rem', paddingTop: '1rem', paddingBottom: '1rem' }}>
              {categories.map((category) => (
                <button
                  key={category}
                  onClick={() => setActiveTab(category)}
                  className="whitespace-nowrap snap-center font-outfit font-bold uppercase tracking-widest transition-all duration-300"
                  style={{
                    fontSize: '11px',
                    padding: '10px 20px',
                    borderRadius: '4px',
                    background: activeTab === category ? 'transparent' : 'rgba(255,255,255,0.03)',
                    border: activeTab === category ? '1px solid #f97316' : '1px solid rgba(255,255,255,0.1)',
                    color: activeTab === category ? '#f97316' : '#94a3b8',
                    cursor: 'pointer',
                  }}
                >
                  {category}
                </button>
              ))}
            </div>

            {/* Portfolio Grid */}
            {filteredItems.length > 0 ? (
              <motion.div layout className="w-full flex justify-center">
                <div className="w-full max-w-5xl">
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6 sm:gap-8 place-items-center">
                <AnimatePresence mode="popLayout">
                  {filteredItems.map((item, index) => (
                    <motion.div
                      key={item.id}
                      layout
                      initial={{ opacity: 0, scale: 0.9 }}
                      animate={{ opacity: 1, scale: 1 }}
                      exit={{ opacity: 0, scale: 0.9 }}
                      transition={{ duration: 0.4 }}
                      className="w-full flex justify-center"
                    >
                      <PortfolioCard
                        index={index}
                        image={item.image || item.mediaUrl}
                        title={item.title}
                        category={item.category}
                        onClick={() => openLightbox(index)}
                      />
                    </motion.div>
                  ))}
                </AnimatePresence>
                </div>
                </div>
              </motion.div>
            ) : (
              <motion.div 
                initial={{ opacity: 0 }}
                animate={{ opacity: 1 }}
                className="text-center py-20"
              >
                <p className="text-slate-500 text-lg">No items in this category yet.</p>
              </motion.div>
            )}
          </>
        )}
      </div>

      <Lightbox 
        images={lightboxImages}
        currentIndex={lightboxIndex}
        isOpen={lightboxOpen}
        onClose={() => setLightboxOpen(false)}
        onNext={() => setLightboxIndex((lightboxIndex + 1) % lightboxImages.length)}
        onPrev={() => setLightboxIndex((lightboxIndex - 1 + lightboxImages.length) % lightboxImages.length)}
      />
    </div>
  );
};

export default Portfolio;
