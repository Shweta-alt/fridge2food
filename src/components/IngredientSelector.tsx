import React, { useState, useMemo } from 'react';
import { motion, AnimatePresence } from 'motion/react';
import { Sparkles, Check, CheckCheck, RotateCcw, Utensils, Search, AlertCircle, ChevronRight, Filter } from 'lucide-react';
import { INGREDIENTS } from '../data/ingredients';
import { RECIPES } from '../data/recipes';
import { RecipeCard } from './RecipeCard';
import { Recipe } from '../types';

interface IngredientSelectorProps {
  onSelectRecipe: (slug: string) => void;
  targetRef?: React.RefObject<HTMLDivElement | null>;
  initialSelectedIds?: string[];
}

export const IngredientSelector: React.FC<IngredientSelectorProps> = ({
  onSelectRecipe,
  targetRef,
  initialSelectedIds = ['potato', 'onion', 'tomato'],
}) => {
  const [selectedIngredientIds, setSelectedIngredientIds] = useState<string[]>(initialSelectedIds);
  const [hasSuggested, setHasSuggested] = useState<boolean>(true);
  const [activeCategoryFilter, setActiveCategoryFilter] = useState<string>('All');

  // Toggle selection
  const toggleIngredient = (id: string) => {
    if (selectedIngredientIds.includes(id)) {
      setSelectedIngredientIds(selectedIngredientIds.filter((item) => item !== id));
    } else {
      setSelectedIngredientIds([...selectedIngredientIds, id]);
    }
  };

  const handleSelectAll = () => {
    setSelectedIngredientIds(INGREDIENTS.map((i) => i.id));
  };

  const handleClearAll = () => {
    setSelectedIngredientIds([]);
    setHasSuggested(false);
  };

  const handleSuggestClick = () => {
    setHasSuggested(true);
    // Smooth scroll down to recipes result
    const resultsElement = document.getElementById('suggested-recipes-results');
    if (resultsElement) {
      resultsElement.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Filter recipes based on selected ingredients
  const matchedRecipesWithScore = useMemo(() => {
    if (selectedIngredientIds.length === 0) {
      return [];
    }

    return RECIPES.map((recipe) => {
      const required = recipe.requiredIngredientIds;
      const matchedRequired = required.filter((id) => selectedIngredientIds.includes(id));
      const matchRatio = matchedRequired.length / required.length;
      
      const missingIngredientIds = required.filter((id) => !selectedIngredientIds.includes(id));

      return {
        recipe,
        matchRatio,
        matchedCount: matchedRequired.length,
        requiredCount: required.length,
        missingIngredientIds,
        isExactMatch: matchRatio === 1,
      };
    })
      .filter((item) => item.matchedCount > 0) // At least 1 ingredient match
      .sort((a, b) => {
        if (b.matchRatio !== a.matchRatio) return b.matchRatio - a.matchRatio;
        return a.recipe.prepTimeMinutes + a.recipe.cookTimeMinutes - (b.recipe.prepTimeMinutes + b.recipe.cookTimeMinutes);
      });
  }, [selectedIngredientIds]);

  // Category filtering on matched results
  const filteredSuggestedRecipes = useMemo(() => {
    if (activeCategoryFilter === 'All') return matchedRecipesWithScore;
    return matchedRecipesWithScore.filter((item) => item.recipe.category === activeCategoryFilter);
  }, [matchedRecipesWithScore, activeCategoryFilter]);

  return (
    <section ref={targetRef} id="mere-paas-kya-hai" className="py-12 sm:py-20 bg-stone-50/60 border-b border-stone-200">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8">
        
        {/* Section Header */}
        <div className="text-center max-w-3xl mx-auto space-y-4 mb-10">
          <div className="inline-flex items-center gap-2 px-3.5 py-1.5 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <Utensils className="w-3.5 h-3.5" />
            <span>Smart Ingredient Matcher</span>
          </div>
          <h2 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Mere Paas Kya Hai?
          </h2>
          <p className="text-stone-600 text-base sm:text-lg font-sans">
            Tap the ingredients available in your kitchen right now. We'll show you exactly what delicious Indian dishes you can make!
          </p>
        </div>

        {/* Control Toolbar */}
        <div className="bg-white rounded-3xl p-6 sm:p-8 border border-stone-200/80 shadow-md max-w-5xl mx-auto mb-12">
          
          <div className="flex flex-col sm:flex-row items-center justify-between gap-4 mb-6 pb-4 border-b border-stone-100">
            <div className="flex items-center gap-2">
              <span className="font-heading font-bold text-slate-900 text-lg">
                Available Ingredients
              </span>
              <span className="text-xs font-semibold px-2.5 py-0.5 rounded-full bg-emerald-100 text-emerald-800">
                {selectedIngredientIds.length} / {INGREDIENTS.length} Selected
              </span>
            </div>

            <div className="flex items-center gap-3 text-xs sm:text-sm">
              <button
                onClick={handleSelectAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium transition-colors cursor-pointer"
              >
                <CheckCheck className="w-4 h-4 text-emerald-600" />
                <span>Select All</span>
              </button>
              <button
                onClick={handleClearAll}
                className="inline-flex items-center gap-1.5 px-3 py-1.5 rounded-xl bg-stone-100 hover:bg-stone-200 text-stone-700 font-medium transition-colors cursor-pointer"
              >
                <RotateCcw className="w-3.5 h-3.5 text-stone-500" />
                <span>Clear</span>
              </button>
            </div>
          </div>

          {/* Ingredient Grid (Exactly the 10 ingredients) */}
          <div className="grid grid-cols-2 sm:grid-cols-3 md:grid-cols-5 gap-3 sm:gap-4 mb-8">
            {INGREDIENTS.map((ingredient) => {
              const isSelected = selectedIngredientIds.includes(ingredient.id);

              return (
                <button
                  key={ingredient.id}
                  onClick={() => toggleIngredient(ingredient.id)}
                  className={`relative p-4 rounded-2xl border-2 text-left transition-all duration-200 flex flex-col justify-between h-28 sm:h-32 group cursor-pointer ${
                    isSelected
                      ? 'bg-emerald-50/90 border-emerald-600 shadow-sm ring-2 ring-emerald-600/20'
                      : 'bg-white border-stone-200 hover:border-stone-300 hover:bg-stone-50/80'
                  }`}
                >
                  {/* Selected Badge */}
                  <div className="flex items-center justify-between w-full">
                    <span className="text-2xl sm:text-3xl group-hover:scale-110 transition-transform">
                      {ingredient.emoji}
                    </span>
                    <div
                      className={`w-6 h-6 rounded-full flex items-center justify-center transition-all ${
                        isSelected
                          ? 'bg-emerald-600 text-white scale-100'
                          : 'bg-stone-100 text-stone-400 scale-90 opacity-60 group-hover:opacity-100'
                      }`}
                    >
                      <Check className="w-3.5 h-3.5 stroke-[3]" />
                    </div>
                  </div>

                  {/* Name */}
                  <div>
                    <p className={`font-heading font-bold text-sm sm:text-base leading-tight ${
                      isSelected ? 'text-emerald-900' : 'text-slate-800'
                    }`}>
                      {ingredient.name}
                    </p>
                    <p className="text-xs text-stone-500 font-sans font-medium">
                      ({ingredient.hindiName})
                    </p>
                  </div>
                </button>
              );
            })}
          </div>

          {/* Action Button: Suggest Recipes */}
          <div className="flex flex-col sm:flex-row items-center justify-center gap-4 pt-2">
            <button
              onClick={handleSuggestClick}
              disabled={selectedIngredientIds.length === 0}
              className={`w-full sm:w-auto inline-flex items-center justify-center gap-3 px-10 py-4 rounded-2xl font-heading font-bold text-lg shadow-lg transition-all cursor-pointer ${
                selectedIngredientIds.length > 0
                  ? 'bg-emerald-600 hover:bg-emerald-700 text-white shadow-emerald-600/25 hover:shadow-xl hover:shadow-emerald-600/35 hover:-translate-y-0.5'
                  : 'bg-stone-200 text-stone-400 cursor-not-allowed'
              }`}
            >
              <Sparkles className="w-5 h-5 text-emerald-200" />
              <span>Suggest Recipes ({matchedRecipesWithScore.length} Found)</span>
              <ChevronRight className="w-5 h-5" />
            </button>
          </div>

        </div>

        {/* Results Section */}
        <div id="suggested-recipes-results" className="scroll-mt-24">
          {hasSuggested && (
            <div className="space-y-6">
              
              {/* Category Filter Pills for matched results */}
              {matchedRecipesWithScore.length > 0 && (
                <div className="flex flex-wrap items-center justify-between gap-4 bg-white p-4 rounded-2xl border border-stone-200 shadow-xs">
                  <div className="flex items-center gap-2 text-stone-700 font-semibold text-sm">
                    <Filter className="w-4 h-4 text-emerald-600" />
                    <span>Filter Matches ({matchedRecipesWithScore.length} total):</span>
                  </div>

                  <div className="flex flex-wrap gap-2">
                    {['All', 'Breakfast', 'Lunch', 'Dinner', 'Quick Meals', 'Snacks'].map((cat) => (
                      <button
                        key={cat}
                        onClick={() => setActiveCategoryFilter(cat)}
                        className={`px-3 py-1.5 rounded-full text-xs font-medium transition-all ${
                          activeCategoryFilter === cat
                            ? 'bg-emerald-600 text-white font-semibold shadow-xs'
                            : 'bg-stone-100 hover:bg-stone-200 text-stone-600'
                        }`}
                      >
                        {cat}
                      </button>
                    ))}
                  </div>
                </div>
              )}

              {/* Grid of Matched Recipes */}
              {filteredSuggestedRecipes.length > 0 ? (
                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {filteredSuggestedRecipes.map(({ recipe, matchRatio, matchedCount, requiredCount, missingIngredientIds, isExactMatch }) => (
                    <div key={recipe.id} className="relative group">
                      
                      {/* Match ratio badge */}
                      <div className="absolute top-3 left-3 z-20">
                        {isExactMatch ? (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-emerald-600 text-white text-xs font-bold shadow-md">
                            <Sparkles className="w-3 h-3 text-amber-300" />
                            100% Match ({matchedCount}/{requiredCount})
                          </span>
                        ) : (
                          <span className="inline-flex items-center gap-1 px-3 py-1 rounded-full bg-amber-500 text-white text-xs font-bold shadow-md">
                            Partial Match ({matchedCount}/{requiredCount})
                          </span>
                        )}
                      </div>

                      <RecipeCard
                        recipe={recipe}
                        selectedIngredientIds={selectedIngredientIds}
                        missingIngredientIds={missingIngredientIds}
                        onClick={() => onSelectRecipe(recipe.slug)}
                      />
                    </div>
                  ))}
                </div>
              ) : (
                <div className="text-center bg-white rounded-3xl p-12 border border-stone-200 shadow-sm space-y-4 max-w-xl mx-auto">
                  <div className="w-16 h-16 rounded-full bg-amber-50 text-amber-600 flex items-center justify-center mx-auto">
                    <AlertCircle className="w-8 h-8" />
                  </div>
                  <h3 className="font-heading font-bold text-xl text-slate-900">
                    {selectedIngredientIds.length === 0
                      ? 'Please select at least 1 ingredient'
                      : 'No exact recipe matches found'}
                  </h3>
                  <p className="text-stone-600 text-sm font-sans">
                    {selectedIngredientIds.length === 0
                      ? 'Select ingredients above to see matching Indian recipes you can cook instantly.'
                      : 'Try selecting additional ingredients like Potato, Onion, Tomato, Rice or Egg to discover delicious dishes!'}
                  </p>
                  <button
                    onClick={handleSelectAll}
                    className="inline-flex items-center gap-2 px-6 py-2.5 rounded-xl bg-emerald-600 text-white text-sm font-semibold hover:bg-emerald-700 transition-colors"
                  >
                    Select All 10 Ingredients
                  </button>
                </div>
              )}

            </div>
          )}
        </div>

      </div>
    </section>
  );
};
