// Main Recipes Export File
// Now imports from category-wise organized recipe files

// Import all recipes from the organized recipe folder
import { ALL_RECIPES, CATEGORY_STATS } from './recipes/index';

// Export all recipes for backward compatibility
export const RECIPES = ALL_RECIPES;

// Re-export categories and utilities
export {
  BREAKFAST_RECIPES,
  LUNCH_RECIPES,
  DINNER_RECIPES,
  SNACKS_RECIPES,
  SWEETS_RECIPES,
  HEALTHY_RECIPES,
  getRecipeById,
  getRecipesByCategory,
  getTrendingRecipes,
  getVegRecipes,
  getNonVegRecipes,
  getQuickRecipes,
  searchRecipes,
  CATEGORY_STATS,
} from './recipes/index';
