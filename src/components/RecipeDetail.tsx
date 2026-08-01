import React, { useState } from 'react';
import { 
  ArrowLeft, Clock, Flame, Users, ChefHat, CheckSquare, Square, 
  Sparkles, Lightbulb, Heart, Share2, Printer, Check, Plus, Minus,
  Utensils, BookOpen, AlertCircle
} from 'lucide-react';
import { Recipe } from '../types';
import { RECIPES } from '../data/recipes';
import { RecipeCard } from './RecipeCard';

interface RecipeDetailProps {
  recipe: Recipe;
  onBack: () => void;
  onSelectRecipe: (slug: string) => void;
}

export const RecipeDetail: React.FC<RecipeDetailProps> = ({
  recipe,
  onBack,
  onSelectRecipe,
}) => {
  const [servingsMultiplier, setServingsMultiplier] = useState<number>(recipe.servings);
  const [checkedIngredients, setCheckedIngredients] = useState<Record<number, boolean>>({});
  const [completedSteps, setCompletedSteps] = useState<Record<number, boolean>>({});
  const [copiedLink, setCopiedLink] = useState(false);

  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  // Scale ingredient amounts if number format detected
  const scaleAmount = (amountStr: string) => {
    if (servingsMultiplier === recipe.servings) return amountStr;
    const ratio = servingsMultiplier / recipe.servings;

    // Replace numbers in string with scaled equivalent
    return amountStr.replace(/(\d+(\.\d+)?)/g, (match) => {
      const num = parseFloat(match);
      const scaled = num * ratio;
      // Round neatly
      return Number.isInteger(scaled) ? scaled.toString() : scaled.toFixed(1);
    });
  };

  const toggleIngredientCheck = (index: number) => {
    setCheckedIngredients((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const toggleStepCheck = (index: number) => {
    setCompletedSteps((prev) => ({ ...prev, [index]: !prev[index] }));
  };

  const handleShare = () => {
    navigator.clipboard.writeText(window.location.href);
    setCopiedLink(true);
    setTimeout(() => setCopiedLink(false), 2000);
  };

  const handlePrint = () => {
    window.print();
  };

  // Related recipes in same category or matching ingredients
  const relatedRecipes = RECIPES.filter((r) => r.id !== recipe.id).slice(0, 3);

  return (
    <article className="py-8 sm:py-12 bg-white min-h-screen">
      <div className="max-w-5xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Navigation / Actions Bar */}
        <div className="flex items-center justify-between gap-4">
          <button
            onClick={onBack}
            className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-semibold text-sm transition-colors cursor-pointer"
          >
            <ArrowLeft className="w-4 h-4" />
            <span>Back to Recipes</span>
          </button>

          <div className="flex items-center gap-2">
            <button
              onClick={handleShare}
              className="inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium text-xs sm:text-sm transition-colors cursor-pointer"
              title="Share Recipe"
            >
              {copiedLink ? <Check className="w-4 h-4 text-emerald-600" /> : <Share2 className="w-4 h-4" />}
              <span>{copiedLink ? 'Link Copied!' : 'Share'}</span>
            </button>

            <button
              onClick={handlePrint}
              className="hidden sm:inline-flex items-center gap-1.5 px-3.5 py-2 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium text-xs sm:text-sm transition-colors cursor-pointer"
              title="Print Recipe"
            >
              <Printer className="w-4 h-4" />
              <span>Print</span>
            </button>
          </div>
        </div>

        {/* Recipe Title & Header */}
        <div className="space-y-3">
          <div className="flex flex-wrap items-center gap-2 text-xs sm:text-sm">
            <span className="px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 font-bold uppercase tracking-wider">
              {recipe.category}
            </span>
            <span className="text-stone-400">•</span>
            <span className="text-emerald-700 font-heading font-semibold text-base">
              {recipe.hindiName}
            </span>
          </div>

          <h1 className="font-heading font-extrabold text-3xl sm:text-5xl text-slate-900 tracking-tight leading-tight">
            {recipe.title}
          </h1>

          <p className="text-stone-600 text-base sm:text-lg font-sans max-w-3xl leading-relaxed">
            {recipe.description}
          </p>
        </div>

        {/* Hero Banner Image & Quick Stats Grid */}
        <div className="space-y-6">
          <div className="relative h-64 sm:h-96 rounded-3xl overflow-hidden shadow-lg border border-stone-200">
            <img
              src={recipe.image}
              alt={recipe.title}
              referrerPolicy="no-referrer"
              className="w-full h-full object-cover"
            />
            <div className="absolute inset-0 bg-gradient-to-t from-slate-950/40 via-transparent to-transparent" />
          </div>

          {/* Quick Stats Grid */}
          <div className="grid grid-cols-2 sm:grid-cols-4 gap-4 bg-stone-50 p-5 rounded-2xl border border-stone-200/80">
            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-emerald-100 text-emerald-700 flex items-center justify-center">
                <Clock className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-stone-500 font-medium">Total Time</p>
                <p className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                  {totalTime} Mins
                </p>
                <p className="text-[10px] text-stone-400">Prep {recipe.prepTimeMinutes}m • Cook {recipe.cookTimeMinutes}m</p>
              </div>
            </div>

            <div className="flex items-center gap-3">
              <div className="w-10 h-10 rounded-xl bg-orange-100 text-orange-700 flex items-center justify-center">
                <Flame className="w-5 h-5" />
              </div>
              <div>
                <p className="text-xs text-stone-500 font-medium">Difficulty</p>
                <p className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                  {recipe.difficulty}
                </p>
                <p className="text-[10px] text-stone-400">Easy Home Cooking</p>
              </div>
            </div>

            <div className="flex items-center gap-3 col-span-2 sm:col-span-2">
              <div className="w-10 h-10 rounded-xl bg-blue-100 text-blue-700 flex items-center justify-center">
                <Users className="w-5 h-5" />
              </div>
              <div className="flex-1 flex items-center justify-between">
                <div>
                  <p className="text-xs text-stone-500 font-medium">Servings</p>
                  <p className="font-heading font-bold text-slate-900 text-sm sm:text-base">
                    {servingsMultiplier} People
                  </p>
                </div>
                {/* Servings Adjuster */}
                <div className="flex items-center gap-1.5 bg-white p-1 rounded-xl border border-stone-200">
                  <button
                    onClick={() => setServingsMultiplier(Math.max(1, servingsMultiplier - 1))}
                    className="w-7 h-7 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-800 flex items-center justify-center font-bold text-sm"
                    aria-label="Decrease Servings"
                  >
                    <Minus className="w-3.5 h-3.5" />
                  </button>
                  <span className="w-6 text-center font-bold text-xs">{servingsMultiplier}</span>
                  <button
                    onClick={() => setServingsMultiplier(servingsMultiplier + 1)}
                    className="w-7 h-7 rounded-lg bg-stone-100 hover:bg-stone-200 text-slate-800 flex items-center justify-center font-bold text-sm"
                    aria-label="Increase Servings"
                  >
                    <Plus className="w-3.5 h-3.5" />
                  </button>
                </div>
              </div>
            </div>
          </div>
        </div>

        {/* Main Content Layout: Left = Ingredients & Nutrition, Right = Instructions & Tips */}
        <div className="grid grid-cols-1 lg:grid-cols-12 gap-8 pt-4">
          
          {/* Left Column (Ingredients & Nutrition) */}
          <div className="lg:col-span-5 space-y-8">
            
            {/* Ingredients Checklist */}
            <div className="bg-stone-50/80 p-6 rounded-3xl border border-stone-200/90 space-y-4">
              <div className="flex items-center justify-between border-b border-stone-200/80 pb-3">
                <h2 className="font-heading font-bold text-xl text-slate-900 flex items-center gap-2">
                  <Utensils className="w-5 h-5 text-emerald-600" />
                  <span>Ingredients Needed</span>
                </h2>
                <span className="text-xs text-stone-500 font-medium">
                  Scaled for {servingsMultiplier} {servingsMultiplier === 1 ? 'person' : 'people'}
                </span>
              </div>

              <p className="text-xs text-stone-500 italic">
                Tap items to check them off as you prepare your station:
              </p>

              <ul className="space-y-2.5">
                {recipe.fullIngredientsList.map((ing, idx) => {
                  const isChecked = checkedIngredients[idx];

                  return (
                    <li
                      key={idx}
                      onClick={() => toggleIngredientCheck(idx)}
                      className={`p-3 rounded-2xl border transition-all flex items-start gap-3 cursor-pointer ${
                        isChecked
                          ? 'bg-emerald-50/60 border-emerald-300 text-stone-400 line-through'
                          : 'bg-white border-stone-200/80 text-slate-800 hover:border-emerald-300'
                      }`}
                    >
                      <button className="mt-0.5 text-emerald-600 focus:outline-none">
                        {isChecked ? (
                          <CheckSquare className="w-5 h-5" />
                        ) : (
                          <Square className="w-5 h-5 text-stone-400" />
                        )}
                      </button>

                      <div className="flex-1 text-sm">
                        <span className="font-bold text-slate-900">
                          {scaleAmount(ing.amount)}
                        </span>{' '}
                        <span>{ing.item}</span>
                        {ing.isPantryStaple && (
                          <span className="ml-2 text-[10px] font-semibold px-2 py-0.5 rounded-full bg-stone-100 text-stone-600 border border-stone-200">
                            Pantry Staple
                          </span>
                        )}
                      </div>
                    </li>
                  );
                })}
              </ul>
            </div>

            {/* Nutrition Information */}
            <div className="bg-emerald-950 text-emerald-50 p-6 rounded-3xl space-y-4 shadow-md">
              <div className="flex items-center justify-between border-b border-emerald-800 pb-3">
                <h3 className="font-heading font-bold text-lg flex items-center gap-2">
                  <Sparkles className="w-4 h-4 text-emerald-400" />
                  <span>Nutrition Facts (Approx per serving)</span>
                </h3>
              </div>

              <div className="grid grid-cols-2 gap-3 text-center">
                <div className="bg-emerald-900/60 p-3 rounded-2xl border border-emerald-800">
                  <p className="text-xs text-emerald-300 uppercase font-semibold">Calories</p>
                  <p className="font-heading font-extrabold text-2xl text-white mt-1">
                    {recipe.nutrition.calories} <span className="text-xs font-normal text-emerald-300">kcal</span>
                  </p>
                </div>

                <div className="bg-emerald-900/60 p-3 rounded-2xl border border-emerald-800">
                  <p className="text-xs text-emerald-300 uppercase font-semibold">Protein</p>
                  <p className="font-heading font-extrabold text-2xl text-emerald-200 mt-1">
                    {recipe.nutrition.protein}
                  </p>
                </div>

                <div className="bg-emerald-900/60 p-3 rounded-2xl border border-emerald-800">
                  <p className="text-xs text-emerald-300 uppercase font-semibold">Carbs</p>
                  <p className="font-heading font-extrabold text-xl text-white mt-1">
                    {recipe.nutrition.carbs}
                  </p>
                </div>

                <div className="bg-emerald-900/60 p-3 rounded-2xl border border-emerald-800">
                  <p className="text-xs text-emerald-300 uppercase font-semibold">Fat</p>
                  <p className="font-heading font-extrabold text-xl text-white mt-1">
                    {recipe.nutrition.fat}
                  </p>
                </div>
              </div>
            </div>

          </div>

          {/* Right Column (Step-by-Step Instructions & Pro Tips) */}
          <div className="lg:col-span-7 space-y-8">
            
            {/* Instructions */}
            <div className="space-y-6">
              <div className="flex items-center justify-between border-b border-stone-200 pb-3">
                <h2 className="font-heading font-bold text-2xl text-slate-900 flex items-center gap-2">
                  <BookOpen className="w-6 h-6 text-emerald-600" />
                  <span>Step-by-Step Cooking Guide</span>
                </h2>
                <span className="text-xs font-medium text-stone-500">
                  {Object.keys(completedSteps).filter((k) => completedSteps[Number(k)]).length} / {recipe.steps.length} completed
                </span>
              </div>

              <div className="space-y-4">
                {recipe.steps.map((step, idx) => {
                  const isDone = completedSteps[idx];

                  return (
                    <div
                      key={idx}
                      onClick={() => toggleStepCheck(idx)}
                      className={`p-5 rounded-2xl border transition-all cursor-pointer flex gap-4 ${
                        isDone
                          ? 'bg-stone-50 border-stone-200 text-stone-400'
                          : 'bg-white border-stone-200/90 hover:border-emerald-300 shadow-2xs'
                      }`}
                    >
                      <div className={`w-8 h-8 rounded-full flex items-center justify-center font-heading font-bold text-sm shrink-0 transition-colors ${
                        isDone
                          ? 'bg-emerald-600 text-white'
                          : 'bg-emerald-100 text-emerald-800'
                      }`}>
                        {idx + 1}
                      </div>

                      <div className="flex-1 space-y-1">
                        <p className={`text-base font-sans leading-relaxed ${isDone ? 'line-through text-stone-400' : 'text-slate-800 font-medium'}`}>
                          {step}
                        </p>
                      </div>
                    </div>
                  );
                })}
              </div>
            </div>

            {/* Chef Tips */}
            {recipe.tips && recipe.tips.length > 0 && (
              <div className="bg-amber-50/80 p-6 rounded-3xl border border-amber-200/80 space-y-3">
                <h3 className="font-heading font-bold text-lg text-amber-900 flex items-center gap-2">
                  <Lightbulb className="w-5 h-5 text-amber-600" />
                  <span>Pro Chef Tips</span>
                </h3>

                <ul className="space-y-2">
                  {recipe.tips.map((tip, idx) => (
                    <li key={idx} className="flex items-start gap-2 text-sm text-amber-950 font-medium">
                      <span className="text-amber-600 font-bold">•</span>
                      <span>{tip}</span>
                    </li>
                  ))}
                </ul>
              </div>
            )}

          </div>

        </div>

        {/* Related Recipes Section */}
        <div className="pt-12 border-t border-stone-200 space-y-6">
          <div className="flex items-center justify-between">
            <h3 className="font-heading font-bold text-2xl text-slate-900">
              You Might Also Like
            </h3>
            <button
              onClick={onBack}
              className="text-emerald-600 font-semibold text-sm hover:underline"
            >
              View All Recipes
            </button>
          </div>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
            {relatedRecipes.map((rel) => (
              <RecipeCard
                key={rel.id}
                recipe={rel}
                onClick={() => onSelectRecipe(rel.slug)}
              />
            ))}
          </div>
        </div>

      </div>
    </article>
  );
};
