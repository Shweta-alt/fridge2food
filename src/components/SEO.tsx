import React, { useEffect } from 'react';
import { RouteState } from '../types';
import { RECIPES } from '../data/recipes';

interface SEOProps {
  routeState: RouteState;
}

export const SEO: React.FC<SEOProps> = ({ routeState }) => {
  useEffect(() => {
    let pageTitle = 'Fridge2Food | Aaj Kya Banau? Ghar mein jo hai, usi se.';
    let pageMetaDesc = 'Select ingredients available in your kitchen and instantly discover authentic Indian recipes.';
    let urlPath = '#/';

    if (routeState.view === 'home') {
      pageTitle = 'Fridge2Food | Aaj Kya Banau? Smart Recipe Discovery';
      urlPath = '#/';
    } else if (routeState.view === 'recipes') {
      if (routeState.recipeSlug) {
        const recipe = RECIPES.find((r) => r.slug === routeState.recipeSlug);
        if (recipe) {
          pageTitle = `${recipe.title} Recipe (${recipe.hindiName}) | Fridge2Food`;
          pageMetaDesc = `${recipe.description} Cook in ${recipe.prepTimeMinutes + recipe.cookTimeMinutes} mins using simple ingredients.`;
          urlPath = `#/recipe/${recipe.slug}`;
        }
      } else {
        pageTitle = 'All Indian Recipes | Fridge2Food';
        pageMetaDesc = 'Browse 10 easy homestyle Indian recipes including Jeera Aloo, Paneer Bhurji, Masala Maggi, and more.';
        urlPath = '#/recipes';
      }
    } else if (routeState.view === 'categories') {
      if (routeState.categoryFilter && routeState.categoryFilter !== 'All') {
        const catSlug = routeState.categoryFilter.toLowerCase().replace(/\s+/g, '-');
        pageTitle = `${routeState.categoryFilter} Recipes | Fridge2Food`;
        pageMetaDesc = `Explore quick and easy Indian ${routeState.categoryFilter} recipes made with pantry ingredients.`;
        urlPath = `#/category/${catSlug}`;
      } else {
        pageTitle = 'Recipe Categories | Fridge2Food';
        urlPath = '#/categories';
      }
    } else if (routeState.view === 'about') {
      pageTitle = 'About Us | Fridge2Food Mission';
      pageMetaDesc = 'Helping Indian families cook delicious meals using ingredients already available at home.';
      urlPath = '#/about';
    } else if (routeState.view === 'contact') {
      pageTitle = 'Contact Us | Fridge2Food';
      urlPath = '#/contact';
    } else if (routeState.view === 'privacy') {
      pageTitle = 'Privacy Policy | Fridge2Food';
      urlPath = '#/privacy';
    } else if (routeState.view === 'terms') {
      pageTitle = 'Terms of Use | Fridge2Food';
      urlPath = '#/terms';
    } else if (routeState.view === 'disclaimer') {
      pageTitle = 'Disclaimer | Fridge2Food';
      urlPath = '#/disclaimer';
    }

    // Update title
    document.title = pageTitle;

    // Update meta description
    const metaDescTag = document.querySelector('meta[name="description"]');
    if (metaDescTag) {
      metaDescTag.setAttribute('content', pageMetaDesc);
    }

    // Push URL hash for clean SPA routing representation
    if (window.location.hash !== urlPath) {
      window.history.replaceState(null, '', urlPath);
    }
  }, [routeState]);

  return null;
};
