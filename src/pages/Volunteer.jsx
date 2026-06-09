import { motion } from 'framer-motion';
import { Heart, Star, Users, CheckCircle } from 'lucide-react';

const Volunteer = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const benefits = [
    { icon: <Heart className="w-6 h-6 text-rose-500" />, title: 'Make Real Impact', desc: 'See the direct result of your efforts in the lives of those you help.' },
    { icon: <Star className="w-6 h-6 text-yellow-500" />, title: 'Gain Experience', desc: 'Develop new skills and build your resume through hands-on field work.' },
    { icon: <Users className="w-6 h-6 text-blue-500" />, title: 'Join a Community', desc: 'Connect with like-minded individuals passionate about social change.' }
  ];

  const stories = [
    { name: 'Priya Sharma', role: 'Education Volunteer', quote: 'Teaching these kids has been the most rewarding experience of my life. Their enthusiasm to learn gives me hope.', img: 'https://images.unsplash.com/photo-1494790108377-be9c29b29330?auto=format&fit=crop&w=150&q=80' },
    { name: 'James Wilson', role: 'Healthcare Assistant', quote: 'Being part of the medical camps allowed me to use my skills where they were needed the absolute most.', img: 'https://images.unsplash.com/photo-1500648767791-00dcc994a43e?auto=format&fit=crop&w=150&q=80' }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6">Become a <span className="gradient-text">Volunteer</span></h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            Join our global network of changemakers. Your time, skills, and passion can transform communities.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="grid lg:grid-cols-12 gap-12">
          
          {/* Left Column: Form */}
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="lg:col-span-7">
            <div className="glass-card p-8 md:p-10">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Registration Portal</h2>
              <form className="space-y-6" onSubmit={(e) => e.preventDefault()}>
                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Full Name</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="John Doe" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Email Address</label>
                    <input type="email" className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="john@example.com" />
                  </div>
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Phone Number</label>
                    <input type="tel" className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="+1 (555) 000-0000" />
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">City/Location</label>
                    <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="New York, NY" />
                  </div>
                </div>

                <div>
                  <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Your Skills / Expertise</label>
                  <input type="text" className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all" placeholder="E.g., Teaching, Nursing, Web Development" />
                </div>

                <div className="grid md:grid-cols-2 gap-6">
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Availability</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all">
                      <option>Weekends only</option>
                      <option>Weekdays (Part-time)</option>
                      <option>Full-time / Sabbatical</option>
                      <option>Flexible / Remote</option>
                    </select>
                  </div>
                  <div>
                    <label className="block text-sm font-medium text-slate-700 dark:text-slate-300 mb-2">Preferred Program</label>
                    <select className="w-full px-4 py-3 rounded-lg border border-slate-300 dark:border-slate-600 bg-white dark:bg-slate-800 text-slate-900 dark:text-white focus:ring-2 focus:ring-primary focus:border-transparent outline-none transition-all">
                      <option>Education Initiative</option>
                      <option>Healthcare Support</option>
                      <option>Women Empowerment</option>
                      <option>Environmental Sustainability</option>
                      <option>Disaster Relief</option>
                    </select>
                  </div>
                </div>

                <button type="submit" className="w-full bg-primary hover:bg-primary-dark text-white font-bold py-4 rounded-xl transition-all shadow-lg hover:shadow-primary/40 transform hover:-translate-y-1">
                  Submit Application
                </button>
              </form>
            </div>
          </motion.div>

          {/* Right Column: Info & Stories */}
          <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="lg:col-span-5 space-y-8">
            
            <div className="bg-white dark:bg-slate-800 p-8 rounded-2xl shadow-xl border border-slate-100 dark:border-slate-700">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-6">Why Volunteer With Us?</h3>
              <div className="space-y-6">
                {benefits.map((benefit, idx) => (
                  <div key={idx} className="flex items-start gap-4">
                    <div className="bg-slate-50 dark:bg-slate-700 p-3 rounded-xl flex-shrink-0">{benefit.icon}</div>
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white">{benefit.title}</h4>
                      <p className="text-sm text-slate-600 dark:text-slate-400">{benefit.desc}</p>
                    </div>
                  </div>
                ))}
              </div>
            </div>

            <div className="space-y-4">
              <h3 className="text-xl font-bold text-slate-900 dark:text-white px-2">Volunteer Stories</h3>
              {stories.map((story, idx) => (
                <div key={idx} className="glass p-6 rounded-2xl relative">
                  <div className="absolute top-4 right-4 text-primary opacity-20">
                    <svg className="w-8 h-8" fill="currentColor" viewBox="0 0 24 24"><path d="M14.017 21v-7.391c0-5.704 3.731-9.57 8.983-10.609l.995 2.151c-2.432.917-3.995 3.638-3.995 5.849h4v10h-9.983zm-14.017 0v-7.391c0-5.704 3.748-9.57 9-10.609l.996 2.151c-2.433.917-3.996 3.638-3.996 5.849h3.983v10h-9.983z"/></svg>
                  </div>
                  <p className="text-slate-700 dark:text-slate-300 text-sm italic mb-4 relative z-10">"{story.quote}"</p>
                  <div className="flex items-center gap-3">
                    <img src={story.img} alt={story.name} className="w-10 h-10 rounded-full object-cover" />
                    <div>
                      <h4 className="font-bold text-slate-900 dark:text-white text-sm">{story.name}</h4>
                      <p className="text-xs text-primary">{story.role}</p>
                    </div>
                  </div>
                </div>
              ))}
            </div>

          </motion.div>

        </div>
      </section>
    </div>
  );
};

export default Volunteer;
