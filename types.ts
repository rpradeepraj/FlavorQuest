
export type Language = 'en' | 'ta';

export interface Ingredient {
  name: { en: string; ta: string };
  amount: { en: string; ta: string };
}

export interface Instruction {
  text: { en: string; ta: string };
  image?: string;
}

export interface Recipe {
  id: string;
  name: { en: string; ta: string };
  description: { en: string; ta: string };
  image: string;
  youtubeUrl?: string; // YouTube video link for recipe tutorial
  articleUrl?: string; // Article/blog link for detailed recipe
  prepTime: number; // in minutes
  servings: number;
  spiceLevel: 'Mild' | 'Medium' | 'Hot' | 'Spicy';
  calories: number;
  category: 'Breakfast' | 'Lunch' | 'Dinner' | 'Sweets' | 'Healthy' | 'Snacks';
  isVeg: boolean;
  isTrending?: boolean;
  rating: number;
  reviewCount: number;
  ingredients: Ingredient[];
  instructions: Instruction[];
}

export type ViewMode = 'grid' | 'list';
