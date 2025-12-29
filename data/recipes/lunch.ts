// Lunch Recipes (22 recipes)
// Complete with detailed ingredients and step-by-step instructions

import { Recipe } from '../../types';

export const LUNCH_RECIPES: Recipe[] = [
    {
        id: '19',
        name: { en: 'Sambar', ta: 'சாம்பார்' },
        description: {
            en: 'Aromatic South Indian lentil stew with vegetables, tamarind, and authentic sambar powder. The heart of any South Indian meal.',
            ta: 'காய்கறிகள், புளி மற்றும் சாம்பார் பொடியுடன் தயாரிக்கப்படும் நறுமண தென்னிந்திய பருப்பு குழம்பு. எந்த தென்னிந்திய உணவின் இதயமும்.'
        },
        image: '/images/recipes/sambar.png',
        prepTime: 40,
        servings: 4,
        spiceLevel: 'Medium',
        calories: 180,
        category: 'Lunch',
        isVeg: true,
        isTrending: true,
        rating: 4.9,
        reviewCount: 3500,
        ingredients: [
            { name: { en: 'Toor Dal', ta: 'துவரம் பருப்பு' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Mixed Vegetables', ta: 'கலப்பு காய்கறிகள்' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Tamarind', ta: 'புளி' }, amount: { en: 'lemon size', ta: 'எலுமிச்சை அளவு' } },
            { name: { en: 'Sambar Powder', ta: 'சாம்பார் பொடி' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Mustard Seeds', ta: 'கடுகு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '2 sprigs', ta: '2 கொத்து' } },
            { name: { en: 'Asafoetida', ta: 'பெருங்காயம்' }, amount: { en: '1/4 tsp', ta: '1/4 தேக்கரண்டி' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: 'to taste', ta: 'சுவைக்கேற்ப' } }
        ],
        instructions: [
            { text: { en: 'Wash and pressure cook toor dal with turmeric until soft. Mash and set aside.', ta: 'துவரம் பருப்பை கழுவி மஞ்சள் சேர்த்து மென்மையாகும் வரை குக்கரில் வேகவைக்கவும். மசித்து ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Soak tamarind in warm water for 20 minutes. Extract thick juice and discard pulp.', ta: 'புளியை வெதுவெதுப்பான நீரில் 20 நிமிடம் ஊறவைக்கவும். கெட்டியான சாறு எடுத்து சக்கையை நீக்கவும்.' } },
            { text: { en: 'Cook vegetables in water until tender. Add tamarind extract and sambar powder.', ta: 'காய்கறிகளை தண்ணீரில் மென்மையாகும் வரை வேகவைக்கவும். புளி சாறு மற்றும் சாம்பார் பொடி சேர்க்கவும்.' } },
            { text: { en: 'Add the mashed dal, salt, and simmer for 10 minutes until well blended.', ta: 'மசித்த பருப்பு, உப்பு சேர்த்து 10 நிமிடம் நன்கு கலக்கும் வரை கொதிக்க விடவும்.' } },
            { text: { en: 'Heat oil, add mustard seeds, curry leaves, and asafoetida. Pour into sambar.', ta: 'எண்ணெய் சூடாக்கி கடுகு, கறிவேப்பிலை, பெருங்காயம் சேர்க்கவும். சாம்பாரில் ஊற்றவும்.' } },
            { text: { en: 'Garnish with coriander leaves. Serve hot with rice, idli, or dosa.', ta: 'கொத்தமல்லி இலைகளால் அலங்கரிக்கவும். சாதம், இட்லி அல்லது தோசையுடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '20',
        name: { en: 'Rasam', ta: 'ரசம்' },
        description: {
            en: 'Tangy, spicy South Indian soup with tamarind, tomatoes, and aromatic spices. A digestive and comforting accompaniment to rice.',
            ta: 'புளி, தக்காளி மற்றும் நறுமண மசாலாவுடன் புளிப்பான, காரமான தென்னிந்திய சூப். சாதத்துடன் ஜீரணத்திற்கு உதவும் ஆறுதலான உணவு.'
        },
        image: '/images/recipes/rasam.jpg',
        prepTime: 25,
        servings: 4,
        spiceLevel: 'Medium',
        calories: 80,
        category: 'Lunch',
        isVeg: true,
        rating: 4.8,
        reviewCount: 2890,
        ingredients: [
            { name: { en: 'Tamarind', ta: 'புளி' }, amount: { en: 'small lemon size', ta: 'சிறிய எலுமிச்சை அளவு' } },
            { name: { en: 'Tomatoes', ta: 'தக்காளி' }, amount: { en: '2 medium', ta: '2 நடுத்தரம்' } },
            { name: { en: 'Rasam Powder', ta: 'ரசம் பொடி' }, amount: { en: '1.5 tbsp', ta: '1.5 மேஜைக்கரண்டி' } },
            { name: { en: 'Toor Dal (cooked)', ta: 'துவரம் பருப்பு (வேகவைத்தது)' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Mustard Seeds', ta: 'கடுகு' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Cumin Seeds', ta: 'சீரகம்' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '1 sprig', ta: '1 கொத்து' } },
            { name: { en: 'Coriander Leaves', ta: 'கொத்தமல்லி' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Ghee', ta: 'நெய்' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Extract tamarind juice by soaking in warm water. Crush tomatoes.', ta: 'புளியை வெதுவெதுப்பான நீரில் ஊறவைத்து சாறு எடுக்கவும். தக்காளியை நசுக்கவும்.' } },
            { text: { en: 'Mix tamarind juice, crushed tomatoes, rasam powder, and 3 cups water in a pot.', ta: 'புளி சாறு, நசுக்கிய தக்காளி, ரசம் பொடி, 3 கப் தண்ணீர் ஒரு பாத்திரத்தில் கலக்கவும்.' } },
            { text: { en: 'Add salt and bring to a boil. Simmer for 10-15 minutes until flavors blend.', ta: 'உப்பு சேர்த்து கொதிக்க விடவும். 10-15 நிமிடம் சுவைகள் கலக்கும் வரை கொதிக்க விடவும்.' } },
            { text: { en: 'Add the cooked dal water and simmer for 5 more minutes.', ta: 'வேகவைத்த பருப்பு தண்ணீர் சேர்த்து மேலும் 5 நிமிடம் கொதிக்க விடவும்.' } },
            { text: { en: 'Heat ghee, add mustard seeds, cumin seeds, and curry leaves. Pour into rasam.', ta: 'நெய் சூடாக்கி கடுகு, சீரகம், கறிவேப்பிலை சேர்க்கவும். ரசத்தில் ஊற்றவும்.' } },
            { text: { en: 'Garnish with fresh coriander. Serve hot with rice.', ta: 'புதிய கொத்தமல்லியால் அலங்கரிக்கவும். சாதத்துடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '21',
        name: { en: 'Chettinad Chicken Curry', ta: 'செட்டிநாடு சிக்கன் கறி' },
        description: {
            en: 'Fiery and aromatic chicken curry from Chettinad region. Made with freshly ground spices and coconut for authentic flavor.',
            ta: 'செட்டிநாடு பகுதியின் காரமான நறுமண சிக்கன் கறி. புதிதாக அரைத்த மசாலா மற்றும் தேங்காயுடன் செய்யப்படுவது.'
        },
        image: '/images/recipes/chettinad_chicken.jpg',
        prepTime: 50,
        servings: 4,
        spiceLevel: 'Spicy',
        calories: 380,
        category: 'Lunch',
        isVeg: false,
        isTrending: true,
        rating: 4.9,
        reviewCount: 4200,
        ingredients: [
            { name: { en: 'Chicken', ta: 'சிக்கன்' }, amount: { en: '750g, curry cut', ta: '750 கிராம், கறி துண்டுகள்' } },
            { name: { en: 'Onion', ta: 'வெங்காயம்' }, amount: { en: '2 large, sliced', ta: '2 பெரியது, நறுக்கியது' } },
            { name: { en: 'Tomatoes', ta: 'தக்காளி' }, amount: { en: '2 medium, chopped', ta: '2 நடுத்தரம், நறுக்கியது' } },
            { name: { en: 'Fennel Seeds', ta: 'சோம்பு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Black Pepper', ta: 'மிளகு' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Dried Red Chillies', ta: 'காய்ந்த மிளகாய்' }, amount: { en: '6-8', ta: '6-8' } },
            { name: { en: 'Cinnamon', ta: 'பட்டை' }, amount: { en: '1 inch', ta: '1 அங்குலம்' } },
            { name: { en: 'Coconut (grated)', ta: 'தேங்காய் (துருவியது)' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '2 sprigs', ta: '2 கொத்து' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: '4 tbsp', ta: '4 மேஜைக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Dry roast fennel, pepper, red chillies, cinnamon, and coconut until aromatic. Cool and grind to a paste.', ta: 'சோம்பு, மிளகு, மிளகாய், பட்டை, தேங்காய் வாசனை வரும் வரை வறுக்கவும். ஆறவிட்டு விழுதாக அரைக்கவும்.' } },
            { text: { en: 'Marinate chicken with turmeric, salt, and half the ground masala for 30 minutes.', ta: 'சிக்கனை மஞ்சள், உப்பு மற்றும் பாதி அரைத்த மசாலாவுடன் 30 நிமிடம் ஊறவைக்கவும்.' } },
            { text: { en: 'Heat oil in a kadai. Add curry leaves and sliced onions. Sauté until golden.', ta: 'கடாயில் எண்ணெய் சூடாக்கவும். கறிவேப்பிலை மற்றும் வெங்காயம் சேர்த்து பொன்னிறமாகும் வரை வதக்கவும்.' } },
            { text: { en: 'Add tomatoes and cook until mushy. Add remaining ground masala.', ta: 'தக்காளி சேர்த்து குழையும் வரை சமைக்கவும். மீதமுள்ள அரைத்த மசாலா சேர்க்கவும்.' } },
            { text: { en: 'Add marinated chicken and stir well. Cook covered on low heat for 20-25 minutes.', ta: 'ஊறவைத்த சிக்கன் சேர்த்து நன்கு கலக்கவும். மூடி போட்டு 20-25 நிமிடம் மிதமான தீயில் சமைக்கவும்.' } },
            { text: { en: 'Open and cook until oil separates. Adjust seasoning. Serve with rice or roti.', ta: 'திறந்து எண்ணெய் பிரியும் வரை சமைக்கவும். சுவை சரிசெய்யவும். சாதம் அல்லது ரொட்டியுடன் பரிமாறவும்.' } }
        ]
    },
    {
        id: '22',
        name: { en: 'Vegetable Biryani', ta: 'காய்கறி பிரியாணி' },
        description: {
            en: 'Fragrant layered rice dish with mixed vegetables, aromatic spices, and fried onions. A vegetarian feast in itself.',
            ta: 'கலப்பு காய்கறிகள், நறுமண மசாலா மற்றும் வறுத்த வெங்காயத்துடன் நறுமணமான அடுக்கு சாதம். சைவ விருந்து.'
        },
        image: '/images/recipes/biryani.png',
        prepTime: 60,
        servings: 6,
        spiceLevel: 'Medium',
        calories: 350,
        category: 'Lunch',
        isVeg: true,
        rating: 4.8,
        reviewCount: 3800,
        ingredients: [
            { name: { en: 'Basmati Rice', ta: 'பாஸ்மதி அரிசி' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Mixed Vegetables', ta: 'கலப்பு காய்கறிகள்' }, amount: { en: '3 cups', ta: '3 கப்' } },
            { name: { en: 'Onions (sliced)', ta: 'வெங்காயம் (நறுக்கியது)' }, amount: { en: '3 large', ta: '3 பெரியது' } },
            { name: { en: 'Yogurt', ta: 'தயிர்' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Biryani Masala', ta: 'பிரியாணி மசாலா' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Mint Leaves', ta: 'புதினா இலைகள்' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Coriander Leaves', ta: 'கொத்தமல்லி' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Saffron', ta: 'குங்குமப்பூ' }, amount: { en: 'a pinch', ta: 'ஒரு சிட்டிகை' } },
            { name: { en: 'Ghee', ta: 'நெய்' }, amount: { en: '4 tbsp', ta: '4 மேஜைக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Soak basmati rice for 30 minutes. Parboil with whole spices until 70% cooked. Drain.', ta: 'பாஸ்மதி அரிசியை 30 நிமிடம் ஊறவைக்கவும். முழு மசாலாவுடன் 70% வேகும் வரை வேகவைக்கவும். வடிகட்டவும்.' } },
            { text: { en: 'Deep fry half the onions until golden brown. Set aside for garnishing.', ta: 'பாதி வெங்காயத்தை பொன்னிறமாகும் வரை பொரிக்கவும். அலங்காரத்திற்கு ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'In a pot, cook remaining onions until soft. Add vegetables, yogurt, biryani masala, and herbs.', ta: 'ஒரு பாத்திரத்தில் மீதமுள்ள வெங்காயத்தை மென்மையாகும் வரை சமைக்கவும். காய்கறிகள், தயிர், பிரியாணி மசாலா, இலைகள் சேர்க்கவும்.' } },
            { text: { en: 'Layer the partially cooked rice over the vegetable mixture. Drizzle saffron milk and ghee.', ta: 'காய்கறி கலவையின் மேல் பாதி வேகவைத்த சாதத்தை அடுக்கவும். குங்குமப்பூ பால் மற்றும் நெய் தெளிக்கவும்.' } },
            { text: { en: 'Cover with tight lid. Cook on dum (low heat) for 25-30 minutes.', ta: 'இறுக்கமான மூடியுடன் மூடவும். 25-30 நிமிடம் தம்மில் (மிதமான தீயில்) சமைக்கவும்.' } },
            { text: { en: 'Gently mix. Garnish with fried onions and serve with raita.', ta: 'மெதுவாக கலக்கவும். வறுத்த வெங்காயத்தால் அலங்கரித்து ரைத்தாவுடன் பரிமாறவும்.' } }
        ]
    },
    {
        id: '26',
        name: { en: 'Lemon Rice', ta: 'எலுமிச்சை சாதம்' },
        description: {
            en: 'Tangy and flavorful rice tossed with lemon juice, peanuts, and tempered spices. A quick South Indian lunch favorite.',
            ta: 'எலுமிச்சை சாறு, வேர்க்கடலை மற்றும் தாளித்த மசாலாவுடன் புளிப்பான சுவையான சாதம். விரைவான தென்னிந்திய மதிய உணவு.'
        },
        image: '/images/recipes/lemon_rice.jpg',
        prepTime: 20,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 280,
        category: 'Lunch',
        isVeg: true,
        rating: 4.6,
        reviewCount: 1890,
        ingredients: [
            { name: { en: 'Cooked Rice', ta: 'சாதம்' }, amount: { en: '3 cups', ta: '3 கப்' } },
            { name: { en: 'Lemon Juice', ta: 'எலுமிச்சை சாறு' }, amount: { en: '3 tbsp', ta: '3 மேஜைக்கரண்டி' } },
            { name: { en: 'Peanuts', ta: 'வேர்க்கடலை' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Turmeric Powder', ta: 'மஞ்சள் தூள்' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Mustard Seeds', ta: 'கடுகு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Urad Dal', ta: 'உளுத்தம் பருப்பு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Chana Dal', ta: 'கடலைப்பருப்பு' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Green Chillies', ta: 'பச்சை மிளகாய்' }, amount: { en: '2, slit', ta: '2, கீறியது' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '2 sprigs', ta: '2 கொத்து' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: '3 tbsp', ta: '3 மேஜைக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Cook rice and spread on a plate to cool. Ensure grains are separate.', ta: 'சாதம் சமைத்து தட்டில் பரப்பி ஆறவிடவும். அரிசி தனித்தனியாக இருக்க வேண்டும்.' } },
            { text: { en: 'Heat oil in a kadai. Add mustard seeds and let them splutter.', ta: 'கடாயில் எண்ணெய் சூடாக்கவும். கடுகு சேர்த்து வெடிக்க விடவும்.' } },
            { text: { en: 'Add urad dal, chana dal, and peanuts. Fry until golden.', ta: 'உளுந்து, கடலைப்பருப்பு, வேர்க்கடலை சேர்க்கவும். பொன்னிறமாகும் வரை வறுக்கவும்.' } },
            { text: { en: 'Add green chillies, curry leaves, and turmeric. Sauté for 30 seconds.', ta: 'பச்சை மிளகாய், கறிவேப்பிலை, மஞ்சள் சேர்க்கவும். 30 விநாடி வதக்கவும்.' } },
            { text: { en: 'Add the cooled rice and salt. Mix gently without breaking grains.', ta: 'ஆறிய சாதம் மற்றும் உப்பு சேர்க்கவும். அரிசி உடையாமல் மெதுவாக கலக்கவும்.' } },
            { text: { en: 'Turn off heat. Add lemon juice and mix well. Serve with papad and pickle.', ta: 'அடுப்பை அணைக்கவும். எலுமிச்சை சாறு சேர்த்து நன்கு கலக்கவும். பப்படம் மற்றும் ஊறுகாயுடன் பரிமாறவும்.' } }
        ]
    },
    {
        id: '27',
        name: { en: 'Tamarind Rice (Puliyodarai)', ta: 'புளியோதரை' },
        description: {
            en: 'Temple-style tangy rice with tamarind paste, sesame, and aromatic spices. A traditional Tamil Nadu prasadam.',
            ta: 'புளி விழுது, எள், நறுமண மசாலாவுடன் கோயில் பாணி புளிப்பான சாதம். பாரம்பரிய தமிழ்நாடு பிரசாதம்.'
        },
        image: '/images/recipes/tamarind_rice.jpg',
        prepTime: 40,
        servings: 4,
        spiceLevel: 'Medium',
        calories: 300,
        category: 'Lunch',
        isVeg: true,
        rating: 4.7,
        reviewCount: 2100,
        ingredients: [
            { name: { en: 'Cooked Rice', ta: 'சாதம்' }, amount: { en: '3 cups', ta: '3 கப்' } },
            { name: { en: 'Tamarind (seedless)', ta: 'புளி (விதையில்லாத)' }, amount: { en: '1 lemon size', ta: '1 எலுமிச்சை அளவு' } },
            { name: { en: 'Jaggery', ta: 'வெல்லம்' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Sesame Seeds', ta: 'எள்' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Peanuts', ta: 'வேர்க்கடலை' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Dried Red Chillies', ta: 'காய்ந்த மிளகாய்' }, amount: { en: '4', ta: '4' } },
            { name: { en: 'Fenugreek Seeds', ta: 'வெந்தயம்' }, amount: { en: '1/4 tsp', ta: '1/4 தேக்கரண்டி' } },
            { name: { en: 'Sesame Oil', ta: 'நல்லெண்ணெய்' }, amount: { en: '4 tbsp', ta: '4 மேஜைக்கரண்டி' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '2 sprigs', ta: '2 கொத்து' } }
        ],
        instructions: [
            { text: { en: 'Soak tamarind in warm water for 20 minutes. Extract thick, concentrated juice.', ta: 'புளியை வெதுவெதுப்பான நீரில் 20 நிமிடம் ஊறவைக்கவும். கெட்டியான சாறு எடுக்கவும்.' } },
            { text: { en: 'Dry roast sesame seeds, fenugreek, and red chillies. Grind to a powder.', ta: 'எள், வெந்தயம், மிளகாய் வறுக்கவும். பொடியாக அரைக்கவும்.' } },
            { text: { en: 'Heat sesame oil. Add peanuts and fry until golden. Remove and set aside.', ta: 'நல்லெண்ணெய் சூடாக்கவும். வேர்க்கடலை பொன்னிறமாக வறுத்து எடுக்கவும்.' } },
            { text: { en: 'In the same oil, add mustard, curry leaves, turmeric, and asafoetida.', ta: 'அதே எண்ணெயில் கடுகு, கறிவேப்பிலை, மஞ்சள், பெருங்காயம் சேர்க்கவும்.' } },
            { text: { en: 'Add tamarind extract, jaggery, ground powder, and salt. Cook until thick.', ta: 'புளி சாறு, வெல்லம், அரைத்த பொடி, உப்பு சேர்க்கவும். கெட்டியாகும் வரை சமைக்கவும்.' } },
            { text: { en: 'Add rice and peanuts. Mix well. Let it sit for 30 minutes for flavors to blend.', ta: 'சாதம் மற்றும் வேர்க்கடலை சேர்க்கவும். நன்கு கலக்கவும். சுவை கலக்க 30 நிமிடம் வைக்கவும்.' } }
        ]
    }
];
