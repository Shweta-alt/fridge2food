import React from 'react';
import { ChefHat, Heart, Instagram, Youtube, Twitter, Facebook } from 'lucide-react';
import { PageView } from '../types';

interface FooterProps {
  onNavigate: (view: PageView) => void;
}

export const Footer: React.FC<FooterProps> = ({ onNavigate }) => {
  return (
    <footer className="bg-slate-900 text-stone-300 pt-16 pb-12 border-t border-slate-800">
      <div className="max-w-7xl mx-auto px-4 sm:px-6 lg:px-8 space-y-12">
        
        <div className="grid grid-cols-1 md:grid-cols-12 gap-8 lg:gap-12">
          
          {/* Brand Info */}
          <div className="md:col-span-5 space-y-4">
            <div className="flex items-center gap-2.5">
              <div className="w-10 h-10 rounded-2xl bg-emerald-600 flex items-center justify-center text-white font-bold">
                <ChefHat className="w-6 h-6" />
              </div>
              <span className="font-heading font-extrabold text-2xl text-white tracking-tight">
                Fridge<span className="text-emerald-500">2</span>Food
              </span>
            </div>

            <p className="text-emerald-400 font-medium text-sm">
              Aaj Kya Banau? Ghar mein jo hai, usi se.
            </p>

            <p className="text-stone-400 text-sm leading-relaxed max-w-sm">
              Smart recipe discovery platform empowering Indian families, students, and home cooks to reduce food waste and create delicious meals with ingredients on hand.
            </p>

            {/* Social Icons */}
            <div className="flex items-center gap-3 pt-2 text-stone-400">
              <a href="#instagram" className="p-2 rounded-xl bg-slate-800 hover:text-emerald-400 hover:bg-slate-700 transition-colors" aria-label="Instagram">
                <Instagram className="w-4 h-4" />
              </a>
              <a href="#youtube" className="p-2 rounded-xl bg-slate-800 hover:text-emerald-400 hover:bg-slate-700 transition-colors" aria-label="YouTube">
                <Youtube className="w-4 h-4" />
              </a>
              <a href="#twitter" className="p-2 rounded-xl bg-slate-800 hover:text-emerald-400 hover:bg-slate-700 transition-colors" aria-label="Twitter">
                <Twitter className="w-4 h-4" />
              </a>
              <a href="#facebook" className="p-2 rounded-xl bg-slate-800 hover:text-emerald-400 hover:bg-slate-700 transition-colors" aria-label="Facebook">
                <Facebook className="w-4 h-4" />
              </a>
            </div>
          </div>

          {/* Quick Links */}
          <div className="md:col-span-3 space-y-3">
            <h4 className="font-heading font-bold text-white text-base">Quick Links</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('home')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Home ("Mere Paas Kya Hai?")
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('recipes')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  All 10 Recipes
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('categories')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Meal Categories
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('about')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  About Our Mission
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('contact')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Contact Us
                </button>
              </li>
            </ul>
          </div>

          {/* Popular Categories */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-heading font-bold text-white text-base">Categories</h4>
            <ul className="space-y-2 text-sm text-stone-400">
              <li>Breakfast (Poha, Chilla)</li>
              <li>Lunch (Aloo Tamatar)</li>
              <li>Dinner (Paneer Bhurji)</li>
              <li>Quick Meals (Jeera Aloo)</li>
              <li>Snacks (Masala Maggi)</li>
            </ul>
          </div>

          {/* Legal Links */}
          <div className="md:col-span-2 space-y-3">
            <h4 className="font-heading font-bold text-white text-base">Legal</h4>
            <ul className="space-y-2 text-sm">
              <li>
                <button onClick={() => onNavigate('privacy')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Privacy Policy
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('terms')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Terms of Use
                </button>
              </li>
              <li>
                <button onClick={() => onNavigate('disclaimer')} className="hover:text-emerald-400 transition-colors cursor-pointer">
                  Disclaimer
                </button>
              </li>
            </ul>
          </div>

        </div>

        {/* Bottom Bar */}
        <div className="pt-8 border-t border-slate-800 flex flex-col sm:flex-row items-center justify-between text-xs text-stone-500 gap-4">
          <p>© {new Date().getFullYear()} Fridge2Food. All rights reserved.</p>
          <p className="flex items-center gap-1">
            Made with <Heart className="w-3.5 h-3.5 text-red-500 fill-red-500 inline" /> for Indian Home Cooking.
          </p>
        </div>

      </div>
    </footer>
  );
};
