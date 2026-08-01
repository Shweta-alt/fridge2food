import React from 'react';
import { Clock, Flame, Users, ChefHat, ArrowRight, CheckCircle2, AlertCircle } from 'lucide-react';
import { Recipe } from '../types';
import { INGREDIENTS } from '../data/ingredients';

interface RecipeCardProps {
  recipe: Recipe;
  selectedIngredientIds?: string[];
  missingIngredientIds?: string[];
  onClick: () => void;
}

export const RecipeCard: React.FC<RecipeCardProps> = ({
  recipe,
  selectedIngredientIds = [],
  missingIngredientIds = [],
  onClick,
}) => {
  const totalTime = recipe.prepTimeMinutes + recipe.cookTimeMinutes;

  // Helper to map ingredient id to name
  const getIngredientName = (id: string) => {
    const found = INGREDIENTS.find((i) => i.id === id);
    return found ? `${found.name} (${found.emoji})` : id;
  };

  return (
    <div
      onClick={onClick}
      className="group bg-white rounded-3xl overflow-hidden border border-stone-200/90 shadow-sm hover:shadow-xl hover:border-emerald-200 transition-all duration-300 flex flex-col h-full cursor-pointer hover:-translate-y-1"
    >
      {/* Image Banner Container */}
      <div className="relative h-48 sm:h-52 w-full overflow-hidden bg-stone-100">
        <img
          src={recipe.image}
          alt={recipe.title}
          loading="lazy"
          referrerPolicy="no-referrer"
          onError={(e) => {
            // Fallback cleanly to placeholder background if image fails
            (e.target as HTMLElement).style.display = 'none';
          }}
          className="w-full h-full object-cover group-hover:scale-105 transition-transform duration-500"
        />
        <div className="absolute inset-0 bg-gradient-to-t from-slate-900/60 via-slate-900/10 to-transparent" />

        {/* Category Badge */}
        <div className="absolute top-3 right-3 bg-white/90 backdrop-blur-md text-slate-800 text-xs font-bold px-3 py-1 rounded-full shadow-sm">
          {recipe.category}
        </div>

        {/* Recipe Title over Gradient */}
        <div className="absolute bottom-3 left-4 right-4 text-white">
          <p className="text-xs font-medium text-emerald-300 font-sans tracking-wide">
            {recipe.hindiName}
          </p>
          <h3 className="font-heading font-extrabold text-lg sm:text-xl leading-tight drop-shadow-xs">
            {recipe.title}
          </h3>
        </div>
      </div>

      {/* Card Body */}
      <div className="p-5 flex-1 flex flex-col justify-between space-y-4">
        
        {/* Description */}
        <p className="text-stone-600 text-xs sm:text-sm line-clamp-2 leading-relaxed">
          {recipe.description}
        </p>

        {/* Quick Metrics */}
        <div className="flex items-center justify-between text-xs text-stone-500 pt-2 border-t border-stone-100 font-medium">
          <div className="flex items-center gap-1">
            <Clock className="w-3.5 h-3.5 text-emerald-600" />
            <span>{totalTime} mins</span>
          </div>

          <div className="flex items-center gap-1">
            <Flame className="w-3.5 h-3.5 text-orange-500" />
            <span>{recipe.difficulty}</span>
          </div>

          <div className="flex items-center gap-1">
            <Users className="w-3.5 h-3.5 text-blue-500" />
            <span>{recipe.servings} Servings</span>
          </div>
        </div>

        {/* Matching / Missing Ingredients Pills */}
        {selectedIngredientIds.length > 0 && (
          <div className="space-y-1.5 pt-1 text-[11px]">
            {/* Required ingredients count */}
            <div className="flex flex-wrap gap-1">
              {recipe.requiredIngredientIds.map((id) => {
                const isSelected = selectedIngredientIds.includes(id);
                return (
                  <span
                    key={id}
                    className={`px-2 py-0.5 rounded-md font-medium inline-flex items-center gap-1 ${
                      isSelected
                        ? 'bg-emerald-100 text-emerald-800 border border-emerald-200'
                        : 'bg-stone-100 text-stone-500 border border-stone-200'
                    }`}
                  >
                    {isSelected ? (
                      <CheckCircle2 className="w-3 h-3 text-emerald-600 shrink-0" />
                    ) : (
                      <AlertCircle className="w-3 h-3 text-amber-500 shrink-0" />
                    )}
                    {getIngredientName(id)}
                  </span>
                );
              })}
            </div>
          </div>
        )}

        {/* Action Link */}
        <div className="pt-2 flex items-center justify-between text-emerald-600 font-heading font-bold text-sm group-hover:text-emerald-700">
          <span>View Step-by-Step Recipe</span>
          <ArrowRight className="w-4 h-4 group-hover:translate-x-1 transition-transform" />
        </div>

      </div>
    </div>
  );
};
