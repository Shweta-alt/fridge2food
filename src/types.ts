export type CategoryType = 'Breakfast' | 'Lunch' | 'Dinner' | 'Quick Meals' | 'Snacks';

export interface Ingredient {
  id: string;
  name: string;
  hindiName: string;
  category: 'Vegetables' | 'Dairy & Eggs' | 'Grains & Pantry' | 'Snacks & Staples';
  iconName: string;
  emoji: string;
  color: string;
}

export interface NutritionInfo {
  calories: number;
  protein: string;
  carbs: string;
  fat: string;
}

export interface Recipe {
  id: string;
  slug: string;
  title: string;
  hindiName: string;
  category: CategoryType;
  prepTimeMinutes: number;
  cookTimeMinutes: number;
  difficulty: 'Easy' | 'Medium' | 'Hard';
  servings: number;
  description: string;
  requiredIngredientIds: string[]; // references Ingredient.id
  optionalIngredientIds?: string[];
  fullIngredientsList: {
    item: string;
    amount: string;
    isPantryStaple?: boolean;
    ingredientId?: string;
  }[];
  steps: string[];
  tips: string[];
  nutrition: NutritionInfo;
  image: string;
  tags: string[];
}

export type PageView = 
  | 'home' 
  | 'recipes' 
  | 'categories' 
  | 'about' 
  | 'contact' 
  | 'privacy' 
  | 'terms' 
  | 'disclaimer';

export interface RouteState {
  view: PageView;
  recipeSlug?: string;
  categoryFilter?: CategoryType | 'All';
  searchQuery?: string;
  selectedIngredientIds?: string[];
}
