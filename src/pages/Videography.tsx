import { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import SectionTitle from '../components/ui/SectionTitle';
import { videographyServices as staticVideographyServices } from '../data/videographyServices';
import MinimalServiceCard from '../components/ui/MinimalServiceCard';
import { collection, getDocs, query, where } from 'firebase/firestore';
import { db } from '../config/firebase';
import { Loader2 } from 'lucide-react';

const Videography = () => {
  const [services, setServices] = useState<any[]>([]);
  const [loading, setLoading] = useState(true);

  useEffect(() => {
    async function loadVideographyServices() {
      try {
        const q = query(collection(db, 'services'), where('category', '==', 'videography'));
        const snap = await getDocs(q);
        const dynamicServices = snap.docs.map(doc => ({
          id: doc.id,
          name: doc.data().name,
          description: doc.data().description,
          image: doc.data().image,
          icon: staticVideographyServices[0]?.icon
        }));

        if (dynamicServices.length > 0) {
          setServices(dynamicServices);
        } else {
          setServices(staticVideographyServices);
        }
      } catch (err) {
        console.warn('Using fallback videography services:', err);
        setServices(staticVideographyServices);
      } finally {
        setLoading(false);
      }
    }
    loadVideographyServices();
  }, []);

  return (
    <main style={{ paddingTop: "120px" }} className="pb-16 min-h-screen bg-gray-50">
      <div className="container-custom">
        <section className="mb-16 flex flex-col items-center text-center">
          <SectionTitle
            eyebrow="VIDEOGRAPHY"
            title="Stories That Move"
            subtitle="Cinematic video production that brings your moments to life."
            align="center"
          />
        </section>

        <section className="mb-20">
          {loading ? (
            <div className="py-20 flex flex-col items-center justify-center gap-4 text-slate-400">
              <Loader2 className="w-8 h-8 animate-spin text-pink-500" />
              <p className="font-outfit text-sm font-medium">Loading videography showcases...</p>
            </div>
          ) : (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-8">
              {services.map((service, index) => (
                <MinimalServiceCard
                  key={service.id || index}
                  title={service.name || service.title}
                  description={service.description}
                  icon={service.icon}
                  image={service.image}
                  href="/contact"
                  index={index}
                />
              ))}
            </div>
          )}
        </section>

        {/* CTA Section */}
        <section className="relative border-t border-white/5 bg-[#0f0f0f] py-20 sm:py-24 min-h-[50vh] sm:min-h-[60vh] flex items-center justify-center w-full text-white overflow-hidden rounded-3xl">
          <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-[600px] sm:w-[900px] h-[400px] sm:h-[600px] bg-purple-600/10 rounded-full blur-[140px] pointer-events-none" />
          <div className="absolute top-1/2 left-1/4 -translate-x-1/2 -translate-y-1/2 w-[400px] h-[400px] bg-cyan-600/5 rounded-full blur-[100px] pointer-events-none" />

          <motion.div
            initial={{ opacity: 0, y: 30 }}
            whileInView={{ opacity: 1, y: 0 }}
            viewport={{ once: true }}
            transition={{ duration: 0.7 }}
            className="relative z-10 w-full max-w-5xl mx-auto px-6 sm:px-12 flex flex-col md:flex-row items-start justify-between gap-10 md:gap-16 text-left"
          >
            <div className="flex-1 max-w-lg">
              <p className="text-[10px] font-outfit font-bold uppercase tracking-[0.3em] text-slate-500 mb-4 sm:mb-5">
                VIDEOGRAPHY
              </p>
              <h2 className="text-2xl sm:text-3xl lg:text-4xl font-outfit font-semibold text-white leading-tight">
                Let's Tell Your Story
              </h2>
            </div>

            <div className="flex-1 max-w-xl flex flex-col items-start justify-center gap-6 sm:gap-8">
              <p className="text-slate-400 text-sm font-inter leading-relaxed">
                Reach out to discuss your video production project with our studio team.
              </p>

              <div className="flex flex-col sm:flex-row gap-4 w-full">
                <Link 
                  to="/build-your-quote"
                  style={{ 
                    display: 'inline-flex', 
                    alignItems: 'center', 
                    justifyContent: 'center', 
                    gap: '8px', 
                    fontFamily: 'Outfit, sans-serif', 
                    fontWeight: 700, 
                    fontSize: '12px', 
                    textTransform: 'uppercase', 
                    letterSpacing: '0.1em', 
                    color: 'white', 
                    padding: '14px 28px', 
                    background: 'linear-gradient(to right, #ec4899, #8b5cf6)', 
                    textDecoration: 'none',
                    borderRadius: '4px',
                    boxShadow: '0 4px 15px rgba(236, 72, 153, 0.3)'
                  }}
                  className="w-full sm:w-auto text-center hover:opacity-90 transition-all duration-300"
                >
                  BUILD YOUR QUOTE
                </Link>
              </div>
            </div>
          </motion.div>
        </section>
      </div>
    </main>
  );
};

export default Videography;
