import React from 'react';
import { motion } from 'motion/react';
import { ArrowRight, Sparkles, ChefHat, CheckCircle2, Flame, Heart, RefreshCw } from 'lucide-react';

interface HeroProps {
  onFindRecipesClick: () => void;
  onBrowseRecipesClick: () => void;
}

export const Hero: React.FC<HeroProps> = ({
  onFindRecipesClick,
  onBrowseRecipesClick,
}) => {
  return (
    <section className="relative overflow-hidden bg-gradient-to-b from-emerald-50/60 via-stone-50/40 to-white py-12 sm:py-20 lg:py-24 border-b border-stone-200/60">
      
      {/* Decorative background blur blobs */}
      <div className="absolute top-10 left-1/2 -translate-x-1/2 w-96 h-96 bg-emerald-200/30 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute -top-10 right-10 w-72 h-72 bg-orange-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-12 lg:gap-8 items-center">
          
          {/* Left Hero Content */}
          <motion.div 
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6 }}
            className="lg:col-span-7 text-center lg:text-left space-y-6"
          >
            {/* Tagline Pill */}
            <div className="inline-flex items-center gap-2 px-4 py-1.5 rounded-full bg-orange-50 border border-orange-200/80 text-orange-800 text-xs sm:text-sm font-semibold tracking-wide shadow-2xs">
              <span className="flex h-2 w-2 rounded-full bg-orange-500 animate-pulse" />
              <span>Ghar mein jo hai, usi se.</span>
            </div>

            {/* Main Heading */}
            <h1 className="font-heading font-extrabold text-4xl sm:text-5xl lg:text-6xl text-slate-900 tracking-tight leading-[1.15]">
              Aaj Kya <span className="text-emerald-600 underline decoration-emerald-300 decoration-wavy underline-offset-8">Banau?</span>
            </h1>

            {/* Subtitle */}
            <p className="text-stone-600 text-lg sm:text-xl max-w-2xl mx-auto lg:mx-0 font-sans leading-relaxed">
              Select the ingredients available in your kitchen and instantly discover authentic Indian recipes. No wasted food, no unnecessary grocery runs.
            </p>

            {/* CTA Buttons */}
            <div className="flex flex-col sm:flex-row items-center justify-center lg:justify-start gap-3 sm:gap-4 pt-2">
              <button
                onClick={onFindRecipesClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-emerald-600 hover:bg-emerald-700 text-white font-heading font-semibold text-base shadow-lg shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-600/35 transition-all hover:-translate-y-0.5 active:translate-y-0 cursor-pointer"
              >
                <Sparkles className="w-5 h-5 text-emerald-200" />
                <span>Find Recipes</span>
                <ArrowRight className="w-5 h-5" />
              </button>

              <button
                onClick={onBrowseRecipesClick}
                className="w-full sm:w-auto inline-flex items-center justify-center gap-2 px-7 py-4 rounded-2xl bg-white hover:bg-stone-50 text-slate-800 font-heading font-semibold text-base border border-stone-200 shadow-sm hover:shadow-md transition-all cursor-pointer"
              >
                <ChefHat className="w-5 h-5 text-stone-500" />
                <span>Browse All 10 Recipes</span>
              </button>
            </div>

            {/* Trust / Target Audience Badges */}
            <div className="pt-6 border-t border-stone-200/80 grid grid-cols-2 sm:grid-cols-3 gap-3 text-xs sm:text-sm text-stone-600 font-medium">
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Zero Food Waste</span>
              </div>
              <div className="flex items-center gap-2">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Indian Homestyle Meals</span>
              </div>
              <div className="flex items-center gap-2 col-span-2 sm:col-span-1">
                <CheckCircle2 className="w-4 h-4 text-emerald-600 shrink-0" />
                <span>Bachelors & Families</span>
              </div>
            </div>

          </motion.div>

          {/* Right Hero Illustration: Refrigerator & Floating Food Cards */}
          <motion.div 
            initial={{ opacity: 0, scale: 0.95 }}
            animate={{ opacity: 1, scale: 1 }}
            transition={{ duration: 0.7, delay: 0.2 }}
            className="lg:col-span-5 relative flex justify-center"
          >
            <div className="relative w-full max-w-md sm:max-w-lg aspect-4/5 sm:aspect-square bg-gradient-to-br from-emerald-100/60 via-stone-100 to-emerald-50/40 rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-xl flex items-center justify-center overflow-hidden">
              
              {/* Refrigerator Frame */}
              <div className="w-48 sm:w-56 h-72 sm:h-80 bg-gradient-to-b from-stone-100 to-stone-200 rounded-3xl border-4 border-white shadow-2xl p-4 flex flex-col justify-between relative z-10 group">
                {/* Top Door (Freezer) */}
                <div className="w-full h-24 bg-white rounded-2xl border border-stone-200/80 p-3 flex flex-col justify-between relative shadow-xs">
                  <div className="flex items-center justify-between">
                    <span className="text-[10px] font-bold text-stone-400 tracking-widest uppercase">Freezer</span>
                    <div className="w-1.5 h-10 bg-stone-300 rounded-full" />
                  </div>
                  <div className="flex items-center gap-2">
                    <span className="text-lg">🧊</span>
                    <span className="text-xs font-semibold text-stone-700">Paneer & Ice</span>
                  </div>
                </div>

                {/* Bottom Door (Main Fridge) */}
                <div className="w-full h-40 bg-white rounded-2xl border border-stone-200/80 p-3 flex flex-col justify-between relative shadow-xs">
                  <div className="flex justify-between items-start">
                    <div className="space-y-1">
                      <span className="text-[10px] font-bold text-emerald-600 uppercase tracking-widest">Fridge Fresh</span>
                      <p className="text-xs font-bold text-slate-800">10 Ingredients Ready</p>
                    </div>
                    <div className="w-1.5 h-16 bg-emerald-500 rounded-full" />
                  </div>

                  {/* Inside items preview */}
                  <div className="flex items-center justify-around bg-emerald-50/80 rounded-xl p-2 border border-emerald-100">
                    <span className="text-lg hover:scale-125 transition-transform" title="Potato">🥔</span>
                    <span className="text-lg hover:scale-125 transition-transform" title="Tomato">🍅</span>
                    <span className="text-lg hover:scale-125 transition-transform" title="Egg">🥚</span>
                    <span className="text-lg hover:scale-125 transition-transform" title="Milk">🥛</span>
                    <span className="text-lg hover:scale-125 transition-transform" title="Maggi">🍜</span>
                  </div>
                </div>
              </div>

              {/* Floating Card 1: Jeera Aloo recipe card */}
              <motion.div 
                animate={{ y: [0, -8, 0] }}
                transition={{ repeat: Infinity, duration: 4, ease: "easeInOut" }}
                className="absolute top-4 left-2 sm:left-4 z-20 glass-panel bg-white/95 p-3 sm:p-4 rounded-2xl border border-stone-200 shadow-xl max-w-[170px] sm:max-w-[190px]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🥔</span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Jeera Aloo</p>
                    <p className="text-[11px] text-emerald-600 font-medium">15 mins • Easy</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] bg-emerald-50 text-emerald-800 font-semibold px-2 py-1 rounded-md">
                  <span>Match: Potato</span>
                  <Flame className="w-3 h-3 text-orange-500" />
                </div>
              </motion.div>

              {/* Floating Card 2: Paneer Bhurji recipe card */}
              <motion.div 
                animate={{ y: [0, 8, 0] }}
                transition={{ repeat: Infinity, duration: 4.5, ease: "easeInOut", delay: 0.5 }}
                className="absolute bottom-6 right-2 sm:right-4 z-20 glass-panel bg-white/95 p-3 sm:p-4 rounded-2xl border border-stone-200 shadow-xl max-w-[180px] sm:max-w-[200px]"
              >
                <div className="flex items-center gap-2">
                  <span className="text-2xl">🧀</span>
                  <div>
                    <p className="text-xs font-bold text-slate-900">Paneer Bhurji</p>
                    <p className="text-[11px] text-orange-600 font-medium">12 mins • High Protein</p>
                  </div>
                </div>
                <div className="mt-2 flex items-center justify-between text-[10px] bg-amber-50 text-amber-800 font-semibold px-2 py-1 rounded-md">
                  <span>Paneer + Onion + Tomato</span>
                  <Heart className="w-3 h-3 text-red-500 fill-red-500" />
                </div>
              </motion.div>

              {/* Floating Badge 3: Smart Match */}
              <div className="absolute top-1/2 -right-2 sm:right-2 z-20 bg-slate-900 text-white text-xs font-semibold px-3 py-2 rounded-2xl shadow-xl flex items-center gap-2">
                <RefreshCw className="w-3.5 h-3.5 text-emerald-400 animate-spin" />
                <span>Instant Suggestions</span>
              </div>

            </div>
          </motion.div>

        </div>
      </div>
    </section>
  );
};
