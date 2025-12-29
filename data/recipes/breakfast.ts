// Breakfast Recipes (18 recipes)
// Complete with detailed ingredients and step-by-step instructions

import { Recipe } from '../../types';

export const BREAKFAST_RECIPES: Recipe[] = [
    {
        id: '1',
        name: { en: 'Masala Dosa', ta: 'மசாலா தோசை' },
        description: {
            en: 'Crispy golden crepe made from fermented rice and lentil batter, stuffed with spiced potato masala. A beloved South Indian breakfast.',
            ta: 'புளிக்கவைத்த அரிசி மற்றும் உளுந்து மாவில் செய்யப்படும் பொன்னிற மொறுமொறுப்பான தோசை, உருளைக்கிழங்கு மசாலா நிரப்பப்பட்டது.'
        },
        image: '/images/recipes/masala_dosa.png',
        prepTime: 30,
        servings: 4,
        spiceLevel: 'Medium',
        calories: 320,
        category: 'Breakfast',
        isVeg: true,
        isTrending: true,
        rating: 4.9,
        reviewCount: 2450,
        ingredients: [
            { name: { en: 'Dosa Batter', ta: 'தோசை மாவு' }, amount: { en: '3 cups', ta: '3 கப்' } },
            { name: { en: 'Potatoes (boiled)', ta: 'உருளைக்கிழங்கு (வேகவைத்தது)' }, amount: { en: '4 large', ta: '4 பெரியது' } },
            { name: { en: 'Onion (sliced)', ta: 'வெங்காயம் (நறுக்கியது)' }, amount: { en: '2 medium', ta: '2 நடுத்தரம்' } },
            { name: { en: 'Green Chillies', ta: 'பச்சை மிளகாய்' }, amount: { en: '3, slit', ta: '3, கீறியது' } },
            { name: { en: 'Turmeric Powder', ta: 'மஞ்சள் தூள்' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Mustard Seeds', ta: 'கடுகு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Urad Dal', ta: 'உளுத்தம் பருப்பு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '2 sprigs', ta: '2 கொத்து' } },
            { name: { en: 'Ginger (chopped)', ta: 'இஞ்சி (நறுக்கியது)' }, amount: { en: '1 inch', ta: '1 அங்குலம்' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: '4 tbsp', ta: '4 மேஜைக்கரண்டி' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: 'to taste', ta: 'சுவைக்கேற்ப' } }
        ],
        instructions: [
            { text: { en: 'Heat oil in a kadai. Add mustard seeds and let them splutter. Add urad dal and fry until golden.', ta: 'கடாயில் எண்ணெய் சூடாக்கி, கடுகு சேர்த்து வெடிக்க விடவும். உளுந்து சேர்த்து பொன்னிறமாக வறுக்கவும்.' } },
            { text: { en: 'Add curry leaves, green chillies, and ginger. Sauté for 30 seconds until aromatic.', ta: 'கறிவேப்பிலை, பச்சை மிளகாய், இஞ்சி சேர்த்து 30 விநாடி வாசனை வரும் வரை வதக்கவும்.' } },
            { text: { en: 'Add sliced onions and sauté until they turn golden brown and slightly caramelized.', ta: 'நறுக்கிய வெங்காயம் சேர்த்து பொன்னிறமாகி சற்று கருமையாகும் வரை வதக்கவும்.' } },
            { text: { en: 'Add turmeric powder, salt, and mashed potatoes. Mix well and cook for 5-7 minutes on low heat. Set aside.', ta: 'மஞ்சள் தூள், உப்பு, மசித்த உருளை சேர்த்து நன்கு கலந்து 5-7 நிமிடம் மிதமான தீயில் சமைக்கவும். ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Heat a dosa tawa on medium-high flame. Pour a ladleful of batter and spread in circular motion to form a thin crepe.', ta: 'தோசைக் கல்லை நடுத்தர-அதிக தீயில் சூடாக்கவும். ஒரு கரண்டி மாவு ஊற்றி வட்டமாக மெல்லிய தோசையாக பரப்பவும்.' } },
            { text: { en: 'Drizzle oil around the edges and on top. Cook until the bottom turns golden and crispy.', ta: 'விளிம்பிலும் மேலேயும் எண்ணெய் விடவும். அடிப்பகுதி பொன்னிறமாகி மொறுமொறுப்பாகும் வரை சுடவும்.' } },
            { text: { en: 'Place a portion of potato masala in the center. Fold the dosa and serve immediately with coconut chutney and sambar.', ta: 'உருளை மசாலாவை மையத்தில் வைக்கவும். தோசையை மடித்து தேங்காய் சட்னி மற்றும் சாம்பாருடன் உடனடியாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '2',
        name: { en: 'Soft Idli', ta: 'மிருதுவான இட்லி' },
        description: {
            en: 'Pillowy soft steamed rice cakes, a quintessential South Indian breakfast. Light, healthy, and perfect with sambar and chutney.',
            ta: 'பஞ்சு போன்ற மென்மையான ஆவியில் வேகவைத்த அரிசி கேக். இலேசான, ஆரோக்கியமான, சாம்பார் மற்றும் சட்னியுடன் சிறந்தது.'
        },
        image: '/images/recipes/idli.png',
        prepTime: 25,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 150,
        category: 'Breakfast',
        isVeg: true,
        rating: 4.8,
        reviewCount: 3200,
        ingredients: [
            { name: { en: 'Idli Rice', ta: 'இட்லி அரிசி' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Urad Dal (split)', ta: 'உளுத்தம் பருப்பு (உடைத்தது)' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Fenugreek Seeds', ta: 'வெந்தயம்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Poha (flattened rice)', ta: 'அவல்' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: '1.5 tsp', ta: '1.5 தேக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Wash and soak idli rice in water for 4-6 hours. Separately, wash and soak urad dal with fenugreek seeds and poha for 4 hours.', ta: 'இட்லி அரிசியை கழுவி 4-6 மணிநேரம் ஊறவைக்கவும். தனியாக உளுந்து, வெந்தயம், அவலை 4 மணிநேரம் ஊறவைக்கவும்.' } },
            { text: { en: 'Drain the dal mixture and grind to a very smooth, fluffy batter adding ice-cold water gradually. Transfer to a large vessel.', ta: 'பருப்பு கலவையை வடிகட்டி, ஐஸ் தண்ணீர் சேர்த்து மிகவும் மிருதுவான பஞ்சு போன்ற மாவாக அரைக்கவும். பெரிய பாத்திரத்தில் மாற்றவும்.' } },
            { text: { en: 'Drain the rice and grind to a slightly coarse batter. Add to the dal batter.', ta: 'அரிசியை வடிகட்டி சற்று கரகரப்பான மாவாக அரைக்கவும். பருப்பு மாவுடன் சேர்க்கவும்.' } },
            { text: { en: 'Add salt and mix well with your hands in one direction for 3-4 minutes. This aerates the batter.', ta: 'உப்பு சேர்த்து ஒரே திசையில் கைகளால் 3-4 நிமிடம் கலக்கவும். இது மாவில் காற்றை சேர்க்கும்.' } },
            { text: { en: 'Cover loosely and keep in a warm place overnight (8-10 hours) to ferment. The batter should double in volume.', ta: 'தளர்வாக மூடி இரவு முழுவதும் (8-10 மணிநேரம்) புளிக்க விடவும். மாவு இரட்டிப்பு அளவாக வேண்டும்.' } },
            { text: { en: 'Grease idli plates with oil. Gently stir the batter and pour into moulds, filling 3/4th.', ta: 'இட்லி தட்டில் எண்ணெய் தடவவும். மாவை மெதுவாக கலந்து 3/4 பாகம் ஊற்றவும்.' } },
            { text: { en: 'Steam in an idli cooker for 10-12 minutes. Check by inserting a toothpick - it should come out clean.', ta: 'இட்லி குக்கரில் 10-12 நிமிடம் ஆவியில் வேகவைக்கவும். டூத்பிக் சுத்தமாக வந்தால் வெந்துவிட்டது.' } },
            { text: { en: 'Let cool for 2 minutes, then remove with a wet spoon. Serve hot with sambar, coconut chutney, and molaga podi.', ta: '2 நிமிடம் ஆறவிட்டு ஈரமான கரண்டியால் எடுக்கவும். சாம்பார், தேங்காய் சட்னி, மிளகாய் பொடியுடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '3',
        name: { en: 'Ven Pongal', ta: 'வெண் பொங்கல்' },
        description: {
            en: 'Comforting South Indian rice and lentil porridge seasoned with black pepper, cumin, and loads of ghee. Temple-style breakfast.',
            ta: 'மிளகு, சீரகம், நிறைய நெய்யுடன் தயாரிக்கப்படும் ஆறுதலான தென்னிந்திய அரிசி-பருப்பு உணவு. கோயில் பாணி காலை உணவு.'
        },
        image: '/images/recipes/pongal.png',
        prepTime: 35,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 280,
        category: 'Breakfast',
        isVeg: true,
        rating: 4.7,
        reviewCount: 1890,
        ingredients: [
            { name: { en: 'Raw Rice', ta: 'பச்சரிசி' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Moong Dal (yellow)', ta: 'பாசிப்பருப்பு' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Black Pepper (crushed)', ta: 'மிளகு (உடைத்தது)' }, amount: { en: '1.5 tsp', ta: '1.5 தேக்கரண்டி' } },
            { name: { en: 'Cumin Seeds', ta: 'சீரகம்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Ghee', ta: 'நெய்' }, amount: { en: '4 tbsp', ta: '4 மேஜைக்கரண்டி' } },
            { name: { en: 'Ginger (chopped)', ta: 'இஞ்சி (நறுக்கியது)' }, amount: { en: '1 inch', ta: '1 அங்குலம்' } },
            { name: { en: 'Cashews', ta: 'முந்திரி' }, amount: { en: '12', ta: '12' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '2 sprigs', ta: '2 கொத்து' } },
            { name: { en: 'Asafoetida', ta: 'பெருங்காயம்' }, amount: { en: 'a pinch', ta: 'ஒரு சிட்டிகை' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: 'to taste', ta: 'சுவைக்கேற்ப' } }
        ],
        instructions: [
            { text: { en: 'Dry roast moong dal in a pan until light golden and aromatic. Set aside.', ta: 'பாசிப்பருப்பை கடாயில் வெளிர் பொன்னிறமாகவும் வாசனை வரும் வரையும் வறுக்கவும். ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Wash rice and roasted dal together. Soak for 15-20 minutes, then drain.', ta: 'அரிசியும் வறுத்த பருப்பும் சேர்த்து கழுவவும். 15-20 நிமிடம் ஊறவைத்து வடிகட்டவும்.' } },
            { text: { en: 'In a pressure cooker, add rice, dal, 5 cups water, and salt. Cook for 4-5 whistles until mushy.', ta: 'குக்கரில் அரிசி, பருப்பு, 5 கப் தண்ணீர், உப்பு சேர்த்து 4-5 விசில் குழைய வேகவைக்கவும்.' } },
            { text: { en: 'Heat ghee in a heavy pan. Add cashews and fry until golden. Remove and set aside.', ta: 'கனமான கடாயில் நெய் சூடாக்கி முந்திரி பொன்னிறமாக வறுத்து எடுக்கவும்.' } },
            { text: { en: 'In the same ghee, add cumin seeds, black pepper, ginger, curry leaves, and asafoetida. Sauté for 1 minute.', ta: 'அதே நெய்யில் சீரகம், மிளகு, இஞ்சி, கறிவேப்பிலை, பெருங்காயம் சேர்த்து 1 நிமிடம் வதக்கவும்.' } },
            { text: { en: 'Add the cooked rice-dal mixture. Mash well and mix with the tempering. Add more ghee if desired.', ta: 'வேகவைத்த அரிசி-பருப்பு கலவையை சேர்க்கவும். நன்கு மசித்து தாளிப்புடன் கலக்கவும். விரும்பினால் மேலும் நெய் சேர்க்கவும்.' } },
            { text: { en: 'Garnish with fried cashews. Serve hot with coconut chutney and sambar.', ta: 'வறுத்த முந்திரியால் அலங்கரிக்கவும். தேங்காய் சட்னி மற்றும் சாம்பாருடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '4',
        name: { en: 'Rava Upma', ta: 'ரவா உப்புமா' },
        description: {
            en: 'Quick and nutritious semolina breakfast, tempered with mustard, curry leaves, and mixed with vegetables. Ready in 20 minutes.',
            ta: 'விரைவான சத்தான ரவை காலை உணவு, கடுகு, கறிவேப்பிலை தாளித்து காய்கறிகளுடன் தயாரிக்கப்படுவது. 20 நிமிடத்தில் தயார்.'
        },
        image: '/images/recipes/upma.jpg',
        prepTime: 20,
        servings: 3,
        spiceLevel: 'Mild',
        calories: 220,
        category: 'Breakfast',
        isVeg: true,
        rating: 4.5,
        reviewCount: 1560,
        ingredients: [
            { name: { en: 'Semolina (Rava)', ta: 'ரவை' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Onion (chopped)', ta: 'வெங்காயம் (நறுக்கியது)' }, amount: { en: '1 medium', ta: '1 நடுத்தரம்' } },
            { name: { en: 'Green Chillies', ta: 'பச்சை மிளகாய்' }, amount: { en: '2, chopped', ta: '2, நறுக்கியது' } },
            { name: { en: 'Mustard Seeds', ta: 'கடுகு' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Urad Dal', ta: 'உளுத்தம் பருப்பு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Chana Dal', ta: 'கடலைப்பருப்பு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '1 sprig', ta: '1 கொத்து' } },
            { name: { en: 'Ginger (grated)', ta: 'இஞ்சி (துருவியது)' }, amount: { en: '1/2 inch', ta: '1/2 அங்குலம்' } },
            { name: { en: 'Cashews', ta: 'முந்திரி' }, amount: { en: '8', ta: '8' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Water', ta: 'தண்ணீர்' }, amount: { en: '2.5 cups', ta: '2.5 கப்' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: 'to taste', ta: 'சுவைக்கேற்ப' } }
        ],
        instructions: [
            { text: { en: 'Dry roast rava in a pan on low heat until light golden and aromatic. Set aside.', ta: 'ரவையை மிதமான தீயில் வெளிர் பொன்னிறமாகவும் வாசனை வரும் வரையும் வறுக்கவும். ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Heat oil in a kadai. Add mustard seeds and let them splutter. Add urad dal, chana dal, and cashews.', ta: 'கடாயில் எண்ணெய் சூடாக்கி கடுகு வெடிக்க விடவும். உளுந்து, கடலைப்பருப்பு, முந்திரி சேர்க்கவும்.' } },
            { text: { en: 'Fry until dals turn golden. Add curry leaves, green chillies, and ginger. Sauté for 30 seconds.', ta: 'பருப்புகள் பொன்னிறமாகும் வரை வறுக்கவும். கறிவேப்பிலை, பச்சை மிளகாய், இஞ்சி சேர்த்து 30 விநாடி வதக்கவும்.' } },
            { text: { en: 'Add onions and sauté until translucent, about 3-4 minutes.', ta: 'வெங்காயம் சேர்த்து 3-4 நிமிடம் ஒளிபுகும் வரை வதக்கவும்.' } },
            { text: { en: 'Add water and salt. Bring to a rolling boil.', ta: 'தண்ணீர் மற்றும் உப்பு சேர்க்கவும். நன்கு கொதிக்க விடவும்.' } },
            { text: { en: 'Reduce flame to low. Slowly add the roasted rava while stirring continuously to prevent lumps.', ta: 'தீயை குறைக்கவும். கட்டி தட்டாமல் தொடர்ந்து கிளறியபடி ரவையை மெதுவாக சேர்க்கவும்.' } },
            { text: { en: 'Cover and cook for 3-4 minutes on low heat. Fluff with a fork and serve hot with coconut chutney.', ta: 'மூடி போட்டு மிதமான தீயில் 3-4 நிமிடம் சமைக்கவும். கரண்டியால் கிளறி தேங்காய் சட்னியுடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '5',
        name: { en: 'Medu Vada', ta: 'மெது வடை' },
        description: {
            en: 'Crispy outside, fluffy inside - these donut-shaped urad dal fritters are a South Indian delicacy. Perfect with sambar and chutney.',
            ta: 'வெளியே மொறுமொறுப்பு, உள்ளே மென்மை - இந்த வடை வடிவ உளுந்து வடைகள் தென்னிந்திய சிறப்பு. சாம்பார் மற்றும் சட்னியுடன் சிறந்தது.'
        },
        image: '/images/recipes/medu_vada.png',
        prepTime: 40,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 180,
        category: 'Breakfast',
        isVeg: true,
        rating: 4.7,
        reviewCount: 2100,
        ingredients: [
            { name: { en: 'Urad Dal (whole)', ta: 'உளுத்தம் பருப்பு (முழு)' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Rice', ta: 'அரிசி' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Green Chillies', ta: 'பச்சை மிளகாய்' }, amount: { en: '2', ta: '2' } },
            { name: { en: 'Ginger', ta: 'இஞ்சி' }, amount: { en: '1/2 inch', ta: '1/2 அங்குலம்' } },
            { name: { en: 'Black Pepper (whole)', ta: 'மிளகு (முழு)' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Curry Leaves (chopped)', ta: 'கறிவேப்பிலை (நறுக்கியது)' }, amount: { en: '1 sprig', ta: '1 கொத்து' } },
            { name: { en: 'Onion (finely chopped)', ta: 'வெங்காயம் (பொடியாக நறுக்கியது)' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Coconut (grated)', ta: 'தேங்காய் (துருவியது)' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: 'to taste', ta: 'சுவைக்கேற்ப' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: 'for deep frying', ta: 'பொரிக்க தேவையான அளவு' } }
        ],
        instructions: [
            { text: { en: 'Wash urad dal and rice together. Soak in water for 3-4 hours. Drain well.', ta: 'உளுந்து மற்றும் அரிசியை சேர்த்து கழுவவும். 3-4 மணிநேரம் ஊறவைக்கவும். நன்கு வடிகட்டவும்.' } },
            { text: { en: 'Grind to a thick, fluffy batter adding very little ice-cold water. The batter should be light and airy.', ta: 'மிகக் குறைவான ஐஸ் தண்ணீர் சேர்த்து கெட்டியான பஞ்சு போன்ற மாவாக அரைக்கவும். மாவு இலேசாகவும் காற்று நிறைந்ததாகவும் இருக்க வேண்டும்.' } },
            { text: { en: 'Add salt, pepper, green chillies, ginger, curry leaves, onion, and coconut. Mix well without kneading.', ta: 'உப்பு, மிளகு, பச்சை மிளகாய், இஞ்சி, கறிவேப்பிலை, வெங்காயம், தேங்காய் சேர்த்து பிசிராமல் நன்கு கலக்கவும்.' } },
            { text: { en: 'Heat oil in a deep kadai on medium flame. Test by dropping a small ball - it should rise up immediately.', ta: 'ஆழமான கடாயில் எண்ணெயை நடுத்தர தீயில் சூடாக்கவும். சிறிய உருண்டை போட்டு சோதிக்கவும் - உடனடியாக மேலே வர வேண்டும்.' } },
            { text: { en: 'Wet your hands. Take a portion of batter, shape into a ball, flatten it, and make a hole in the center.', ta: 'கைகளை நனைக்கவும். மாவை எடுத்து உருண்டையாக்கி, தட்டி, மையத்தில் துளை போடவும்.' } },
            { text: { en: 'Gently slide the vada into hot oil. Fry 3-4 at a time on medium heat, turning occasionally until golden brown.', ta: 'வடையை மெதுவாக சூடான எண்ணெயில் போடவும். நடுத்தர தீயில் 3-4 ஒரே நேரத்தில் பொன்னிறமாகும் வரை திருப்பிப் போடவும்.' } },
            { text: { en: 'Remove and drain on paper towels. Serve hot with sambar and coconut chutney.', ta: 'எடுத்து காகிதத்தில் எண்ணெய் வடிக்கவும். சாம்பார் மற்றும் தேங்காய் சட்னியுடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '6',
        name: { en: 'Poori', ta: 'பூரி' },
        description: {
            en: 'Light and puffy deep-fried whole wheat bread that puffs up like a balloon. Served with potato masala or chana masala.',
            ta: 'பலூன் போல உப்பும் இலேசான முழு கோதுமை பொரிச்ச ரொட்டி. உருளை மசாலா அல்லது சென்னா மசாலாவுடன் பரிமாறப்படும்.'
        },
        image: '/images/recipes/poori.jpg',
        prepTime: 30,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 250,
        category: 'Breakfast',
        isVeg: true,
        rating: 4.6,
        reviewCount: 1780,
        ingredients: [
            { name: { en: 'Whole Wheat Flour', ta: 'கோதுமை மாவு' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Semolina (Rava)', ta: 'ரவை' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Oil (for dough)', ta: 'எண்ணெய் (மாவுக்கு)' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Water', ta: 'தண்ணீர்' }, amount: { en: 'as needed', ta: 'தேவையான அளவு' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: 'for deep frying', ta: 'பொரிக்க தேவையான அளவு' } }
        ],
        instructions: [
            { text: { en: 'Mix wheat flour, rava, salt in a bowl. Add oil and rub into the flour.', ta: 'கோதுமை மாவு, ரவை, உப்பு ஒரு பாத்திரத்தில் கலக்கவும். எண்ணெய் சேர்த்து மாவுடன் தேய்க்கவும்.' } },
            { text: { en: 'Gradually add water and knead into a stiff dough. Rest covered for 15-20 minutes.', ta: 'படிப்படியாக தண்ணீர் சேர்த்து கெட்டியான மாவாக பிசையவும். 15-20 நிமிடம் மூடி ஓய்வு விடவும்.' } },
            { text: { en: 'Divide into small equal portions. Roll each into a smooth ball.', ta: 'சிறிய சம அளவு பகுதிகளாக பிரிக்கவும். ஒவ்வொன்றையும் மென்மையான உருண்டையாக உருட்டவும்.' } },
            { text: { en: 'Roll each ball into a small circle (3-4 inches) of even thickness. Don\'t make it too thin.', ta: 'ஒவ்வொரு உருண்டையையும் சம தடிமனுள்ள சிறிய வட்டமாக (3-4 அங்குலம்) தேய்க்கவும். மிகவும் மெல்லியதாக செய்யாதீர்கள்.' } },
            { text: { en: 'Heat oil in a deep kadai. When hot, gently slide in a poori.', ta: 'ஆழமான கடாயில் எண்ணெய் சூடாக்கவும். சூடாகும் போது மெதுவாக பூரி போடவும்.' } },
            { text: { en: 'Gently press with a slotted spoon. It should puff up. Flip and fry other side until golden.', ta: 'துளையுள்ள கரண்டியால் மெதுவாக அழுத்தவும். உப்ப வேண்டும். திருப்பி மறுபுறம் பொன்னிறமாகும் வரை பொரிக்கவும்.' } },
            { text: { en: 'Drain and serve immediately hot with potato masala or any curry of choice.', ta: 'வடிகட்டி உடனடியாக உருளை மசாலா அல்லது விரும்பிய கறியுடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '7',
        name: { en: 'Idiyappam', ta: 'இடியாப்பம்' },
        description: {
            en: 'Delicate steamed rice noodles, also called string hoppers. A Kerala specialty served with coconut milk or curry.',
            ta: 'மென்மையான ஆவியில் வேகவைத்த அரிசி நூடுல்ஸ். தேங்காய் பால் அல்லது கறியுடன் பரிமாறப்படும் கேரளா சிறப்பு.'
        },
        image: '/images/recipes/idiyappam.jpg',
        prepTime: 35,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 160,
        category: 'Breakfast',
        isVeg: true,
        rating: 4.6,
        reviewCount: 1340,
        ingredients: [
            { name: { en: 'Idiyappam Flour (roasted rice flour)', ta: 'இடியாப்ப மாவு' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Water', ta: 'தண்ணீர்' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Coconut Oil', ta: 'தேங்காய் எண்ணெய்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Grated Coconut', ta: 'துருவிய தேங்காய்' }, amount: { en: 'for garnish', ta: 'அலங்கரிக்க' } }
        ],
        instructions: [
            { text: { en: 'Boil water with salt and oil. Remove from heat.', ta: 'தண்ணீரை உப்பு மற்றும் எண்ணெயுடன் கொதிக்க விடவும். அடுப்பிலிருந்து இறக்கவும்.' } },
            { text: { en: 'Add idiyappam flour immediately and mix quickly to form a smooth dough. Cover and rest for 5 minutes.', ta: 'உடனடியாக இடியாப்ப மாவு சேர்த்து விரைவாக கலந்து மென்மையான மாவாக செய்யவும். 5 நிமிடம் மூடி ஓய்வு விடவும்.' } },
            { text: { en: 'Grease the idiyappam plates with oil.', ta: 'இடியாப்ப தட்டுகளில் எண்ணெய் தடவவும்.' } },
            { text: { en: 'Fill the idiyappam press with dough. Press in circular motion onto the plates.', ta: 'இடியாப்ப அச்சில் மாவு நிரப்பவும். தட்டுகளில் வட்டமாக ப்ரெஸ் செய்யவும்.' } },
            { text: { en: 'Steam for 5-7 minutes until cooked through.', ta: '5-7 நிமிடம் நன்கு வேகும் வரை ஆவியில் வேகவைக்கவும்.' } },
            { text: { en: 'Remove carefully and sprinkle with grated coconut.', ta: 'கவனமாக எடுத்து துருவிய தேங்காய் தூவவும்.' } },
            { text: { en: 'Serve with coconut milk, vegetable stew, or egg curry.', ta: 'தேங்காய் பால், காய்கறி ஸ்டூ அல்லது முட்டை கறியுடன் பரிம��றவும்.' } }
        ]
    },
    {
        id: '8',
        name: { en: 'Appam', ta: 'ஆப்பம்' },
        description: {
            en: 'Lacy, bowl-shaped fermented rice pancake with crispy edges and soft, spongy center. A Kerala breakfast staple.',
            ta: 'மொறுமொறுப்பான விளிம்புகள் மற்றும் மென்மையான ஸ்பாஞ்சி மையத்துடன் புளிக்கவைத்த அரிசி ஆப்பம். கேரளா காலை உணவு.'
        },
        image: '/images/recipes/appam.jpg',
        prepTime: 45,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 170,
        category: 'Breakfast',
        isVeg: true,
        rating: 4.7,
        reviewCount: 1560,
        ingredients: [
            { name: { en: 'Raw Rice', ta: 'பச்சரிசி' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Cooked Rice', ta: 'சாதம்' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Coconut (grated)', ta: 'தேங்காய் (துருவியது)' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Sugar', ta: 'சர்க்கரை' }, amount: { en: '2 tsp', ta: '2 தேக்கரண்டி' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Yeast', ta: 'ஈஸ்ட்' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Coconut Oil', ta: 'தேங்காய் எண்ணெய்' }, amount: { en: 'for cooking', ta: 'சமைக்க' } }
        ],
        instructions: [
            { text: { en: 'Soak raw rice for 4-6 hours. Drain.', ta: 'பச்சரிசியை 4-6 மணிநேரம் ஊறவைக்கவும். வடிகட்டவும்.' } },
            { text: { en: 'Grind soaked rice with coconut and cooked rice to a smooth batter.', ta: 'ஊறவைத்த அரிசியை தேங்காய் மற்றும் சாதத்துடன் மிருதுவான மாவாக அரைக்கவும்.' } },
            { text: { en: 'Dissolve yeast in warm water with sugar. Add to the batter.', ta: 'ஈஸ்ட்டை வெதுவெதுப்பான நீரில் சர்க்கரையுடன் கரைக்கவும். மாவில் சேர்க்கவும்.' } },
            { text: { en: 'Add salt and mix well. Cover and let ferment for 6-8 hours or overnight.', ta: 'உப்பு சேர்த்து நன்கு கலக்கவும். 6-8 மணிநேரம் அல்லது இரவு முழுவதும் புளிக்க விடவும்.' } },
            { text: { en: 'Heat an appam pan. Grease lightly with coconut oil.', ta: 'ஆப்ப சட்டியை சூடாக்கவும். தேங்காய் எண்ணெய் லேசாக தடவவும்.' } },
            { text: { en: 'Pour a ladleful of batter and swirl to spread on the sides. Cover and cook for 2-3 minutes.', ta: 'ஒரு கரண்டி மாவு ஊற்றி பக்கங்களில் பரப்ப சுழற்றவும். 2-3 நிமிடம் மூடி சமைக்கவும்.' } },
            { text: { en: 'The edges should be crispy and center should be soft. Serve with vegetable stew or coconut milk.', ta: 'விளிம்புகள் மொறுமொறுப்பாகவும் மையம் மென்மையாகவும் இருக்க வேண்டும். காய்கறி ஸ்டூ அல்லது தேங்காய் பாலுடன் பரிமாறவும்.' } }
        ]
    }
];
