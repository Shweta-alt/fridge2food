import React, { useState, useMemo } from 'react';
import { Search, Filter, ChefHat, Sparkles } from 'lucide-react';
import { CategoryType } from '../types';
import { RECIPES } from '../data/recipes';
import { RecipeCard } from './RecipeCard';

interface CategoriesViewProps {
  onSelectRecipe: (slug: string) => void;
  initialCategory?: CategoryType | 'All';
  initialSearchQuery?: string;
}

export const CategoriesView: React.FC<CategoriesViewProps> = ({
  onSelectRecipe,
  initialCategory = 'All',
  initialSearchQuery = '',
}) => {
  const [selectedCategory, setSelectedCategory] = useState<CategoryType | 'All'>(initialCategory);
  const [searchQuery, setSearchQuery] = useState<string>(initialSearchQuery);
  const [selectedDifficulty, setSelectedDifficulty] = useState<string>('All');

  const categories: (CategoryType | 'All')[] = ['All', 'Breakfast', 'Lunch', 'Dinner', 'Quick Meals', 'Snacks'];

  const filteredRecipes = useMemo(() => {
    return RECIPES.filter((recipe) => {
      // Category filter
      if (selectedCategory !== 'All' && recipe.category !== selectedCategory) {
        return false;
      }
      // Difficulty filter
      if (selectedDifficulty !== 'All' && recipe.difficulty !== selectedDifficulty) {
        return false;
      }
      // Search query filter (matches title, hindiName, description, tags, or ingredients)
      if (searchQuery.trim()) {
        const q = searchQuery.toLowerCase();
        const matchesTitle = recipe.title.toLowerCase().includes(q);
        const matchesHindi = recipe.hindiName.toLowerCase().includes(q);
        const matchesDesc = recipe.description.toLowerCase().includes(q);
        const matchesTags = recipe.tags.some((t) => t.toLowerCase().includes(q));
        const matchesIngredients = recipe.fullIngredientsList.some((i) => i.item.toLowerCase().includes(q));
        return matchesTitle || matchesHindi || matchesDesc || matchesTags || matchesIngredients;
      }

      return true;
    });
  }, [selectedCategory, selectedDifficulty, searchQuery]);

  return (
    <div className="py-12 bg-stone-50/50 min-h-screen">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        {/* Header */}
        <div className="text-center max-w-2xl mx-auto space-y-3">
          <div className="inline-flex items-center gap-2 px-3.5 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
            <ChefHat className="w-3.5 h-3.5" />
            <span>Recipe Catalog</span>
          </div>
          <h1 className="font-heading font-extrabold text-3xl sm:text-4xl text-slate-900 tracking-tight">
            Explore Indian Recipes
          </h1>
          <p className="text-stone-600 text-sm sm:text-base font-sans">
            Search by dish name, meal time category, or cooking difficulty.
          </p>
        </div>

        {/* Search & Filter Controls */}
        <div className="bg-white p-6 rounded-3xl border border-stone-200/80 shadow-sm space-y-5">
          
          {/* Search Input Bar */}
          <div className="relative max-w-2xl mx-auto">
            <Search className="w-5 h-5 text-stone-400 absolute left-4 top-1/2 -translate-y-1/2" />
            <input
              type="text"
              value={searchQuery}
              onChange={(e) => setSearchQuery(e.target.value)}
              placeholder="Search by recipe name (e.g. Jeera Aloo, Paneer Bhurji, Maggi)..."
              className="w-full pl-12 pr-4 py-3.5 rounded-2xl bg-stone-50 border border-stone-200 focus:outline-none focus:ring-2 focus:ring-emerald-500 focus:bg-white text-sm sm:text-base transition-all"
            />
            {searchQuery && (
              <button
                onClick={() => setSearchQuery('')}
                className="absolute right-4 top-1/2 -translate-y-1/2 text-xs font-semibold text-stone-400 hover:text-stone-600"
              >
                Clear
              </button>
            )}
          </div>

          {/* Category Tabs */}
          <div className="flex flex-wrap items-center justify-center gap-2 pt-2">
            {categories.map((cat) => (
              <button
                key={cat}
                onClick={() => setSelectedCategory(cat)}
                className={`px-4 py-2 rounded-2xl text-xs sm:text-sm font-semibold transition-all cursor-pointer ${
                  selectedCategory === cat
                    ? 'bg-emerald-600 text-white shadow-md shadow-emerald-600/20'
                    : 'bg-stone-100 hover:bg-stone-200 text-stone-700'
                }`}
              >
                {cat}
              </button>
            ))}
          </div>

          {/* Difficulty Dropdown / Pills */}
          <div className="flex items-center justify-center gap-3 text-xs text-stone-500 pt-2 border-t border-stone-100">
            <span className="font-semibold text-stone-700">Difficulty:</span>
            {['All', 'Easy', 'Medium', 'Hard'].map((diff) => (
              <button
                key={diff}
                onClick={() => setSelectedDifficulty(diff)}
                className={`px-2.5 py-1 rounded-lg font-medium transition-colors ${
                  selectedDifficulty === diff
                    ? 'bg-emerald-100 text-emerald-800 font-bold'
                    : 'text-stone-500 hover:text-stone-800'
                }`}
              >
                {diff}
              </button>
            ))}
          </div>

        </div>

        {/* Recipe Grid Results */}
        <div>
          <div className="flex items-center justify-between mb-4 px-2">
            <p className="text-xs sm:text-sm text-stone-500 font-medium">
              Showing <span className="font-bold text-slate-800">{filteredRecipes.length}</span> recipes
            </p>
          </div>

          {filteredRecipes.length > 0 ? (
            <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
              {filteredRecipes.map((recipe) => (
                <RecipeCard
                  key={recipe.id}
                  recipe={recipe}
                  onClick={() => onSelectRecipe(recipe.slug)}
                />
              ))}
            </div>
          ) : (
            <div className="text-center bg-white rounded-3xl p-12 border border-stone-200 shadow-xs space-y-3">
              <p className="font-heading font-bold text-lg text-slate-800">No matching recipes found</p>
              <p className="text-stone-500 text-xs sm:text-sm">Try clearing your search query or selecting a different category.</p>
              <button
                onClick={() => {
                  setSelectedCategory('All');
                  setSearchQuery('');
                  setSelectedDifficulty('All');
                }}
                className="px-5 py-2 rounded-xl bg-emerald-600 text-white text-xs font-semibold hover:bg-emerald-700 transition-colors"
              >
                Reset Filters
              </button>
            </div>
          )}
        </div>

      </div>
    </div>
  );
};
