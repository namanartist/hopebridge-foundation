import { motion } from 'framer-motion';
import { Link } from 'react-router-dom';
import { ArrowRight, BookOpen, Heart, Users, Leaf, GraduationCap, HeartHandshake } from 'lucide-react';

const Programs = () => {
  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const programsData = [
    {
      id: 'education',
      title: 'Education Initiative',
      icon: <BookOpen className="w-6 h-6" />,
      color: 'bg-blue-500',
      img: 'https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80',
      stats: '10,000+ Students Enrolled',
      desc: 'Providing scholarships, building learning centers, and offering digital education to children in remote villages.',
      features: ['Scholarships', 'Learning Centers', 'Digital Education']
    },
    {
      id: 'healthcare',
      title: 'Healthcare Program',
      icon: <Heart className="w-6 h-6" />,
      color: 'bg-rose-500',
      img: 'https://images.unsplash.com/photo-1576091160399-112ba8d25d1d?auto=format&fit=crop&w=800&q=80',
      stats: '500+ Free Medical Camps',
      desc: 'Delivering essential healthcare access, awareness campaigns, and nutrition support to mothers and children.',
      features: ['Free Medical Camps', 'Awareness Campaigns', 'Nutrition Support']
    },
    {
      id: 'women',
      title: 'Women Empowerment',
      icon: <Users className="w-6 h-6" />,
      color: 'bg-purple-500',
      img: 'https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80',
      stats: '2,000+ Women Trained',
      desc: 'Equipping women with vocational skills, entrepreneurship support, and financial literacy to foster independence.',
      features: ['Skill Training', 'Entrepreneurship Support', 'Financial Literacy']
    },
    {
      id: 'environment',
      title: 'Environmental Sustainability',
      icon: <Leaf className="w-6 h-6" />,
      color: 'bg-green-500',
      img: 'https://images.unsplash.com/photo-1542601906990-b4d3fb778b09?auto=format&fit=crop&w=800&q=80',
      stats: '5,000+ Trees Planted',
      desc: 'Driving climate action through massive tree plantation drives, waste management education, and sustainability workshops.',
      features: ['Tree Plantation', 'Waste Management', 'Sustainability Workshops']
    },
    {
      id: 'youth',
      title: 'Youth Development',
      icon: <GraduationCap className="w-6 h-6" />,
      color: 'bg-orange-500',
      img: 'https://images.unsplash.com/photo-1529390079861-591de354faf5?auto=format&fit=crop&w=800&q=80',
      stats: '3,000+ Youth Mentored',
      desc: 'Fostering the next generation of leaders through career guidance, leadership training, and digital upskilling.',
      features: ['Career Guidance', 'Leadership Training', 'Digital Skills']
    },
    {
      id: 'relief',
      title: 'Disaster Relief',
      icon: <HeartHandshake className="w-6 h-6" />,
      color: 'bg-red-500',
      img: 'https://images.unsplash.com/photo-1469571486292-0ba58a3f068b?auto=format&fit=crop&w=800&q=80',
      stats: '15+ Crises Responded To',
      desc: 'Providing immediate emergency support, food distribution, and long-term rehabilitation during natural disasters.',
      features: ['Emergency Support', 'Food Distribution', 'Rehabilitation']
    }
  ];

  return (
    <div className="pt-24 pb-16 min-h-screen">
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-16">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="text-center max-w-3xl mx-auto">
          <h1 className="text-4xl md:text-6xl font-extrabold text-slate-900 dark:text-white mb-6">Our <span className="gradient-text">Programs</span></h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            We operate across multiple sectors to provide holistic development and sustainable support for communities in need.
          </p>
        </motion.div>
      </section>

      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <div className="space-y-16">
          {programsData.map((program, idx) => (
            <motion.div 
              key={program.id} 
              initial="hidden" 
              whileInView="visible" 
              viewport={{ once: true, margin: "-100px" }} 
              variants={fadeInUp} 
              className={`flex flex-col ${idx % 2 !== 0 ? 'lg:flex-row-reverse' : 'lg:flex-row'} gap-12 items-center bg-white dark:bg-slate-800 rounded-3xl overflow-hidden shadow-xl border border-slate-100 dark:border-slate-700`}
            >
              <div className="lg:w-1/2 h-80 lg:h-[500px] w-full relative">
                <img src={program.img} alt={program.title} className="w-full h-full object-cover" />
                <div className="absolute top-4 left-4 bg-white/90 dark:bg-slate-900/90 backdrop-blur-sm px-4 py-2 rounded-full flex items-center gap-2 font-bold text-slate-900 dark:text-white shadow-lg">
                  <span className={`p-1 rounded-full ${program.color} text-white`}>{program.icon}</span>
                  {program.stats}
                </div>
              </div>
              <div className="lg:w-1/2 p-8 lg:p-12">
                <h2 className="text-3xl font-bold text-slate-900 dark:text-white mb-4">{program.title}</h2>
                <p className="text-lg text-slate-600 dark:text-slate-300 mb-8">{program.desc}</p>
                <div className="space-y-3 mb-8">
                  {program.features.map((feature, i) => (
                    <div key={i} className="flex items-center gap-3 text-slate-700 dark:text-slate-200">
                      <div className={`w-2 h-2 rounded-full ${program.color}`}></div>
                      <span className="font-medium">{feature}</span>
                    </div>
                  ))}
                </div>
                <div className="flex gap-4">
                  <Link to="/donate" className={`${program.color} hover:opacity-90 text-white px-6 py-3 rounded-full font-bold transition-opacity shadow-lg`}>
                    Support Program
                  </Link>
                  <Link to="/volunteer" className="bg-slate-100 dark:bg-slate-700 hover:bg-slate-200 dark:hover:bg-slate-600 text-slate-900 dark:text-white px-6 py-3 rounded-full font-bold transition-colors">
                    Volunteer
                  </Link>
                </div>
              </div>
            </motion.div>
          ))}
        </div>
      </section>
    </div>
  );
};

export default Programs;
