// Recipe Index File
// Imports and exports all category-wise recipes

import { BREAKFAST_RECIPES } from './breakfast';
import { LUNCH_RECIPES } from './lunch';
import { DINNER_RECIPES } from './dinner';
import { SNACKS_RECIPES } from './snacks';
import { SWEETS_RECIPES } from './sweets';
import { HEALTHY_RECIPES } from './healthy';
import { Recipe } from '../../types';

// Export individual categories
export { BREAKFAST_RECIPES } from './breakfast';
export { LUNCH_RECIPES } from './lunch';
export { DINNER_RECIPES } from './dinner';
export { SNACKS_RECIPES } from './snacks';
export { SWEETS_RECIPES } from './sweets';
export { HEALTHY_RECIPES } from './healthy';

// Combine all recipes into one array
export const ALL_RECIPES: Recipe[] = [
    ...BREAKFAST_RECIPES,
    ...LUNCH_RECIPES,
    ...DINNER_RECIPES,
    ...SNACKS_RECIPES,
    ...SWEETS_RECIPES,
    ...HEALTHY_RECIPES,
];

// Get recipe by ID
export function getRecipeById(id: string): Recipe | undefined {
    return ALL_RECIPES.find(recipe => recipe.id === id);
}

// Get recipes by category
export function getRecipesByCategory(category: Recipe['category']): Recipe[] {
    return ALL_RECIPES.filter(recipe => recipe.category === category);
}

// Get trending recipes
export function getTrendingRecipes(): Recipe[] {
    return ALL_RECIPES.filter(recipe => recipe.isTrending);
}

// Get vegetarian recipes
export function getVegRecipes(): Recipe[] {
    return ALL_RECIPES.filter(recipe => recipe.isVeg);
}

// Get non-vegetarian recipes
export function getNonVegRecipes(): Recipe[] {
    return ALL_RECIPES.filter(recipe => !recipe.isVeg);
}

// Get quick recipes (under 30 minutes)
export function getQuickRecipes(): Recipe[] {
    return ALL_RECIPES.filter(recipe => recipe.prepTime <= 30);
}

// Search recipes by name or description
export function searchRecipes(query: string, lang: 'en' | 'ta' = 'en'): Recipe[] {
    const lowerQuery = query.toLowerCase();
    return ALL_RECIPES.filter(recipe =>
        recipe.name[lang].toLowerCase().includes(lowerQuery) ||
        recipe.description[lang].toLowerCase().includes(lowerQuery)
    );
}

// Category statistics
export const CATEGORY_STATS = {
    breakfast: BREAKFAST_RECIPES.length,
    lunch: LUNCH_RECIPES.length,
    dinner: DINNER_RECIPES.length,
    snacks: SNACKS_RECIPES.length,
    sweets: SWEETS_RECIPES.length,
    healthy: HEALTHY_RECIPES.length,
    total: ALL_RECIPES.length,
};
