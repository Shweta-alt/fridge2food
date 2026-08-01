import React from 'react';
import { ShieldCheck, FileText, AlertTriangle, ArrowLeft } from 'lucide-react';
import { PageView } from '../types';

interface LegalViewProps {
  page: 'privacy' | 'terms' | 'disclaimer';
  onBack: () => void;
}

export const LegalView: React.FC<LegalViewProps> = ({ page, onBack }) => {
  return (
    <div className="py-12 bg-stone-50 min-h-screen">
      <div className="max-w-4xl mx-auto px-4 sm:px-6 lg:px-8 space-y-8">
        
        <button
          onClick={onBack}
          className="inline-flex items-center gap-2 px-4 py-2 rounded-xl bg-white border border-stone-200 text-stone-700 font-semibold text-sm hover:bg-stone-100 transition-colors cursor-pointer"
        >
          <ArrowLeft className="w-4 h-4" />
          <span>Back to Home</span>
        </button>

        <div className="bg-white p-8 sm:p-12 rounded-3xl border border-stone-200 shadow-sm space-y-6">
          
          {page === 'privacy' && (
            <>
              <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
                <ShieldCheck className="w-8 h-8 text-emerald-600" />
                <div>
                  <h1 className="font-heading font-extrabold text-3xl text-slate-900">Privacy Policy</h1>
                  <p className="text-xs text-stone-500 font-medium">Last updated: August 2026</p>
                </div>
              </div>

              <div className="space-y-4 text-stone-700 font-sans text-sm leading-relaxed">
                <p>
                  At <strong>Fridge2Food</strong>, we respect your privacy. This application functions entirely locally in your browser.
                </p>
                <h3 className="font-heading font-bold text-base text-slate-900">1. Information We Process</h3>
                <p>
                  When you select available kitchen ingredients (e.g. Potato, Paneer, Egg), these choices are processed locally in your web browser. We do not store, track, or sell your personal dietary data.
                </p>
                <h3 className="font-heading font-bold text-base text-slate-900">2. Analytics & Cookies</h3>
                <p>
                  Fridge2Food does not deploy invasive tracking cookies or targeted third-party advertising cookies.
                </p>
                <h3 className="font-heading font-bold text-base text-slate-900">3. Contact Form Submissions</h3>
                <p>
                  Information submitted via our contact form is used solely to respond to your recipe inquiries or platform feedback.
                </p>
              </div>
            </>
          )}

          {page === 'terms' && (
            <>
              <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
                <FileText className="w-8 h-8 text-emerald-600" />
                <div>
                  <h1 className="font-heading font-extrabold text-3xl text-slate-900">Terms of Service</h1>
                  <p className="text-xs text-stone-500 font-medium">Last updated: August 2026</p>
                </div>
              </div>

              <div className="space-y-4 text-stone-700 font-sans text-sm leading-relaxed">
                <p>
                  Welcome to <strong>Fridge2Food</strong> ("Aaj Kya Banau? Ghar mein jo hai, usi se."). By using this platform, you agree to these simple terms.
                </p>
                <h3 className="font-heading font-bold text-base text-slate-900">1. Platform Usage</h3>
                <p>
                  Fridge2Food is provided as a free recipe discovery tool for home cooks. All recipe guides, ratios, and cooking times are for personal non-commercial reference.
                </p>
                <h3 className="font-heading font-bold text-base text-slate-900">2. Intellectual Property</h3>
                <p>
                  All brand assets, logos, and recipe curations belong to Fridge2Food.
                </p>
              </div>
            </>
          )}

          {page === 'disclaimer' && (
            <>
              <div className="flex items-center gap-3 border-b border-stone-100 pb-4">
                <AlertTriangle className="w-8 h-8 text-amber-600" />
                <div>
                  <h1 className="font-heading font-extrabold text-3xl text-slate-900">Culinary & Health Disclaimer</h1>
                  <p className="text-xs text-stone-500 font-medium">Last updated: August 2026</p>
                </div>
              </div>

              <div className="space-y-4 text-stone-700 font-sans text-sm leading-relaxed">
                <p>
                  The recipes and nutrition approximations on <strong>Fridge2Food</strong> are provided for general informational home cooking purposes.
                </p>
                <h3 className="font-heading font-bold text-base text-slate-900">1. Food Safety & Allergens</h3>
                <p>
                  Always verify food fresh qualities, dairy expiry dates, and proper cooking temperatures (especially for raw egg or paneer products). Adjust spice levels and check ingredients for individual food allergies or dietary restrictions.
                </p>
                <h3 className="font-heading font-bold text-base text-slate-900">2. Nutritional Values</h3>
                <p>
                  Calorie and macro nutrient metrics listed on recipe cards are estimated approximations based on standard ingredient portions.
                </p>
              </div>
            </>
          )}

        </div>

      </div>
    </div>
  );
};
