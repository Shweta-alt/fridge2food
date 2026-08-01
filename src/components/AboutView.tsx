import React from 'react';
import { HeartHandshake, Users, Sparkles, ShieldCheck, Flame, Leaf, ArrowRight, Utensils } from 'lucide-react';

interface AboutViewProps {
  onFindRecipesClick: () => void;
}

export const AboutView: React.FC<AboutViewProps> = ({ onFindRecipesClick }) => {
  const targetAudiences = [
    {
      title: 'Indian Families',
      subtitle: 'Ghar ka swaad for everyone',
      description: 'Quickly solve the daily dilemma of "Aaj Kya Banau?" with wholesome, traditional homestyle recipes that kids and elders love.',
      icon: '👨‍👩‍👧‍👦',
      bg: 'bg-emerald-50 border-emerald-200 text-emerald-900',
    },
    {
      title: 'Homemakers',
      subtitle: 'Kitchen champions & budget savers',
      description: 'Utilize leftover vegetables, curd, or rice creatively before they spoil, cutting down weekly grocery expense.',
      icon: '👩‍🍳',
      bg: 'bg-amber-50 border-amber-200 text-amber-900',
    },
    {
      title: 'Working Professionals',
      subtitle: 'Fast 15-minute healthy meals',
      description: 'After a long workday or between zoom meetings, cook quick protein-packed meals like Egg Bhurji or Paneer Bhurji in minutes.',
      icon: '💼',
      bg: 'bg-blue-50 border-blue-200 text-blue-900',
    },
    {
      title: 'Students & Hostelers',
      subtitle: 'Minimal cookware & ingredients',
      description: 'Master quick late-night snacks like Masala Maggi or Bread Upma with basic induction or hot plate setups.',
      icon: '🎓',
      bg: 'bg-orange-50 border-orange-200 text-orange-900',
    },
    {
      title: 'Bachelors & Beginners',
      subtitle: 'Foolproof step-by-step guides',
      description: 'No complicated culinary terms. Clear ratios, prep advice, and ingredient checklists make cooking effortless.',
      icon: '🍳',
      bg: 'bg-purple-50 border-purple-200 text-purple-900',
    },
  ];

  return (
    <div className="py-12 sm:py-16 bg-white min-h-screen">
      <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 space-y-16">
        
        {/* Mission Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <HeartHandshake className="w-4 h-4" />
            <span>Our Mission</span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
            Helping families cook delicious meals using ingredients already available at home.
          </h1>

          <p className="text-stone-600 text-base sm:text-lg font-sans leading-relaxed">
            Every day in millions of Indian kitchens, the exact same question echoes: <strong className="text-slate-800 font-semibold">"Aaj Kya Banau?"</strong> Fridge2Food was created to transform kitchen confusion into culinary joy by focusing on what you already own.
          </p>
        </div>

        {/* Core Principles Cards */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          <div className="bg-stone-50 p-6 rounded-3xl border border-stone-200 space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-emerald-100 text-emerald-700 flex items-center justify-center font-bold mx-auto sm:mx-0">
              <Leaf className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900">Zero Food Waste</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              Never let potatoes, tomatoes, or bread go stale again. We turn leftover ingredients into fresh, delicious meals.
            </p>
          </div>

          <div className="bg-stone-50 p-6 rounded-3xl border border-stone-200 space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-orange-100 text-orange-700 flex items-center justify-center font-bold mx-auto sm:mx-0">
              <Flame className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900">Authentic Taste</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              Tested homestyle recipes passed down through generations—from spicy Aloo Tamatar Sabzi to comforting Dal Khichdi.
            </p>
          </div>

          <div className="bg-stone-50 p-6 rounded-3xl border border-stone-200 space-y-3 text-center sm:text-left">
            <div className="w-12 h-12 rounded-2xl bg-blue-100 text-blue-700 flex items-center justify-center font-bold mx-auto sm:mx-0">
              <ShieldCheck className="w-6 h-6" />
            </div>
            <h3 className="font-heading font-bold text-lg text-slate-900">100% Practical</h3>
            <p className="text-stone-600 text-sm leading-relaxed">
              No fancy obscure gourmet items or rare spices. Just standard Indian kitchen staples that are always in your pantry.
            </p>
          </div>
        </div>

        {/* Target Audience Section */}
        <div className="space-y-8 pt-6">
          <div className="text-center space-y-2">
            <h2 className="font-heading font-extrabold text-2xl sm:text-3xl text-slate-900">
              Designed For Every Indian Kitchen
            </h2>
            <p className="text-stone-600 text-sm sm:text-base">
              Whether you cook for a big family or just for yourself, Fridge2Food makes daily cooking effortless.
            </p>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {targetAudiences.map((aud, idx) => (
              <div
                key={idx}
                className={`p-6 rounded-3xl border ${aud.bg} transition-all space-y-3 shadow-2xs hover:shadow-md`}
              >
                <div className="flex items-center gap-3">
                  <span className="text-3xl">{aud.icon}</span>
                  <div>
                    <h3 className="font-heading font-bold text-lg leading-tight">
                      {aud.title}
                    </h3>
                    <p className="text-xs font-semibold opacity-75">{aud.subtitle}</p>
                  </div>
                </div>
                <p className="text-xs sm:text-sm font-sans leading-relaxed opacity-90">
                  {aud.description}
                </p>
              </div>
            ))}
          </div>
        </div>

        {/* Call to Action Banner */}
        <div className="bg-gradient-to-r from-emerald-700 to-emerald-600 text-white rounded-3xl p-8 sm:p-12 text-center space-y-6 shadow-xl relative overflow-hidden">
          <div className="relative z-10 space-y-3 max-w-2xl mx-auto">
            <h3 className="font-heading font-extrabold text-2xl sm:text-4xl leading-tight">
              Ready to answer "Aaj Kya Banau?"
            </h3>
            <p className="text-emerald-100 text-sm sm:text-base font-sans">
              Start selecting your available ingredients now and discover instant Indian recipes.
            </p>
            <button
              onClick={onFindRecipesClick}
              className="inline-flex items-center gap-2 px-8 py-3.5 rounded-2xl bg-white text-emerald-800 font-heading font-bold text-base shadow-lg hover:bg-emerald-50 transition-all cursor-pointer"
            >
              <span>Try Mere Paas Kya Hai</span>
              <ArrowRight className="w-5 h-5 text-emerald-600" />
            </button>
          </div>
        </div>

      </div>
    </div>
  );
};
