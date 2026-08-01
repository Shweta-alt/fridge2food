import React from 'react';
import { motion } from 'motion/react';
import { Clock, Flame, ArrowRight, Sparkles, ChefHat, Tag } from 'lucide-react';
import { RECIPES } from '../data/recipes';

interface TodayRecommendationProps {
  onSelectRecipe: (slug: string) => void;
}

export const TodayRecommendation: React.FC<TodayRecommendationProps> = ({ onSelectRecipe }) => {
  // Find Jeera Aloo recipe from RECIPES array
  const recipe = RECIPES.find((r) => r.slug === 'jeera-aloo') || RECIPES[0];

  return (
    <section className="py-12 bg-gradient-to-br from-amber-50/80 via-orange-50/40 to-stone-50 border-b border-orange-100/80 relative overflow-hidden">
      
      {/* Decorative ambient background blur */}
      <div className="absolute top-0 right-1/4 w-72 h-72 bg-amber-200/20 rounded-full blur-3xl pointer-events-none" />
      <div className="absolute bottom-0 left-10 w-60 h-60 bg-orange-200/20 rounded-full blur-3xl pointer-events-none" />

      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 relative z-10">
        
        {/* Section Header */}
        <div className="flex items-center gap-2 mb-6">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-orange-500 text-white font-heading font-extrabold text-xs uppercase tracking-wider shadow-sm">
            <span className="text-base leading-none">🔥</span>
            <span>Today's Recommendation</span>
          </div>
          <span className="hidden sm:inline text-xs text-stone-500 font-medium">Chef's daily pick for quick & delicious home cooking</span>
        </div>

        {/* Feature Banner Card */}
        <div className="bg-white rounded-3xl border border-orange-200/80 shadow-xl overflow-hidden hover:shadow-2xl transition-all duration-300">
          <div className="grid grid-cols-1 lg:grid-cols-12 items-center">
            
            {/* Left Image Column - Large Image */}
            <div className="lg:col-span-7 relative group overflow-hidden bg-slate-950 aspect-16/10 sm:aspect-16/9 lg:aspect-auto lg:h-full min-h-[280px] sm:min-h-[360px]">
              <img
                src={recipe.image}
                alt={recipe.title}
                referrerPolicy="no-referrer"
                className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-700 ease-out"
              />
              <div className="absolute inset-0 bg-gradient-to-t from-slate-950/80 via-slate-950/20 to-transparent lg:bg-gradient-to-r lg:from-transparent lg:via-transparent lg:to-slate-950/40" />

              {/* Floating Badges on Image */}
              <div className="absolute top-4 left-4 flex flex-wrap gap-2 z-10">
                <span className="inline-flex items-center gap-1.5 bg-slate-900/85 backdrop-blur-md text-orange-400 text-xs font-bold px-3 py-1.5 rounded-full border border-white/20 shadow-md">
                  <Sparkles className="w-3.5 h-3.5" />
                  Featured Dish
                </span>
                <span className="inline-flex items-center gap-1 bg-emerald-600/90 text-white text-xs font-semibold px-3 py-1.5 rounded-full shadow-md">
                  {recipe.category}
                </span>
              </div>

              {/* Mobile overlay title preview */}
              <div className="absolute bottom-4 left-4 right-4 lg:hidden text-white">
                <p className="text-xs font-medium text-orange-300">{recipe.hindiName}</p>
                <h3 className="font-heading font-black text-2xl drop-shadow-md">{recipe.title}</h3>
              </div>
            </div>

            {/* Right Details Column */}
            <div className="lg:col-span-5 p-6 sm:p-8 lg:p-10 flex flex-col justify-between space-y-6">
              
              <div className="space-y-4">
                {/* Title & Hindi Subtitle */}
                <div>
                  <div className="flex items-center gap-2 text-stone-500 font-medium text-sm mb-1">
                    <span>{recipe.hindiName}</span>
                    <span>•</span>
                    <span className="text-emerald-700 font-semibold">{recipe.servings} Servings</span>
                  </div>
                  <h3 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
                    {recipe.title}
                  </h3>
                </div>

                {/* Description */}
                <p className="text-stone-600 text-base leading-relaxed line-clamp-3">
                  {recipe.description}
                </p>

                {/* Meta Highlights (Prep Time & Difficulty) */}
                <div className="grid grid-cols-2 gap-3 pt-2">
                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-orange-50/80 border border-orange-100">
                    <div className="w-10 h-10 rounded-xl bg-orange-500 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <Clock className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-orange-800">Total Time</p>
                      <p className="font-heading font-extrabold text-slate-900 text-base">25 mins</p>
                    </div>
                  </div>

                  <div className="flex items-center gap-3 p-3 rounded-2xl bg-emerald-50/80 border border-emerald-100">
                    <div className="w-10 h-10 rounded-xl bg-emerald-600 text-white flex items-center justify-center shrink-0 shadow-xs">
                      <ChefHat className="w-5 h-5" />
                    </div>
                    <div>
                      <p className="text-[11px] font-bold uppercase tracking-wider text-emerald-800">Difficulty</p>
                      <p className="font-heading font-extrabold text-slate-900 text-base">Easy</p>
                    </div>
                  </div>
                </div>

                {/* Tags */}
                <div className="flex flex-wrap gap-1.5 pt-1">
                  {recipe.tags.slice(0, 4).map((tag, idx) => (
                    <span
                      key={idx}
                      className="inline-flex items-center gap-1 text-xs font-medium text-stone-600 bg-stone-100 px-2.5 py-1 rounded-lg"
                    >
                      <Tag className="w-3 h-3 text-stone-400" />
                      {tag}
                    </span>
                  ))}
                </div>
              </div>

              {/* Call to Action Button */}
              <div className="pt-2">
                <button
                  onClick={() => onSelectRecipe(recipe.slug)}
                  className="w-full inline-flex items-center justify-center gap-3 px-8 py-4 rounded-2xl bg-orange-500 hover:bg-orange-600 active:bg-orange-700 text-white font-heading font-bold text-lg shadow-lg shadow-orange-500/25 hover:shadow-xl hover:shadow-orange-500/35 transition-all cursor-pointer hover:-translate-y-0.5"
                >
                  <span>Start Cooking</span>
                  <ArrowRight className="w-5 h-5" />
                </button>
              </div>

            </div>

          </div>
        </div>

      </div>
    </section>
  );
};
