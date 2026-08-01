import React, { useState, useEffect, useRef } from 'react';
import { Navbar } from './components/Navbar';
import { Hero } from './components/Hero';
import { TodayRecommendation } from './components/TodayRecommendation';
import { IngredientSelector } from './components/IngredientSelector';
import { RecipeCard } from './components/RecipeCard';
import { RecipeDetail } from './components/RecipeDetail';
import { CategoriesView } from './components/CategoriesView';
import { AboutView } from './components/AboutView';
import { ContactView } from './components/ContactView';
import { LegalView } from './components/LegalView';
import { Footer } from './components/Footer';
import { SEO } from './components/SEO';
import { PageView, RouteState, CategoryType } from './types';
import { RECIPES } from './data/recipes';
import { ChefHat, Sparkles, ArrowRight } from 'lucide-react';

export default function App() {
  const [routeState, setRouteState] = useState<RouteState>({
    view: 'home',
  });

  const ingredientSectionRef = useRef<HTMLDivElement>(null);

  // Parse initial hash route on page load (e.g., #/recipe/jeera-aloo or #/category/breakfast)
  useEffect(() => {
    const handleHashChange = () => {
      const hash = window.location.hash;
      if (hash.startsWith('#/recipe/')) {
        const slug = hash.replace('#/recipe/', '');
        const exists = RECIPES.find((r) => r.slug === slug);
        if (exists) {
          setRouteState({ view: 'recipes', recipeSlug: slug });
          return;
        }
      } else if (hash.startsWith('#/category/')) {
        const rawCat = hash.replace('#/category/', '').toLowerCase();
        let matchedCategory: CategoryType | 'All' = 'All';
        if (rawCat.includes('breakfast')) matchedCategory = 'Breakfast';
        if (rawCat.includes('lunch')) matchedCategory = 'Lunch';
        if (rawCat.includes('dinner')) matchedCategory = 'Dinner';
        if (rawCat.includes('quick')) matchedCategory = 'Quick Meals';
        if (rawCat.includes('snack')) matchedCategory = 'Snacks';
        setRouteState({ view: 'categories', categoryFilter: matchedCategory });
        return;
      } else if (hash === '#/recipes') {
        setRouteState({ view: 'recipes' });
        return;
      } else if (hash === '#/about') {
        setRouteState({ view: 'about' });
        return;
      } else if (hash === '#/contact') {
        setRouteState({ view: 'contact' });
        return;
      } else if (hash === '#/privacy') {
        setRouteState({ view: 'privacy' });
        return;
      } else if (hash === '#/terms') {
        setRouteState({ view: 'terms' });
        return;
      } else if (hash === '#/disclaimer') {
        setRouteState({ view: 'disclaimer' });
        return;
      }
    };

    handleHashChange();
    window.addEventListener('hashchange', handleHashChange);
    return () => window.removeEventListener('hashchange', handleHashChange);
  }, []);

  const handleNavigate = (view: PageView) => {
    setRouteState({ view });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleSelectRecipe = (slug: string) => {
    setRouteState({ view: 'recipes', recipeSlug: slug });
    window.scrollTo({ top: 0, behavior: 'smooth' });
  };

  const handleScrollToFindRecipes = () => {
    if (routeState.view !== 'home') {
      setRouteState({ view: 'home' });
      setTimeout(() => {
        ingredientSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
      }, 100);
    } else {
      ingredientSectionRef.current?.scrollIntoView({ behavior: 'smooth', block: 'start' });
    }
  };

  // Find active recipe if recipeSlug present
  const currentRecipe = routeState.recipeSlug
    ? RECIPES.find((r) => r.slug === routeState.recipeSlug)
    : null;

  return (
    <div className="min-h-screen flex flex-col font-sans bg-stone-50/50 text-slate-800">
      
      {/* Dynamic Title and Clean Hash URL Sync */}
      <SEO routeState={routeState} />

      {/* Sticky Header */}
      <Navbar
        currentView={routeState.view}
        onNavigate={handleNavigate}
        onFindRecipesClick={handleScrollToFindRecipes}
      />

      {/* Main Content Area */}
      <main className="flex-1">
        
        {/* VIEW: HOME */}
        {routeState.view === 'home' && (
          <div className="space-y-0">
            <Hero
              onFindRecipesClick={handleScrollToFindRecipes}
              onBrowseRecipesClick={() => handleNavigate('recipes')}
            />

            {/* 🔥 Today's Recommendation Banner */}
            <TodayRecommendation onSelectRecipe={handleSelectRecipe} />

            {/* Feature: Mere Paas Kya Hai? */}
            <IngredientSelector
              targetRef={ingredientSectionRef}
              onSelectRecipe={handleSelectRecipe}
            />

            {/* Featured Recipes Grid Overview */}
            <section className="py-16 bg-white border-b border-stone-200">
              <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
                <div className="flex flex-col sm:flex-row items-start sm:items-end justify-between gap-4">
                  <div className="space-y-2">
                    <div className="inline-flex items-center gap-2 px-3 py-1 rounded-full bg-emerald-100 text-emerald-800 text-xs font-bold uppercase tracking-wider">
                      <ChefHat className="w-3.5 h-3.5" />
                      <span>All 10 Handpicked Recipes</span>
                    </div>
                    <h2 className="font-heading font-extrabold text-3xl text-slate-900 tracking-tight">
                      Popular Homestyle Dishes
                    </h2>
                  </div>

                  <button
                    onClick={() => handleNavigate('recipes')}
                    className="inline-flex items-center gap-2 text-emerald-600 hover:text-emerald-700 font-heading font-bold text-sm cursor-pointer"
                  >
                    <span>View Full Catalog</span>
                    <ArrowRight className="w-4 h-4" />
                  </button>
                </div>

                <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
                  {RECIPES.slice(0, 6).map((recipe) => (
                    <RecipeCard
                      key={recipe.id}
                      recipe={recipe}
                      onClick={() => handleSelectRecipe(recipe.slug)}
                    />
                  ))}
                </div>
              </div>
            </section>
          </div>
        )}

        {/* VIEW: RECIPES (Listing or Detail) */}
        {routeState.view === 'recipes' && (
          <>
            {currentRecipe ? (
              <RecipeDetail
                recipe={currentRecipe}
                onBack={() => setRouteState({ view: 'recipes' })}
                onSelectRecipe={handleSelectRecipe}
              />
            ) : (
              <CategoriesView
                onSelectRecipe={handleSelectRecipe}
                initialCategory="All"
              />
            )}
          </>
        )}

        {/* VIEW: CATEGORIES */}
        {routeState.view === 'categories' && (
          <CategoriesView
            onSelectRecipe={handleSelectRecipe}
            initialCategory={routeState.categoryFilter || 'All'}
          />
        )}

        {/* VIEW: ABOUT */}
        {routeState.view === 'about' && (
          <AboutView onFindRecipesClick={handleScrollToFindRecipes} />
        )}

        {/* VIEW: CONTACT */}
        {routeState.view === 'contact' && <ContactView />}

        {/* VIEW: LEGAL PAGES */}
        {(routeState.view === 'privacy' || routeState.view === 'terms' || routeState.view === 'disclaimer') && (
          <LegalView
            page={routeState.view as 'privacy' | 'terms' | 'disclaimer'}
            onBack={() => handleNavigate('home')}
          />
        )}

      </main>

      {/* Global Footer */}
      <Footer onNavigate={handleNavigate} />

    </div>
  );
}
