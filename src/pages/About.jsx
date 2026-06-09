import { motion } from 'framer-motion';
import { Target, Compass, Heart, Users, Award, Shield } from 'lucide-react';

const About = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const values = [
    { icon: <Heart className="w-6 h-6 text-rose-500" />, title: 'Compassion', desc: 'We act with empathy and understanding towards all communities.' },
    { icon: <Shield className="w-6 h-6 text-blue-500" />, title: 'Integrity', desc: 'Transparency and honesty guide our every action and decision.' },
    { icon: <Users className="w-6 h-6 text-green-500" />, title: 'Inclusivity', desc: 'We believe everyone deserves an equal seat at the table.' },
    { icon: <Award className="w-6 h-6 text-purple-500" />, title: 'Excellence', desc: 'We strive for the highest quality in all our programs.' }
  ];

  const team = [
    { name: 'Dr. Sarah Jenkins', role: 'Founder & CEO', img: 'https://images.unsplash.com/photo-1573496359142-b8d87734a5a2?auto=format&fit=crop&w=400&q=80' },
    { name: 'David Chen', role: 'Chief Operations Officer', img: 'https://images.unsplash.com/photo-1472099645785-5658abf4ff4e?auto=format&fit=crop&w=400&q=80' },
    { name: 'Aisha Rahman', role: 'Head of Programs', img: 'https://images.unsplash.com/photo-1580489944761-15a19d654956?auto=format&fit=crop&w=400&q=80' },
    { name: 'Marcus Johnson', role: 'Community Director', img: 'https://images.unsplash.com/photo-1507003211169-0a1dd7228f2d?auto=format&fit=crop&w=400&q=80' }
  ];

  const milestones = [
    { year: '2015', title: 'Foundation Established', desc: 'HopeBridge was born with a mission to serve 5 local communities.' },
    { year: '2018', title: 'First 100 Schools Built', desc: 'Expanded our education initiative across 3 countries.' },
    { year: '2021', title: 'Global Healthcare Initiative', desc: 'Launched mobile clinics serving over 50,000 patients annually.' },
    { year: '2024', title: 'UN Sustainability Award', desc: 'Recognized globally for our environmental impact programs.' }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-20">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6">Our <span className="gradient-text">Story</span></h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            From a small local initiative to a global movement, we are driven by the belief that every life is worth fighting for.
          </p>
        </motion.div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-12">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass-card p-10 flex flex-col items-center text-center">
              <div className="bg-primary/10 p-4 rounded-full mb-6">
                <Target className="w-12 h-12 text-primary" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Mission</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                To empower underserved communities through sustainable programs in education, healthcare, women empowerment, and environmental conservation.
              </p>
            </motion.div>
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass-card p-10 flex flex-col items-center text-center">
              <div className="bg-accent/10 p-4 rounded-full mb-6">
                <Compass className="w-12 h-12 text-accent" />
              </div>
              <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">Our Vision</h2>
              <p className="text-slate-600 dark:text-slate-400 text-lg">
                To create a world where everyone has equal opportunities to grow, succeed, and lead a dignified life regardless of their background.
              </p>
            </motion.div>
          </div>
        </div>
      </section>

      {/* Core Values */}
      <section className="py-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Our Core Values</h2>
        </div>
        <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
          {values.map((val, idx) => (
            <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass p-8 rounded-2xl text-center hover:-translate-y-2 transition-transform">
              <div className="flex justify-center mb-4">{val.icon}</div>
              <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{val.title}</h3>
              <p className="text-slate-600 dark:text-slate-400 text-sm">{val.desc}</p>
            </motion.div>
          ))}
        </div>
      </section>

      {/* Leadership Board */}
      <section className="bg-slate-50 dark:bg-slate-900/50 py-20">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Leadership Board</h2>
            <p className="text-lg text-slate-600 dark:text-slate-300">Meet the dedicated team driving our mission forward.</p>
          </div>
          <div className="grid md:grid-cols-2 lg:grid-cols-4 gap-8">
            {team.map((member, idx) => (
              <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="glass-card overflow-hidden group">
                <div className="h-64 overflow-hidden">
                  <img src={member.img} alt={member.name} className="w-full h-full object-cover group-hover:scale-110 transition-transform duration-500" />
                </div>
                <div className="p-6 text-center">
                  <h3 className="text-xl font-bold text-slate-900 dark:text-white">{member.name}</h3>
                  <p className="text-primary font-medium">{member.role}</p>
                </div>
              </motion.div>
            ))}
          </div>
        </div>
      </section>

      {/* Timeline */}
      <section className="py-20 max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="text-center mb-16">
          <h2 className="text-3xl md:text-4xl font-bold text-slate-900 dark:text-white mb-4">Our Milestones</h2>
        </div>
        <div className="space-y-8">
          {milestones.map((milestone, idx) => (
            <motion.div key={idx} initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp} className="flex flex-col md:flex-row gap-6 items-start md:items-center bg-white dark:bg-slate-800 p-6 rounded-2xl shadow-lg border border-slate-100 dark:border-slate-700">
              <div className="md:w-32 flex-shrink-0">
                <span className="text-3xl font-extrabold text-primary">{milestone.year}</span>
              </div>
              <div className="w-px h-16 bg-slate-200 dark:bg-slate-700 hidden md:block"></div>
              <div>
                <h3 className="text-xl font-bold text-slate-900 dark:text-white mb-2">{milestone.title}</h3>
                <p className="text-slate-600 dark:text-slate-400">{milestone.desc}</p>
              </div>
            </motion.div>
          ))}
        </div>
      </section>

    </div>
  );
};

export default About;
