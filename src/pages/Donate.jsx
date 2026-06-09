import { useState } from 'react';
import { motion } from 'framer-motion';
import { Heart, ShieldCheck, Lock, CreditCard, ChevronRight } from 'lucide-react';

const Donate = () => {
  const [amount, setAmount] = useState(1000);
  const [customAmount, setCustomAmount] = useState('');

  const fadeInUp = {
    hidden: { opacity: 0, y: 30 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6 } }
  };

  const predefinedAmounts = [
    { val: 500, impact: 'Provides school supplies for 1 child for a year' },
    { val: 1000, impact: 'Provides complete healthcare support for a family' },
    { val: 2500, impact: 'Funds vocational skill training for 1 woman' },
    { val: 5000, impact: 'Funds a community water purification system' }
  ];

  const handlePresetClick = (val) => {
    setAmount(val);
    setCustomAmount('');
  };

  const handleCustomChange = (e) => {
    const val = e.target.value.replace(/[^0-9]/g, '');
    setCustomAmount(val);
    if (val) setAmount(parseInt(val));
  };

  const currentImpact = predefinedAmounts.reduce((prev, curr) => {
    return (Math.abs(curr.val - amount) < Math.abs(prev.val - amount) ? curr : prev);
  }).impact;

  return (
    <div className="pt-24 pb-16 min-h-screen bg-slate-50 dark:bg-slate-900">
      
      {/* Header */}
      <section className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 mb-12">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="text-center max-w-3xl mx-auto">
          <div className="inline-flex items-center gap-2 bg-rose-100 dark:bg-rose-900/30 text-rose-600 dark:text-rose-400 px-4 py-2 rounded-full font-semibold text-sm mb-6">
            <Heart className="w-4 h-4 fill-current" /> Every contribution matters
          </div>
          <h1 className="text-4xl md:text-5xl font-extrabold text-slate-900 dark:text-white mb-6">Make a <span className="text-rose-500">Donation</span></h1>
          <p className="text-xl text-slate-600 dark:text-slate-300">
            100% of your donation goes directly toward funding our field projects and supporting communities in need.
          </p>
        </motion.div>
      </section>

      <section className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8">
        <motion.div initial="hidden" animate="visible" variants={fadeInUp} className="glass-card overflow-hidden">
          <div className="grid md:grid-cols-5">
            
            {/* Left: Donation Selector */}
            <div className="md:col-span-3 p-8 lg:p-10 border-b md:border-b-0 md:border-r border-slate-200 dark:border-slate-700">
              <h2 className="text-2xl font-bold text-slate-900 dark:text-white mb-6">Select Amount</h2>
              
              <div className="grid grid-cols-2 gap-4 mb-6">
                {predefinedAmounts.map((item) => (
                  <button
                    key={item.val}
                    onClick={() => handlePresetClick(item.val)}
                    className={`py-4 rounded-xl font-bold text-lg transition-all border-2 ${
                      amount === item.val && !customAmount
                        ? 'border-rose-500 bg-rose-50 text-rose-600 dark:bg-rose-500/10 dark:text-rose-400'
                        : 'border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-700 dark:text-slate-300 hover:border-rose-300 dark:hover:border-rose-700'
                    }`}
                  >
                    ₹{item.val}
                  </button>
                ))}
              </div>

              <div className="relative mb-8">
                <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                  <span className="text-slate-500 font-bold text-xl">₹</span>
                </div>
                <input
                  type="text"
                  value={customAmount}
                  onChange={handleCustomChange}
                  placeholder="Custom Amount"
                  className="w-full pl-10 pr-4 py-4 rounded-xl border-2 border-slate-200 dark:border-slate-700 bg-white dark:bg-slate-800 text-slate-900 dark:text-white font-bold text-xl focus:ring-0 focus:border-rose-500 outline-none transition-all"
                />
              </div>

              <div className="bg-blue-50 dark:bg-blue-900/20 rounded-xl p-6 mb-8 border border-blue-100 dark:border-blue-800/50">
                <h3 className="text-sm font-bold text-blue-800 dark:text-blue-300 uppercase tracking-wider mb-2">Estimated Impact</h3>
                <p className="text-blue-900 dark:text-blue-100 font-medium text-lg flex items-start gap-3">
                  <span className="mt-1 text-blue-500"><Heart className="w-5 h-5 fill-current" /></span>
                  {amount ? currentImpact : 'Enter an amount to see your impact'}
                </p>
              </div>

              <button className="w-full bg-rose-500 hover:bg-rose-600 text-white font-bold py-4 rounded-xl flex justify-center items-center gap-2 transition-all shadow-lg hover:shadow-rose-500/30 transform hover:-translate-y-1 text-lg">
                Donate ₹{amount || 0} Securely <ChevronRight className="w-5 h-5" />
              </button>
            </div>

            {/* Right: Trust & Payment Info */}
            <div className="md:col-span-2 p-8 lg:p-10 bg-slate-50 dark:bg-slate-800/50 flex flex-col justify-center">
              <h3 className="font-bold text-slate-900 dark:text-white mb-6">Payment Details</h3>
              
              <div className="space-y-6">
                <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
                  <div className="bg-white dark:bg-slate-700 p-3 rounded-full shadow-sm"><Lock className="w-6 h-6 text-emerald-500" /></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">256-bit Encryption</p>
                    <p className="text-xs">Your data is completely secure</p>
                  </div>
                </div>

                <div className="flex items-center gap-4 text-slate-600 dark:text-slate-300">
                  <div className="bg-white dark:bg-slate-700 p-3 rounded-full shadow-sm"><ShieldCheck className="w-6 h-6 text-emerald-500" /></div>
                  <div>
                    <p className="font-semibold text-slate-900 dark:text-white text-sm">80G Tax Exemption</p>
                    <p className="text-xs">Receive instant tax receipt</p>
                  </div>
                </div>
              </div>

              <div className="mt-10 pt-8 border-t border-slate-200 dark:border-slate-700">
                <p className="text-xs text-slate-500 font-medium mb-3">ACCEPTED PAYMENT METHODS</p>
                <div className="flex gap-2 text-slate-400">
                  <CreditCard className="w-8 h-8" />
                  {/* Mocking other card icons */}
                  <div className="w-12 h-8 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[10px] font-bold text-slate-500">VISA</div>
                  <div className="w-12 h-8 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[10px] font-bold text-slate-500">MC</div>
                  <div className="w-12 h-8 bg-slate-200 dark:bg-slate-700 rounded flex items-center justify-center text-[10px] font-bold text-slate-500">UPI</div>
                </div>
              </div>
            </div>

          </div>
        </motion.div>
      </section>
    </div>
  );
};

export default Donate;
