import { motion } from 'framer-motion';
import { Search, Calendar, User, ArrowRight } from 'lucide-react';
import { Link } from 'react-router-dom';

const Blog = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const featuredPost = {
    title: 'How Digital Education is Transforming Remote Villages in 2026',
    excerpt: 'Access to the internet and digital learning tools is no longer a luxury, but a necessity. Discover how our new tech initiative is bridging the digital divide for thousands of students.',
    category: 'Education',
    author: 'Sarah Jenkins',
    date: 'Oct 15, 2026',
    img: 'https://images.unsplash.com/photo-1509062522246-3755977927d7?auto=format&fit=crop&w=1200&q=80'
  };

  const posts = [
    { id: 1, title: 'Empowering Women Entrepreneurs: A Success Story', category: 'Empowerment', author: 'Aisha Rahman', date: 'Oct 10, 2026', img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=600&q=80' },
    { id: 2, title: 'Our Response to the Recent Floods in Southeast Asia', category: 'Disaster Relief', author: 'Marcus Johnson', date: 'Oct 05, 2026', img: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=600&q=80' },
    { id: 3, title: '5 Sustainable Practices for Community Farming', category: 'Environment', author: 'David Chen', date: 'Sep 28, 2026', img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=600&q=80' },
    { id: 4, title: 'Why Healthcare Access is the First Step to Poverty Alleviation', category: 'Healthcare', author: 'Dr. Emily Smith', date: 'Sep 20, 2026', img: 'https://images.unsplash.com/photo-1504439468489-c8920d786a2b?auto=format&fit=crop&w=600&q=80' }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="flex flex-col md:flex-row justify-between items-center gap-8">
          <div className="max-w-2xl">
            <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-4">Latest <span className="gradient-text">Stories</span></h1>
            <p className="text-xl text-slate-600 dark:text-slate-300">
              News, updates, and deep dives into the impact we're creating together.
            </p>
          </div>
          <div className="w-full md:w-96 relative">
            <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
              <Search className="h-5 w-5 text-slate-400" />
            </div>
            <input 
              type="text" 
              placeholder="Search articles..." 
              className="w-full pl-11 pr-4 py-3 rounded-full border border-slate-300 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all shadow-sm"
            />
          </div>
        </motion.div>
      </section>

      {/* Featured Post */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="glass-card overflow-hidden group cursor-pointer">
          <div className="grid md:grid-cols-2">
            <div className="h-64 md:h-[400px] overflow-hidden">
              <img src={featuredPost.img} alt="Featured" className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700" />
            </div>
            <div className="p-8 md:p-12 flex flex-col justify-center">
              <div className="flex items-center gap-2 mb-4">
                <span className="bg-primary/10 text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide">{featuredPost.category}</span>
                <span className="text-rose-500 font-bold text-xs uppercase tracking-wide flex items-center gap-1">Featured</span>
              </div>
              <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-primary transition-colors">{featuredPost.title}</h2>
              <p className="text-slate-600 dark:text-slate-300 mb-6 line-clamp-3 text-lg">{featuredPost.excerpt}</p>
              <div className="flex items-center gap-6 mt-auto">
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <User className="w-4 h-4" /> {featuredPost.author}
                </div>
                <div className="flex items-center gap-2 text-sm text-slate-500">
                  <Calendar className="w-4 h-4" /> {featuredPost.date}
                </div>
              </div>
            </div>
          </div>
        </motion.div>
      </section>

      {/* Grid Posts */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
          {posts.map((post) => (
            <motion.div key={post.id} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass-card overflow-hidden group flex flex-col cursor-pointer hover:-translate-y-2 transition-transform duration-300">
              <div className="h-48 overflow-hidden relative">
                <img src={post.img} alt={post.title} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-700" />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm text-primary px-3 py-1 rounded-full text-xs font-bold uppercase tracking-wide shadow-sm">
                  {post.category}
                </div>
              </div>
              <div className="p-6 flex flex-col flex-grow">
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-4 group-hover:text-primary transition-colors line-clamp-2">{post.title}</h3>
                <div className="flex items-center justify-between mt-auto pt-4 border-t border-slate-100 dark:border-slate-700">
                  <div className="flex flex-col gap-1 text-xs text-slate-500">
                    <span className="flex items-center gap-1"><User className="w-3 h-3" /> {post.author}</span>
                    <span className="flex items-center gap-1"><Calendar className="w-3 h-3" /> {post.date}</span>
                  </div>
                  <div className="w-8 h-8 rounded-full bg-slate-100 dark:bg-slate-700 flex items-center justify-center text-slate-500 group-hover:bg-primary group-hover:text-white transition-colors">
                    <ArrowRight className="w-4 h-4" />
                  </div>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Blog;
