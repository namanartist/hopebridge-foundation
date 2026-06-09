import { Link } from 'react-router-dom';
import { motion } from 'framer-motion';
import { 
  ArrowRight, BookOpen, Heart, Users, Leaf, GraduationCap, 
  HeartHandshake, Play, MapPin, Calendar, CheckCircle2,
  Quote, ChevronDown, Mail
} from 'lucide-react';

const fadeInUp = {
  hidden: { opacity: 0, y: 40 },
  visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
};

const staggerContainer = {
  hidden: { opacity: 0 },
  visible: { opacity: 1, transition: { staggerChildren: 0.15 } }
};

const Home = () => {
  const programs = [
    { title: 'Education Initiative', icon: <BookOpen className="w-8 h-8" />, desc: 'Providing quality education to underprivileged children through learning centers.', color: 'text-blue-500', bg: 'bg-blue-50 dark:bg-blue-900/20' },
    { title: 'Healthcare Support', icon: <Heart className="w-8 h-8" />, desc: 'Organizing free medical camps and providing essential healthcare access.', color: 'text-rose-500', bg: 'bg-rose-50 dark:bg-rose-900/20' },
    { title: 'Women Empowerment', icon: <Users className="w-8 h-8" />, desc: 'Skill training and entrepreneurship support for financial independence.', color: 'text-purple-500', bg: 'bg-purple-50 dark:bg-purple-900/20' },
    { title: 'Environmental Sustainability', icon: <Leaf className="w-8 h-8" />, desc: 'Tree plantation drives and community waste management programs.', color: 'text-green-500', bg: 'bg-green-50 dark:bg-green-900/20' },
    { title: 'Youth Development', icon: <GraduationCap className="w-8 h-8" />, desc: 'Career guidance, leadership training, and digital skills workshops.', color: 'text-orange-500', bg: 'bg-orange-50 dark:bg-orange-900/20' },
    { title: 'Disaster Relief', icon: <HeartHandshake className="w-8 h-8" />, desc: 'Emergency support, food distribution, and rehabilitation services.', color: 'text-red-500', bg: 'bg-red-50 dark:bg-red-900/20' }
  ];

  const stats = [
    { number: '50,000+', label: 'Lives Impacted' },
    { number: '10,000+', label: 'Students Supported' },
    { number: '200+', label: 'Active Volunteers' },
    { number: '100+', label: 'Villages Reached' }
  ];

  const stories = [
    { name: "Aisha's Journey", role: "Student Scholar", image: "https://images.unsplash.com/photo-1517486808906-6ca8b3f04846?auto=format&fit=crop&w=800&q=80", text: "With the foundation's scholarship, I was able to complete my degree and now work as a software engineer, supporting my entire family." },
    { name: "Rahul's Clinic", role: "Healthcare Beneficiary", image: "https://images.unsplash.com/photo-1584516150909-c43483ee7932?auto=format&fit=crop&w=800&q=80", text: "The free medical camp detected my condition early. They provided the treatment I couldn't afford, giving me a second chance at life." },
    { name: "Priya's Business", role: "Women Empowerment", image: "https://images.unsplash.com/photo-1573164713988-8665fc963095?auto=format&fit=crop&w=800&q=80", text: "The vocational training taught me tailoring. Today, I run my own boutique and employ three other women from my community." }
  ];

  const campaigns = [
    { title: "Clean Water Initiative", location: "Rural Maharashtra", raised: 45000, goal: 50000, image: "https://images.unsplash.com/photo-1516962215378-7fa2e137ae93?auto=format&fit=crop&w=800&q=80" },
    { title: "Winter Blankets Drive", location: "Northern India", raised: 12000, goal: 20000, image: "https://images.unsplash.com/photo-1534080564583-6be75770b7eb?auto=format&fit=crop&w=800&q=80" },
    { title: "School rebuilding", location: "Odisha", raised: 85000, goal: 100000, image: "https://images.unsplash.com/photo-1503676260728-1c00da094a0b?auto=format&fit=crop&w=800&q=80" }
  ];

  const faqs = [
    { q: "How much of my donation goes directly to the cause?", a: "We are proud to maintain a 100% transparency model. 92% of all donations go directly to programmatic activities, with only 8% used for essential administrative and fundraising costs." },
    { q: "Can I choose which program my donation supports?", a: "Yes! When donating, you can select 'Where needed most' or specifically allocate your funds to Education, Healthcare, or Environmental initiatives." },
    { q: "Do you provide tax exemption certificates?", a: "Absolutely. All donations are 50% tax-deductible under Section 80G of the Income Tax Act. You will automatically receive an 80G certificate via email upon successful donation." },
    { q: "How can I volunteer if I don't live near your centers?", a: "We have robust virtual volunteering programs! You can help with digital marketing, remote tutoring, translation, and administrative support from anywhere in the world." }
  ];

  return (
    <div className="flex flex-col min-h-screen">
      
      {/* 1. Hero Section */}
      <section className="relative pt-20 pb-32 lg:pt-32 lg:pb-48 overflow-hidden bg-gradient-to-b from-secondary to-background">
        <div className="absolute inset-0 z-0">
          <div className="absolute inset-0 bg-primary/5 rounded-full blur-3xl -top-40 -right-40 w-[600px] h-[600px]"></div>
          <div className="absolute inset-0 bg-accent/5 rounded-full blur-3xl top-40 -left-20 w-[400px] h-[400px]"></div>
        </div>
        
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="grid lg:grid-cols-2 gap-12 items-center">
            <motion.div initial="hidden" animate="visible" variants={staggerContainer} className="text-center lg:text-left">
              <motion.h1 variants={fadeInUp} className="text-4xl md:text-5xl lg:text-6xl font-extrabold text-foreground leading-tight mb-6">
                Building Better Futures Through <span className="gradient-text">Education & Care</span>
              </motion.h1>
              <motion.p variants={fadeInUp} className="text-lg md:text-xl text-foreground/80 mb-8 max-w-2xl mx-auto lg:mx-0">
                A premium NGO platform designed to bridge the gap between global communities and those eager to help, featuring seamless donation tracking and radical transparency.
              </motion.p>
              <motion.div variants={fadeInUp} className="flex flex-col sm:flex-row gap-4 justify-center lg:justify-start">
                <Link to="/donate" className="bg-primary hover:bg-primary-dark text-primary-foreground px-8 py-4 rounded-2xl font-bold text-lg transition-all shadow-sm text-center">
                  Donate Now
                </Link>
                <Link to="/volunteer" className="glass-card hover:bg-secondary/50 text-foreground px-8 py-4 rounded-2xl font-bold text-lg transition-all text-center border border-border">
                  Become a Volunteer
                </Link>
              </motion.div>
            </motion.div>

            <motion.div initial={{ opacity: 0, scale: 0.9 }} animate={{ opacity: 1, scale: 1 }} transition={{ duration: 0.8 }} className="relative hidden lg:block">
              <img 
                src="https://images.unsplash.com/photo-1488521787991-ed7bbaae773c?ixlib=rb-4.0.3&auto=format&fit=crop&w=1470&q=80" 
                alt="Children learning together" 
                className="rounded-3xl shadow-2xl object-cover h-[500px] w-full border-4 border-background"
              />
              <div className="absolute -bottom-8 -left-8 glass-card p-6 rounded-2xl bg-background/90 backdrop-blur-xl border border-border">
                <div className="flex items-center gap-4">
                  <div className="bg-primary/20 p-3 rounded-2xl text-primary"><Heart className="w-6 h-6 fill-current" /></div>
                  <div>
                    <p className="text-sm text-foreground/60 font-medium">Total Donations</p>
                    <p className="text-2xl font-bold text-foreground">$2.4M+</p>
                  </div>
                </div>
              </div>
              <div className="absolute -top-8 -right-8 glass-card p-4 rounded-2xl bg-background/90 backdrop-blur-xl border border-border flex items-center gap-3">
                <div className="flex -space-x-2">
                  {[1,2,3].map(i => <img key={i} src={`https://i.pravatar.cc/100?img=${i+10}`} className="w-10 h-10 rounded-full border-2 border-background" alt="volunteer" />)}
                </div>
                <div className="text-sm font-semibold text-foreground">200+ Volunteers</div>
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 2. Impact Stats */}
      <section className="relative -mt-20 z-20 max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={staggerContainer} className="bg-card border border-border rounded-2xl shadow-sm p-8 md:p-12">
          <div className="grid grid-cols-2 md:grid-cols-4 gap-8">
            {stats.map((stat, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="text-center">
                <h3 className="text-3xl md:text-4xl font-extrabold text-primary mb-2">{stat.number}</h3>
                <p className="text-sm md:text-base font-medium text-foreground/70 uppercase tracking-wide">{stat.label}</p>
              </motion.div>
            ))}
          </div>
        </motion.div>
      </section>

      {/* 3. About Preview */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid md:grid-cols-2 gap-16 items-center">
            <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
              <div className="inline-block px-4 py-2 rounded-full bg-secondary text-primary font-semibold text-sm mb-6">About Our Foundation</div>
              <h2 className="text-3xl md:text-5xl font-bold text-foreground mb-6 leading-tight">Empowering Communities, Transforming Lives</h2>
              <p className="text-lg text-foreground/80 mb-6 leading-relaxed">
                HopeBridge Foundation is a registered non-profit organization dedicated to creating a world where everyone has equal opportunities to grow and succeed. We believe in the power of collective action to bring sustainable change to underserved populations.
              </p>
              <div className="space-y-4 mb-8">
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-secondary p-2 rounded-lg text-primary"><BookOpen className="w-5 h-5" /></div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground">Our Mission</h4>
                    <p className="text-foreground/70 mt-1">Empower communities through education, healthcare, and environmental sustainability.</p>
                  </div>
                </div>
                <div className="flex items-start gap-4">
                  <div className="mt-1 bg-accent/20 p-2 rounded-lg text-accent-foreground"><HeartHandshake className="w-5 h-5" /></div>
                  <div>
                    <h4 className="text-xl font-bold text-foreground">Our Vision</h4>
                    <p className="text-foreground/70 mt-1">A thriving, equitable society free from poverty and discrimination where every child can dream.</p>
                  </div>
                </div>
              </div>
              <Link to="/about" className="inline-flex items-center text-primary font-semibold hover:text-primary-dark transition-colors group text-lg">
                Learn More About Us <ArrowRight className="ml-2 w-5 h-5 group-hover:translate-x-1 transition-transform" />
              </Link>
            </motion.div>
            <motion.div initial={{ opacity: 0, x: 50 }} whileInView={{ opacity: 1, x: 0 }} viewport={{ once: true }} transition={{ duration: 0.8 }} className="relative">
              <div className="grid grid-cols-2 gap-4">
                <img src="https://images.unsplash.com/photo-1593113589914-075568e00e64?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Volunteers" className="rounded-2xl object-cover h-72 w-full" />
                <img src="https://images.unsplash.com/photo-1542810634-71277d95dcbb?ixlib=rb-4.0.3&auto=format&fit=crop&w=600&q=80" alt="Smiling child" className="rounded-2xl object-cover h-72 w-full mt-12" />
              </div>
              <div className="absolute top-1/2 left-1/2 -translate-x-1/2 -translate-y-1/2 w-20 h-20 bg-white rounded-full shadow-2xl flex items-center justify-center cursor-pointer hover:scale-110 transition-transform text-primary">
                <Play className="w-8 h-8 ml-1" />
              </div>
            </motion.div>
          </div>
        </div>
      </section>

      {/* 4. Featured Programs */}
      <section className="py-24 bg-secondary/30 border-y border-border">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Our Core Initiatives</h2>
            <p className="text-lg text-foreground/70">Discover how we are making a measurable difference across various sectors through our targeted, community-driven programs.</p>
          </div>

          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true, margin: "-100px" }} variants={staggerContainer} className="grid md:grid-cols-2 lg:grid-cols-3 gap-8">
            {programs.map((program, idx) => (
              <motion.div key={idx} variants={fadeInUp} className="bg-card border border-border rounded-2xl p-8 hover:shadow-md transition-shadow duration-300 group">
                <div className={`w-16 h-16 rounded-2xl flex items-center justify-center mb-6 ${program.bg} ${program.color} group-hover:scale-110 transition-transform duration-300`}>
                  {program.icon}
                </div>
                <h3 className="text-xl font-bold text-foreground mb-3">{program.title}</h3>
                <p className="text-foreground/70 mb-6 line-clamp-3">{program.desc}</p>
                <Link to="/programs" className={`inline-flex items-center font-semibold ${program.color} hover:underline`}>
                  View Details <ArrowRight className="ml-2 w-4 h-4" />
                </Link>
              </motion.div>
            ))}
          </motion.div>
        </div>
      </section>

      {/* 5. Active Campaigns */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="flex flex-col md:flex-row justify-between items-end mb-12">
            <div className="max-w-2xl">
              <div className="inline-block px-4 py-2 rounded-full bg-rose-100 text-rose-600 font-semibold text-sm mb-4">Urgent Need</div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-4">Active Fundraising Campaigns</h2>
              <p className="text-lg text-foreground/70">Join hands with us right now to fund these urgent community needs. Every dollar brings us closer to the goal.</p>
            </div>
            <Link to="/donate" className="hidden md:inline-flex items-center font-semibold text-primary hover:underline">
              View All Campaigns <ArrowRight className="ml-2 w-4 h-4" />
            </Link>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {campaigns.map((camp, i) => {
              const progress = Math.round((camp.raised / camp.goal) * 100);
              return (
                <div key={i} className="bg-card border border-border rounded-2xl overflow-hidden hover:shadow-lg transition-all group flex flex-col">
                  <div className="relative h-48 overflow-hidden">
                    <img src={camp.image} alt={camp.title} className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500" />
                    <div className="absolute top-4 left-4 bg-background/90 backdrop-blur-sm px-3 py-1 rounded-full text-xs font-bold flex items-center gap-1">
                      <MapPin className="w-3 h-3 text-primary" /> {camp.location}
                    </div>
                  </div>
                  <div className="p-6 flex-1 flex flex-col">
                    <h3 className="text-xl font-bold text-foreground mb-4">{camp.title}</h3>
                    <div className="mt-auto">
                      <div className="flex justify-between text-sm font-semibold mb-2">
                        <span className="text-primary">${camp.raised.toLocaleString()} raised</span>
                        <span className="text-foreground/50">${camp.goal.toLocaleString()} goal</span>
                      </div>
                      <div className="w-full bg-secondary h-2 rounded-full overflow-hidden mb-6">
                        <div className="bg-primary h-full rounded-full" style={{ width: `${progress}%` }}></div>
                      </div>
                      <Link to="/donate" className="block w-full py-3 px-4 bg-secondary hover:bg-primary hover:text-white text-foreground font-semibold text-center rounded-xl transition-colors">
                        Donate to this cause
                      </Link>
                    </div>
                  </div>
                </div>
              );
            })}
          </div>
        </div>
      </section>

      {/* 6. Success Stories */}
      <section className="py-24 bg-slate-900 text-white overflow-hidden relative">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?ixlib=rb-4.0.3')] bg-cover bg-center opacity-10 mix-blend-luminosity"></div>
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
          <div className="text-center max-w-3xl mx-auto mb-16">
            <h2 className="text-3xl md:text-4xl font-bold mb-4">Stories of Change</h2>
            <p className="text-lg text-slate-300">Real impact measured in human lives. Read how your contributions are writing new chapters for individuals worldwide.</p>
          </div>

          <div className="grid md:grid-cols-3 gap-8">
            {stories.map((story, i) => (
              <div key={i} className="bg-slate-800/80 backdrop-blur-md border border-slate-700 rounded-2xl p-8 relative">
                <Quote className="absolute top-6 right-6 w-10 h-10 text-slate-700 opacity-50" />
                <p className="text-slate-300 mb-8 relative z-10 text-lg italic">"{story.text}"</p>
                <div className="flex items-center gap-4 mt-auto">
                  <img src={story.image} alt={story.name} className="w-14 h-14 rounded-full object-cover border-2 border-primary" />
                  <div>
                    <h4 className="font-bold text-white">{story.name}</h4>
                    <p className="text-sm text-primary">{story.role}</p>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 7. How We Work / Transparency */}
      <section className="py-24 bg-background">
        <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="grid lg:grid-cols-2 gap-16 items-center">
            <div>
              <h2 className="text-3xl md:text-4xl font-bold text-foreground mb-6">Radical Transparency in Action</h2>
              <p className="text-lg text-foreground/70 mb-8">
                We believe you deserve to know exactly where your money goes. Our platform provides real-time tracking of funds and direct updates from the field.
              </p>
              <ul className="space-y-6">
                {[
                  "100% of public donations go to the field",
                  "Blockchain-verified expense tracking",
                  "Live project dashboards for donors",
                  "Annual audits published publicly"
                ].map((item, i) => (
                  <li key={i} className="flex items-center gap-4">
                    <div className="bg-primary/10 p-1 rounded-full"><CheckCircle2 className="w-6 h-6 text-primary" /></div>
                    <span className="text-lg font-medium text-foreground">{item}</span>
                  </li>
                ))}
              </ul>
            </div>
            <div className="bg-card border border-border p-8 rounded-3xl shadow-lg relative">
              <div className="absolute -inset-0.5 bg-gradient-to-tr from-primary to-accent rounded-3xl opacity-20 blur-xl"></div>
              <div className="relative">
                <h3 className="text-xl font-bold mb-6 text-center border-b border-border pb-4">Where Your $100 Goes</h3>
                <div className="space-y-4">
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span>Direct Program Execution</span>
                      <span className="text-primary">$82</span>
                    </div>
                    <div className="w-full bg-secondary h-3 rounded-full"><div className="bg-primary h-full rounded-full" style={{width: '82%'}}></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span>Community Outreach & Logistics</span>
                      <span className="text-emerald-500">$10</span>
                    </div>
                    <div className="w-full bg-secondary h-3 rounded-full"><div className="bg-emerald-500 h-full rounded-full" style={{width: '10%'}}></div></div>
                  </div>
                  <div>
                    <div className="flex justify-between text-sm font-bold mb-1">
                      <span>Administrative Overhead</span>
                      <span className="text-slate-400">$8</span>
                    </div>
                    <div className="w-full bg-secondary h-3 rounded-full"><div className="bg-slate-400 h-full rounded-full" style={{width: '8%'}}></div></div>
                  </div>
                </div>
              </div>
            </div>
          </div>
        </div>
      </section>

      {/* 8. FAQs */}
      <section className="py-24 bg-secondary/30">
        <div className="max-w-3xl mx-auto px-4 sm:px-6 lg:px-8">
          <div className="text-center mb-12">
            <h2 className="text-3xl font-bold text-foreground mb-4">Frequently Asked Questions</h2>
            <p className="text-foreground/70">Everything you need to know about donating and volunteering.</p>
          </div>
          <div className="space-y-4">
            {faqs.map((faq, i) => (
              <div key={i} className="bg-card border border-border rounded-2xl p-6 group cursor-pointer hover:border-primary transition-colors">
                <div className="flex justify-between items-center gap-4">
                  <h4 className="text-lg font-bold text-foreground">{faq.q}</h4>
                  <ChevronDown className="w-5 h-5 text-foreground/50 group-hover:text-primary transition-colors" />
                </div>
                <p className="mt-4 text-foreground/70 text-base leading-relaxed">{faq.a}</p>
              </div>
            ))}
          </div>
        </div>
      </section>

      {/* 9. Donation CTA Section */}
      <section className="py-32 relative overflow-hidden bg-primary text-primary-foreground">
        <div className="absolute inset-0 bg-[url('https://images.unsplash.com/photo-1532629345422-7515f3d16bb0?ixlib=rb-4.0.3')] bg-cover bg-center opacity-20 mix-blend-overlay"></div>
        <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10 text-center">
          <motion.div initial="hidden" whileInView="visible" viewport={{ once: true }} variants={fadeInUp}>
            <h2 className="text-4xl md:text-5xl lg:text-6xl font-extrabold mb-6 tracking-tight">Your Contribution Can Change a Life Today</h2>
            <p className="text-xl text-primary-foreground/80 mb-12 max-w-2xl mx-auto">
              Every donation, big or small, goes directly towards funding our education and healthcare programs for those who need it most.
            </p>
            
            <div className="flex flex-wrap justify-center gap-4 mb-8">
              {[500, 1000, 2500].map(amount => (
                <Link key={amount} to="/donate" className="bg-white/10 hover:bg-white text-white hover:text-primary backdrop-blur-md border border-white/20 px-8 py-4 rounded-2xl font-bold text-xl transition-all">
                  ₹{amount}
                </Link>
              ))}
              <Link to="/donate" className="bg-white hover:bg-secondary text-primary px-8 py-4 rounded-2xl font-bold text-xl transition-all shadow-xl">
                Custom Amount
              </Link>
            </div>
            
            <div className="flex items-center justify-center gap-2 mt-8 text-primary-foreground/80 text-sm font-medium">
              <Heart className="w-5 h-5 fill-current" /> 100% Secure & Transparent. 80G Tax Exemption Available.
            </div>
          </motion.div>
        </div>
      </section>

      {/* 10. Newsletter */}
      <section className="py-16 bg-background border-t border-border">
        <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 text-center">
          <Mail className="w-12 h-12 text-primary mx-auto mb-4" />
          <h2 className="text-2xl font-bold text-foreground mb-2">Subscribe to our Newsletter</h2>
          <p className="text-foreground/70 mb-6">Get monthly updates on our projects, impact stories, and upcoming events.</p>
          <form className="flex max-w-md mx-auto gap-2">
            <input 
              type="email" 
              placeholder="Enter your email address" 
              className="flex-1 bg-secondary border-none rounded-xl px-4 py-3 focus:ring-2 focus:ring-primary outline-none"
              required
            />
            <button type="submit" className="bg-foreground text-background px-6 py-3 rounded-xl font-bold hover:bg-foreground/90 transition-colors">
              Subscribe
            </button>
          </form>
        </div>
      </section>

    </div>
  );
};

export default Home;
