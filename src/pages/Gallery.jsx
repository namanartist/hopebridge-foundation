import { useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';

const Gallery = () => {
  const [filter, setFilter] = useState('All');

  const categories = ['All', 'Events', 'Volunteers', 'Education', 'Healthcare', 'Community'];

  const images = [
    { id: 1, category: 'Education', src: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=600&q=80', alt: 'Children studying' },
    { id: 2, category: 'Healthcare', src: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=600&q=80', alt: 'Medical camp' },
    { id: 3, category: 'Volunteers', src: 'https://images.unsplash.com/photo-1593113589914-075568e00e64?auto=format&fit=crop&w=600&q=80', alt: 'Volunteers smiling' },
    { id: 4, category: 'Events', src: 'https://images.unsplash.com/photo-1511632765486-a01980e01a18?auto=format&fit=crop&w=600&q=80', alt: 'Community gathering' },
    { id: 5, category: 'Education', src: 'https://images.unsplash.com/photo-1577896851231-70ef18881754?auto=format&fit=crop&w=600&q=80', alt: 'Teacher and student' },
    { id: 6, category: 'Community', src: 'https://images.unsplash.com/photo-1582213782179-e0d53f98f2ca?auto=format&fit=crop&w=600&q=80', alt: 'Team building' },
    { id: 7, category: 'Healthcare', src: 'https://images.unsplash.com/photo-1504439468489-c8920d786a2b?auto=format&fit=crop&w=600&q=80', alt: 'Doctor checking patient' },
    { id: 8, category: 'Volunteers', src: 'https://images.unsplash.com/photo-1559027615-cd4628902d4a?auto=format&fit=crop&w=600&q=80', alt: 'Volunteers distributing food' },
    { id: 9, category: 'Events', src: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=600&q=80', alt: 'Disaster relief event' },
  ];

  const filteredImages = filter === 'All' ? images : images.filter(img => img.category === filter);

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <div className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">Impact <span className="gradient-text">Gallery</span></h1>
          <p className="text-xl text-slate-600 dark:text-slate-300 mb-8">
            Visual stories of change from our programs around the world. See the impact of your support.
          </p>
          
          <div className="flex flex-wrap justify-center gap-3">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setFilter(cat)}
                className={`px-6 py-2 rounded-full font-medium transition-colors ${
                  filter === cat 
                    ? 'bg-primary text-white' 
                    : 'bg-white dark:bg-slate-800 text-slate-600 dark:text-slate-300 hover:bg-slate-100 dark:hover:bg-slate-700 shadow-sm border border-slate-200 dark:border-slate-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>
        </div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div layout className="columns-1 sm:columns-2 lg:columns-3 gap-6 space-y-6">
          <AnimatePresence>
            {filteredImages.map((img) => (
              <motion.div
                key={img.id}
                layout
                initial={{ opacity: 0, scale: 0.9 }}
                animate={{ opacity: 1, scale: 1 }}
                exit={{ opacity: 0, scale: 0.9 }}
                transition={{ duration: 0.3 }}
                className="break-inside-avoid"
              >
                <div className="relative group overflow-hidden rounded-2xl shadow-sm">
                  <img src={img.src} alt={img.alt} className="w-full h-auto object-cover transform transition-transform duration-700 group-hover:scale-110" />
                  <div className="absolute inset-0 bg-gradient-to-t from-black/70 via-black/20 to-transparent opacity-0 group-hover:opacity-100 transition-opacity duration-300 flex flex-col justify-end p-6">
                    <span className="text-primary font-bold text-sm uppercase tracking-wider mb-1">{img.category}</span>
                    <p className="text-white font-medium">{img.alt}</p>
                  </div>
                </div>
              </motion.div>
            ))}
          </AnimatePresence>
        </motion.div>
      </section>
    </div>
  );
};

export default Gallery;
