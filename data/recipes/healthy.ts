// Healthy Recipes (10 recipes)
// Complete with detailed ingredients and step-by-step instructions

import { Recipe } from '../../types';

export const HEALTHY_RECIPES: Recipe[] = [
    {
        id: '83',
        name: { en: 'Sprouts Salad', ta: 'முளைகட்டிய பயறு சாலட்' },
        description: {
            en: 'Nutritious mixed sprouts tossed with fresh vegetables, lemon juice, and spices. A protein-packed healthy snack.',
            ta: 'புதிய காய்கறிகள், எலுமிச்சை சாறு மற்றும் மசாலாவுடன் சேர்த்த ஊட்டச்சத்து கலப்பு முளைகட்டிய பயறு. புரத நிறைந்த ஆரோக்கிய சிற்றுண்டி.'
        },
        image: '/images/recipes/sprouts_salad.jpg',
        prepTime: 15,
        servings: 2,
        spiceLevel: 'Mild',
        calories: 180,
        category: 'Healthy',
        isVeg: true,
        rating: 4.6,
        reviewCount: 1200,
        ingredients: [
            { name: { en: 'Mixed Sprouts', ta: 'கலப்பு முளைகட்டிய பயறு' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Cucumber (diced)', ta: 'வெள்ளரி (நறுக்கியது)' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Tomato (diced)', ta: 'தக்காளி (நறுக்கியது)' }, amount: { en: '1 medium', ta: '1 நடுத்தரம்' } },
            { name: { en: 'Onion (diced)', ta: 'வெங்காயம் (நறுக்கியது)' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Lemon Juice', ta: 'எலுமிச்சை சாறு' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Chaat Masala', ta: 'சாட் மசாலா' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Coriander Leaves', ta: 'கொத்தமல்லி' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: 'to taste', ta: 'சுவைக்கேற்ப' } }
        ],
        instructions: [
            { text: { en: 'Steam or boil sprouts for 5-7 minutes until tender but still crunchy. Drain and cool.', ta: 'முளைகட்டிய பயறை 5-7 நிமிடம் மென்மையாகும் வரை ஆவியில் வேகவைக்கவும். வடிகட்டி ஆறவிடவும்.' } },
            { text: { en: 'In a large bowl, combine cooled sprouts, cucumber, tomato, and onion.', ta: 'பெரிய பாத்திரத்தில் ஆறிய முளைகட்டிய பயறு, வெள்ளரி, தக்காளி, வெங்காயம் சேர்க்கவும்.' } },
            { text: { en: 'Add lemon juice, chaat masala, and salt. Toss well to combine.', ta: 'எலுமிச்சை சாறு, சாட் மசாலா, உப்பு சேர்க்கவும். நன்கு கலக்கவும்.' } },
            { text: { en: 'Garnish with fresh coriander leaves and a pinch of chaat masala on top.', ta: 'புதிய கொத்தமல்லி இலைகள் மற்றும் மேலே சாட் மசாலா தூவி அலங்கரிக்கவும்.' } },
            { text: { en: 'Serve immediately as a healthy snack or breakfast option.', ta: 'ஆரோக்கியமான சிற்றுண்டி அல்லது காலை உணவாக உடனடியாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '84',
        name: { en: 'Ragi Porridge', ta: 'ராகி கஞ்சி' },
        description: {
            en: 'Nutritious finger millet porridge, rich in calcium and iron. A traditional South Indian health food.',
            ta: 'கால்சியம் மற்றும் இரும்பு நிறைந்த ஊட்டச்சத்து கேழ்வரகு கஞ்சி. பாரம்பரிய தென்னிந்திய ஆரோக்கிய உணவு.'
        },
        image: '/images/recipes/ragi_porridge.jpg',
        prepTime: 20,
        servings: 2,
        spiceLevel: 'Mild',
        calories: 200,
        category: 'Healthy',
        isVeg: true,
        rating: 4.5,
        reviewCount: 980,
        ingredients: [
            { name: { en: 'Ragi Flour', ta: 'ராகி மாவு' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Water', ta: 'தண்ணீர்' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Milk', ta: 'பால்' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Jaggery', ta: 'வெல்லம்' }, amount: { en: '3 tbsp', ta: '3 மேஜைக்கரண்டி' } },
            { name: { en: 'Cardamom', ta: 'ஏலக்காய்' }, amount: { en: '2, powdered', ta: '2, பொடி' } },
            { name: { en: 'Ghee', ta: 'நெய்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Mix ragi flour with 1/2 cup water to form a smooth, lump-free slurry.', ta: 'ராகி மாவை 1/2 கப் நீருடன் கட்டியில்லாமல் மிருதுவாக கலக்கவும்.' } },
            { text: { en: 'Boil remaining water with milk in a pan on medium heat.', ta: 'மீதமுள்ள நீரை பாலுடன் நடுத்தர தீயில் கொதிக்க விடவும்.' } },
            { text: { en: 'Slowly pour the ragi slurry into boiling milk, stirring continuously.', ta: 'ராகி கலவையை கொதிக்கும் பாலில் தொடர்ந்து கிளறியபடி மெதுவாக ஊற்றவும்.' } },
            { text: { en: 'Cook on low heat for 5-7 minutes, stirring constantly to prevent lumps.', ta: 'கட்டி விழாமல் தொடர்ந்து கிளறி மிதமான தீயில் 5-7 நிமிடம் சமைக்கவும்.' } },
            { text: { en: 'Add jaggery and cardamom. Mix well until jaggery dissolves.', ta: 'வெல்லம் மற்றும் ஏலக்காய் சேர்க்கவும். வெல்லம் கரையும் வரை நன்கு கலக்கவும்.' } },
            { text: { en: 'Add ghee and serve warm. Can be served thin like a drink or thick like porridge.', ta: 'நெய் சேர்த்து சூடாக பரிமாறவும். பானமாக நீர்த்ததாகவோ கஞ்சியாக கெட்டியாகவோ பரிமாறலாம்.' } }
        ]
    },
    {
        id: '86',
        name: { en: 'Vegetable Soup', ta: 'காய்கறி சூப்' },
        description: {
            en: 'Clear, comforting soup packed with colorful vegetables. A warming, low-calorie starter.',
            ta: 'வண்ணமயமான காய்கறிகள் நிறைந்த தெளிவான ஆறுதலான சூப். வெப்பமூட்டும் குறைந்த கலோரி தொடக்க உணவு.'
        },
        image: '/images/recipes/vegetable_soup.jpg',
        prepTime: 25,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 80,
        category: 'Healthy',
        isVeg: true,
        rating: 4.5,
        reviewCount: 1100,
        ingredients: [
            { name: { en: 'Carrot (diced)', ta: 'கேரட் (நறுக்கியது)' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Beans (diced)', ta: 'பீன்ஸ் (நறுக்கியது)' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Cabbage (shredded)', ta: 'முட்டைக்கோஸ் (நறுக்கியது)' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Corn Kernels', ta: 'மக்காச்சோளம்' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Garlic (minced)', ta: 'பூண்டு (நறுக்கியது)' }, amount: { en: '2 cloves', ta: '2 பற்கள்' } },
            { name: { en: 'Vegetable Stock', ta: 'காய்கறி ஸ்டாக்' }, amount: { en: '4 cups', ta: '4 கப்' } },
            { name: { en: 'Black Pepper', ta: 'மிளகு' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Olive Oil', ta: 'ஆலிவ் எண்ணெய்' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Heat olive oil in a pot. Add garlic and sauté until fragrant.', ta: 'பானையில் ஆலிவ் எண்ணெய் சூடாக்கவும். பூண்டு சேர்த்து வாசனை வரும் வரை வதக்கவும்.' } },
            { text: { en: 'Add all diced vegetables. Sauté for 2-3 minutes.', ta: 'எல்லா நறுக்கிய காய்கறிகளையும் சேர்க்கவும். 2-3 நிமிடம் வதக்கவும்.' } },
            { text: { en: 'Pour in vegetable stock and bring to a boil.', ta: 'காய்கறி ஸ்டாக் ஊற்றி கொதிக்க விடவும்.' } },
            { text: { en: 'Reduce heat and simmer for 15-20 minutes until vegetables are tender.', ta: 'தீயை குறைத்து காய்கறிகள் மென்மையாகும் வரை 15-20 நிமிடம் கொதிக்க விடவும்.' } },
            { text: { en: 'Season with salt and pepper. Adjust to taste.', ta: 'உப்பு மற்றும் மிளகு சேர்க்கவும். சுவைக்கேற்ப சரிசெய்யவும்.' } },
            { text: { en: 'Serve hot, garnished with fresh herbs if desired.', ta: 'விரும்பினால் புதிய மூலிகைகளால் அலங்கரித்து சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '89',
        name: { en: 'Keerai Kootu', ta: 'கீரை கூட்டு' },
        description: {
            en: 'Traditional Tamil Nadu spinach and lentil dish with coconut. Rich in iron and protein.',
            ta: 'தேங்காயுடன் பாரம்பரிய தமிழ்நாடு கீரை மற்றும் பருப்பு உணவு. இரும்பு மற்றும் புரதம் நிறைந்தது.'
        },
        image: '/images/recipes/keerai_kootu.jpg',
        prepTime: 30,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 150,
        category: 'Healthy',
        isVeg: true,
        rating: 4.6,
        reviewCount: 1400,
        ingredients: [
            { name: { en: 'Spinach (Keerai)', ta: 'கீரை' }, amount: { en: '3 cups, chopped', ta: '3 கப், நறுக்கியது' } },
            { name: { en: 'Moong Dal', ta: 'பாசிப்பருப்பு' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Coconut (grated)', ta: 'தேங்காய் (துருவியது)' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Cumin Seeds', ta: 'சீரகம்' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Dried Red Chillies', ta: 'காய்ந்த மிளகாய்' }, amount: { en: '2', ta: '2' } },
            { name: { en: 'Mustard Seeds', ta: 'கடுகு' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: '2 tsp', ta: '2 தேக்கரண்டி' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '1 sprig', ta: '1 கொத்து' } }
        ],
        instructions: [
            { text: { en: 'Pressure cook moong dal with turmeric and water until soft. Mash and set aside.', ta: 'பாசிப்பருப்பை மஞ்சள் மற்றும் தண்ணீருடன் மென்மையாகும் வரை குக்கரில் வேகவைக்கவும். மசித்து ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Wash and cook spinach with minimal water until wilted. Drain excess water.', ta: 'கீரையை கழுவி குறைந்த நீரில் வாடும் வரை சமைக்கவும். அதிகப்படியான நீரை வடிகட்டவும்.' } },
            { text: { en: 'Grind coconut, cumin, and red chillies to a coarse paste.', ta: 'தேங்காய், சீரகம், மிளகாய் கரகரப்பான விழுதாக அரைக்கவும்.' } },
            { text: { en: 'Combine spinach, dal, and coconut paste. Add salt and mix well.', ta: 'கீரை, பருப்பு, தேங்காய் விழுது சேர்க்கவும். உப்பு சேர்த்து நன்கு கலக்கவும்.' } },
            { text: { en: 'Simmer on low heat for 5 minutes to blend flavors.', ta: 'சுவைகள் கலக்க மிதமான தீயில் 5 நிமிடம் கொதிக்க விடவும்.' } },
            { text: { en: 'Temper with mustard seeds and curry leaves. Pour over kootu and serve with rice.', ta: 'கடுகு மற்றும் கறிவேப்பிலை தாளிக்கவும். கூட்டின் மேல் ஊற்றி சாதத்துடன் பரிமாறவும்.' } }
        ]
    },
    {
        id: '100',
        name: { en: 'Green Smoothie', ta: 'க்ரீன் ஸ்மூத்தி' },
        description: {
            en: 'Refreshing blend of spinach, banana, and yogurt. A quick, nutrient-dense breakfast or snack.',
            ta: 'கீரை, வாழைப்பழம் மற்றும் தயிர் கலவை. விரைவான ஊட்டச்சத்து நிறைந்த காலை உணவு அல்லது சிற்றுண்டி.'
        },
        image: '/images/recipes/green_smoothie.jpg',
        prepTime: 5,
        servings: 1,
        spiceLevel: 'Mild',
        calories: 180,
        category: 'Healthy',
        isVeg: true,
        rating: 4.4,
        reviewCount: 850,
        ingredients: [
            { name: { en: 'Fresh Spinach', ta: 'புதிய கீரை' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Banana (ripe)', ta: 'வாழைப்பழம் (பழுத்தது)' }, amount: { en: '1', ta: '1' } },
            { name: { en: 'Yogurt', ta: 'தயிர்' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Honey', ta: 'தேன்' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Almond Milk', ta: 'பாதாம் பால்' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Chia Seeds', ta: 'சியா விதைகள்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Add spinach and almond milk to a blender. Blend until spinach is broken down.', ta: 'கீரை மற்றும் பாதாம் பால் ப்ளெண்டரில் சேர்க்கவும். கீரை நன்கு நொருங்கும் வரை அரைக்கவும்.' } },
            { text: { en: 'Add banana, yogurt, and honey. Blend until smooth.', ta: 'வாழைப்பழம், தயிர், தேன் சேர்க்கவும். மிருதுவாகும் வரை அரைக்கவும்.' } },
            { text: { en: 'Add chia seeds and pulse once or twice to combine.', ta: 'சியா விதைகள் சேர்த்து ஒன்று இரண்டு முறை பல்ஸ் செய்து கலக்கவும்.' } },
            { text: { en: 'Pour into a glass. Add ice cubes if desired for a colder smoothie.', ta: 'கிளாஸில் ஊற்றவும். குளிர்ச்சியான ஸ்மூத்திக்கு விரும்பினால் ஐஸ் கட்டிகள் சேர்க்கவும்.' } },
            { text: { en: 'Serve immediately. Best consumed fresh for maximum nutrition.', ta: 'உடனடியாக பரிமாறவும். அதிக ஊட்டச்சத்துக்கு புதிதாக சாப்பிடுவது சிறந்தது.' } }
        ]
    }
];
