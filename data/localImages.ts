// Local Recipe Images Mapping
// Maps recipe IDs to local image paths in /public/images/recipes/

// Base path for local images (relative to public folder)
const LOCAL_IMAGE_BASE = '/images/recipes/';

// Local image mapping for recipes that have AI-generated images
export const LOCAL_IMAGES: Record<string, string> = {
    // Breakfast
    '1': `${LOCAL_IMAGE_BASE}masala_dosa.png`,      // Masala Dosa
    '2': `${LOCAL_IMAGE_BASE}idli.png`,             // Soft Idli
    '3': `${LOCAL_IMAGE_BASE}pongal.png`,           // Ven Pongal
    '4': `${LOCAL_IMAGE_BASE}upma.png`,             // Rava Upma (TODO: generate)
    '5': `${LOCAL_IMAGE_BASE}medu_vada.png`,        // Medu Vada
    '6': `${LOCAL_IMAGE_BASE}poori.png`,            // Poori (TODO: generate)
    '7': `${LOCAL_IMAGE_BASE}idiyappam.png`,        // Idiyappam (TODO: generate)
    '8': `${LOCAL_IMAGE_BASE}appam.png`,            // Appam (TODO: generate)

    // Lunch
    '19': `${LOCAL_IMAGE_BASE}sambar.png`,          // Sambar
    '20': `${LOCAL_IMAGE_BASE}rasam.png`,           // Rasam (TODO: generate)
    '21': `${LOCAL_IMAGE_BASE}chettinad_chicken.png`, // Chettinad Chicken (TODO: generate)
    '22': `${LOCAL_IMAGE_BASE}biryani.png`,         // Vegetable Biryani
    '26': `${LOCAL_IMAGE_BASE}lemon_rice.png`,      // Lemon Rice (TODO: generate)
    '27': `${LOCAL_IMAGE_BASE}tamarind_rice.png`,   // Tamarind Rice (TODO: generate)

    // Dinner
    '41': `${LOCAL_IMAGE_BASE}chapati.png`,         // Soft Chapati
    '42': `${LOCAL_IMAGE_BASE}paneer_butter_masala.png`, // Paneer Butter Masala
    '46': `${LOCAL_IMAGE_BASE}naan.png`,            // Naan
    '48': `${LOCAL_IMAGE_BASE}butter_chicken.png`,  // Butter Chicken
    '49': `${LOCAL_IMAGE_BASE}palak_paneer.png`,    // Palak Paneer (TODO: generate)

    // Snacks
    '51': `${LOCAL_IMAGE_BASE}samosa.png`,          // Samosa
    '52': `${LOCAL_IMAGE_BASE}onion_pakoda.png`,    // Onion Pakoda (TODO: generate)
    '53': `${LOCAL_IMAGE_BASE}murukku.png`,         // Murukku (TODO: generate)
    '58': `${LOCAL_IMAGE_BASE}chicken_65.png`,      // Chicken 65

    // Sweets
    '67': `${LOCAL_IMAGE_BASE}payasam.png`,         // Semiya Payasam (TODO: generate)
    '69': `${LOCAL_IMAGE_BASE}besan_ladoo.png`,     // Besan Ladoo (TODO: generate)
    '71': `${LOCAL_IMAGE_BASE}gulab_jamun.png`,     // Gulab Jamun
    '74': `${LOCAL_IMAGE_BASE}jalebi.png`,          // Jalebi (TODO: generate)
    '75': `${LOCAL_IMAGE_BASE}carrot_halwa.png`,    // Carrot Halwa (TODO: generate)

    // Healthy
    '83': `${LOCAL_IMAGE_BASE}sprouts_salad.png`,   // Sprouts Salad (TODO: generate)
    '84': `${LOCAL_IMAGE_BASE}ragi_porridge.png`,   // Ragi Porridge (TODO: generate)
    '86': `${LOCAL_IMAGE_BASE}vegetable_soup.png`,  // Vegetable Soup (TODO: generate)
    '89': `${LOCAL_IMAGE_BASE}keerai_kootu.png`,    // Keerai Kootu (TODO: generate)
    '100': `${LOCAL_IMAGE_BASE}green_smoothie.png`, // Green Smoothie (TODO: generate)
};

// Fallback images for recipes that don't have local images yet
// These use high-quality Unsplash images as fallback
const FALLBACK_IMAGES: Record<string, string> = {
    // Breakfast fallbacks
    'upma': 'https://images.unsplash.com/photo-1589301760014-d929f3979dbc?w=600',
    'poori': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',
    'idiyappam': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600',
    'appam': 'https://images.unsplash.com/photo-1630383249896-424e482df921?w=600',

    // Lunch fallbacks
    'rasam': 'https://images.unsplash.com/photo-1613292443284-8d10ef9383fe?w=600',
    'chettinad_chicken': 'https://images.unsplash.com/photo-1603894584373-5ac82b2ae398?w=600',
    'lemon_rice': 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600',
    'tamarind_rice': 'https://images.unsplash.com/photo-1596797038530-2c107229654b?w=600',

    // Dinner fallbacks
    'palak_paneer': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',

    // Snacks fallbacks
    'onion_pakoda': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',
    'murukku': 'https://images.unsplash.com/photo-1601050690597-df0568f70950?w=600',

    // Sweets fallbacks
    'payasam': 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600',
    'besan_ladoo': 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600',
    'jalebi': 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600',
    'carrot_halwa': 'https://images.unsplash.com/photo-1604329760661-e71dc83f8f26?w=600',

    // Healthy fallbacks
    'sprouts_salad': 'https://images.unsplash.com/photo-1512621776951-a57141f2eefd?w=600',
    'ragi_porridge': 'https://images.unsplash.com/photo-1505576399279-565b52d4ac71?w=600',
    'vegetable_soup': 'https://images.unsplash.com/photo-1547592166-23ac45744acd?w=600',
    'keerai_kootu': 'https://images.unsplash.com/photo-1540420773420-3366772f4999?w=600',
    'green_smoothie': 'https://images.unsplash.com/photo-1610970881699-44a5587cabec?w=600',
};

// Available local images (these have been generated and are ready to use)
const AVAILABLE_LOCAL_IMAGES = [
    'masala_dosa.png',
    'idli.png',
    'pongal.png',
    'medu_vada.png',
    'sambar.png',
    'biryani.png',
    'paneer_butter_masala.png',
    'butter_chicken.png',
    'samosa.png',
    'gulab_jamun.png',
    'chapati.png',
    'naan.png',
    'chicken_65.png',
];

// Get image URL for a recipe by ID
export function getRecipeImage(recipeId: string): string {
    const localImage = LOCAL_IMAGES[recipeId];

    if (localImage) {
        // Check if the local image is actually available
        const imageName = localImage.split('/').pop() || '';
        if (AVAILABLE_LOCAL_IMAGES.includes(imageName)) {
            return localImage;
        }
        // Fall back to URL if local image not ready
        const fallbackKey = imageName.replace('.png', '');
        return FALLBACK_IMAGES[fallbackKey] || 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600';
    }

    // Default fallback
    return 'https://images.unsplash.com/photo-1546069901-ba9599a7e63c?w=600';
}

// Get all available local images
export function getAvailableLocalImages(): string[] {
    return AVAILABLE_LOCAL_IMAGES;
}

// Check if a recipe has a local image
export function hasLocalImage(recipeId: string): boolean {
    const localImage = LOCAL_IMAGES[recipeId];
    if (!localImage) return false;
    const imageName = localImage.split('/').pop() || '';
    return AVAILABLE_LOCAL_IMAGES.includes(imageName);
}

export default LOCAL_IMAGES;
