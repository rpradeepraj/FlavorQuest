// Dinner Recipes (10 recipes)
// Complete with detailed ingredients and step-by-step instructions

import { Recipe } from '../../types';

export const DINNER_RECIPES: Recipe[] = [
    {
        id: '41',
        name: { en: 'Soft Chapati', ta: 'மென்மையான சப்பாத்தி' },
        description: {
            en: 'Soft and pliable whole wheat flatbread, a North Indian staple that pairs perfectly with any curry or dal.',
            ta: 'மென்மையான நெகிழ்வான முழு கோதுமை ரொட்டி, எந்த கறி அல்லது பருப்புடனும் சிறப்பாக பொருந்தும் வட இந்திய உணவு.'
        },
        image: '/images/recipes/chapati.png',
        prepTime: 30,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 120,
        category: 'Dinner',
        isVeg: true,
        rating: 4.7,
        reviewCount: 2200,
        ingredients: [
            { name: { en: 'Whole Wheat Flour', ta: 'கோதுமை மாவு' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Oil/Ghee', ta: 'எண்ணெய்/நெய்' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Warm Water', ta: 'வெதுவெதுப்பான நீர்' }, amount: { en: '3/4 cup', ta: '3/4 கப்' } }
        ],
        instructions: [
            { text: { en: 'Mix flour, salt, and oil in a bowl. Add water gradually and knead into a soft, smooth dough.', ta: 'மாவு, உப்பு, எண்ணெய் ஒரு பாத்திரத்தில் கலக்கவும். நீர் சேர்த்து மென்மையான மாவாக பிசையவும்.' } },
            { text: { en: 'Cover with damp cloth and rest for 20-30 minutes. This makes chapatis softer.', ta: 'ஈரமான துணியால் மூடி 20-30 நிமிடம் ஓய்வு விடவும். இது சப்பாத்தியை மென்மையாக்கும்.' } },
            { text: { en: 'Divide into equal portions (8-10). Roll each into a ball.', ta: 'சம பகுதிகளாக (8-10) பிரிக்கவும். ஒவ்வொன்றையும் உருண்டையாக உருட்டவும்.' } },
            { text: { en: 'Dust with flour and roll each ball into a thin, even circle using a rolling pin.', ta: 'மாவில் புரட்டி ஒவ்வொரு உருண்டையையும் மெல்லிய, சம வட்டமாக தேய்க்கவும்.' } },
            { text: { en: 'Heat a tawa on medium-high. Place chapati and cook until bubbles appear.', ta: 'தவாவை நடுத்தர-அதிக தீயில் சூடாக்கவும். சப்பாத்தி போட்டு குமிழ்கள் தோன்றும் வரை சுடவும்.' } },
            { text: { en: 'Flip and cook other side. Press gently with a cloth - it should puff up.', ta: 'திருப்பி மறுபுறம் சுடவும். துணியால் மெதுவாக அழுத்தவும் - உப்ப வேண்டும்.' } },
            { text: { en: 'Apply ghee if desired. Serve hot with dal, curry, or sabzi.', ta: 'விரும்பினால் நெய் தடவவும். பருப்பு, கறி அல்லது சப்ஜியுடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '42',
        name: { en: 'Paneer Butter Masala', ta: 'பன்னீர் பட்டர் மசாலா' },
        description: {
            en: 'Creamy, rich tomato-based curry with soft paneer cubes. A restaurant-style North Indian favorite.',
            ta: 'கிரீமி, செழுமையான தக்காளி அடிப்படையிலான கறி மென்மையான பன்னீர் துண்டுகளுடன். ரெஸ்டாரண்ட் பாணி வட இந்திய விருப்பம்.'
        },
        image: '/images/recipes/paneer_butter_masala.png',
        prepTime: 40,
        servings: 4,
        spiceLevel: 'Medium',
        calories: 380,
        category: 'Dinner',
        isVeg: true,
        isTrending: true,
        rating: 4.9,
        reviewCount: 4500,
        ingredients: [
            { name: { en: 'Paneer', ta: 'பன்னீர்' }, amount: { en: '250g, cubed', ta: '250 கிராம், துண்டுகள்' } },
            { name: { en: 'Tomatoes', ta: 'தக்காளி' }, amount: { en: '4 large, pureed', ta: '4 பெரியது, அரைத்தது' } },
            { name: { en: 'Onion', ta: 'வெங்காயம்' }, amount: { en: '1 large, chopped', ta: '1 பெரியது, நறுக்கியது' } },
            { name: { en: 'Cashews', ta: 'முந்திரி' }, amount: { en: '15, soaked', ta: '15, ஊறவைத்தது' } },
            { name: { en: 'Heavy Cream', ta: 'ஹெவி கிரீம்' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Butter', ta: 'வெண்ணெய்' }, amount: { en: '3 tbsp', ta: '3 மேஜைக்கரண்டி' } },
            { name: { en: 'Kashmiri Red Chilli', ta: 'காஷ்மீரி மிளகாய்' }, amount: { en: '1.5 tsp', ta: '1.5 தேக்கரண்டி' } },
            { name: { en: 'Garam Masala', ta: 'கரம் மசாலா' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Kasuri Methi', ta: 'காசூரி மேத்தி' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Sugar', ta: 'சர்க்கரை' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Blend soaked cashews with little water to a smooth paste. Set aside.', ta: 'ஊறவைத்த முந்திரியை சிறிது நீருடன் மிருதுவான விழுதாக அரைக்கவும். ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Heat butter in a pan. Add onions and sauté until golden brown.', ta: 'கடாயில் வெண்ணெய் சூடாக்கவும். வெங்காயம் சேர்த்து பொன்னிறமாகும் வரை வதக்கவும்.' } },
            { text: { en: 'Add tomato puree, red chilli powder, and salt. Cook until oil separates.', ta: 'தக்காளி விழுது, மிளகாய் தூள், உப்பு சேர்க்கவும். எண்ணெய் பிரியும் வரை சமைக்கவும்.' } },
            { text: { en: 'Add cashew paste and 1 cup water. Simmer for 10 minutes.', ta: 'முந்திரி விழுது மற்றும் 1 கப் தண்ணீர் சேர்க்கவும். 10 நிமிடம் கொதிக்க விடவும்.' } },
            { text: { en: 'Add paneer cubes, cream, sugar, garam masala, and kasuri methi.', ta: 'பன்னீர் துண்டுகள், கிரீம், சர்க்கரை, கரம் மசாலா, காசூரி மேத்தி சேர்க்கவும்.' } },
            { text: { en: 'Simmer for 5 more minutes. Finish with a dollop of butter.', ta: 'மேலும் 5 நிமிடம் கொதிக்க விடவும். வெண்ணெயுடன் முடிக்கவும்.' } },
            { text: { en: 'Garnish with cream and serve hot with naan or roti.', ta: 'கிரீமுடன் அலங்கரித்து நான் அல்லது ரொட்டியுடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '48',
        name: { en: 'Butter Chicken', ta: 'பட்டர் சிக்கன்' },
        description: {
            en: 'Tender chicken in a velvety, buttery tomato-cream sauce. The iconic Punjabi dish loved worldwide.',
            ta: 'வெல்வெட் போன்ற வெண்ணெய் தக்காளி-கிரீம் சாஸில் மென்மையான சிக்கன். உலகம் முழுவதும் விரும்பப்படும் பஞ்சாபி உணவு.'
        },
        image: '/images/recipes/butter_chicken.png',
        prepTime: 50,
        servings: 4,
        spiceLevel: 'Medium',
        calories: 420,
        category: 'Dinner',
        isVeg: false,
        isTrending: true,
        rating: 4.9,
        reviewCount: 5200,
        ingredients: [
            { name: { en: 'Chicken (boneless)', ta: 'சிக்கன் (எலும்பில்லாத)' }, amount: { en: '500g', ta: '500 கிராம்' } },
            { name: { en: 'Yogurt', ta: 'தயிர்' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Tomatoes', ta: 'தக்காளி' }, amount: { en: '5 large, pureed', ta: '5 பெரியது, அரைத்தது' } },
            { name: { en: 'Butter', ta: 'வெண்ணெய்' }, amount: { en: '4 tbsp', ta: '4 மேஜைக்கரண்டி' } },
            { name: { en: 'Heavy Cream', ta: 'ஹெவி கிரீம்' }, amount: { en: '1/3 cup', ta: '1/3 கப்' } },
            { name: { en: 'Ginger-Garlic Paste', ta: 'இஞ்சி-பூண்டு விழுது' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Kashmiri Red Chilli', ta: 'காஷ்மீரி மிளகாய்' }, amount: { en: '2 tsp', ta: '2 தேக்கரண்டி' } },
            { name: { en: 'Garam Masala', ta: 'கரம் மசாலா' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Kasuri Methi', ta: 'காசூரி மேத்தி' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Sugar', ta: 'சர்க்கரை' }, amount: { en: '1.5 tsp', ta: '1.5 தேக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Marinate chicken with yogurt, half ginger-garlic paste, red chilli, and salt for 2 hours.', ta: 'சிக்கனை தயிர், பாதி இஞ்சி-பூண்டு விழுது, மிளகாய், உப்புடன் 2 மணிநேரம் ஊறவைக்கவும்.' } },
            { text: { en: 'Grill or pan-fry the marinated chicken until charred and cooked. Set aside.', ta: 'ஊறவைத்த சிக்கனை கருகும் வரையும் வெந்து வரையும் சுடவும். ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Melt butter in a pan. Add remaining ginger-garlic paste and sauté.', ta: 'கடாயில் வெண்ணெய் உருக்கவும். மீதமுள்ள இஞ்சி-பூண்டு விழுது சேர்த்து வதக்கவும்.' } },
            { text: { en: 'Add tomato puree, red chilli, and salt. Cook on low heat for 20 minutes.', ta: 'தக்காளி விழுது, மிளகாய், உப்பு சேர்க்கவும். 20 நிமிடம் மிதமான தீயில் சமைக்கவும்.' } },
            { text: { en: 'Blend and strain the sauce for a smooth consistency.', ta: 'மிருதுவான பதத்திற்கு சாஸை அரைத்து வடிகட்டவும்.' } },
            { text: { en: 'Add cream, sugar, garam masala, kasuri methi, and grilled chicken.', ta: 'கிரீம், சர்க்கரை, கரம் மசாலா, காசூரி மேத்தி, சுட்ட சிக்கன் சேர்க்கவும்.' } },
            { text: { en: 'Simmer for 10 minutes. Finish with butter and cream. Serve with naan.', ta: '10 நிமிடம் கொதிக்க விடவும். வெண்ணெய் மற்றும் கிரீமுடன் முடிக்கவும். நாணுடன் பரிமாறவும்.' } }
        ]
    },
    {
        id: '46',
        name: { en: 'Naan', ta: 'நான்' },
        description: {
            en: 'Soft, pillowy leavened Indian bread with a slight char. Perfect for scooping up curries and gravies.',
            ta: 'சிறிது கருகலுடன் மென்மையான புளிக்கவைத்த இந்திய ரொட்டி. கறிகள் மற்றும் க்ரேவிகளை எடுக்க சிறந்தது.'
        },
        image: '/images/recipes/naan.png',
        prepTime: 45,
        servings: 6,
        spiceLevel: 'Mild',
        calories: 180,
        category: 'Dinner',
        isVeg: true,
        rating: 4.8,
        reviewCount: 3100,
        ingredients: [
            { name: { en: 'All Purpose Flour', ta: 'மைதா' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Yogurt', ta: 'தயிர்' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Milk (warm)', ta: 'பால் (வெதுவெதுப்பான)' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Yeast', ta: 'ஈஸ்ட்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Sugar', ta: 'சர்க்கரை' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Baking Powder', ta: 'பேக்கிங் பவுடர்' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Butter (for brushing)', ta: 'வெண்ணெய் (தடவ)' }, amount: { en: 'as needed', ta: 'தேவையான அளவு' } },
            { name: { en: 'Nigella Seeds', ta: 'கருஞ்சீரகம்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Dissolve yeast and sugar in warm milk. Let it sit for 10 minutes until frothy.', ta: 'வெதுவெதுப்பான பாலில் ஈஸ்ட் மற்றும் சர்க்கரை கரைக்கவும். 10 நிமிடம் நுரை வரும் வரை வைக்கவும்.' } },
            { text: { en: 'Mix flour, salt, and baking powder. Add yeast mixture, yogurt, and oil.', ta: 'மாவு, உப்பு, பேக்கிங் பவுடர் கலக்கவும். ஈஸ்ட் கலவை, தயிர், எண்ணெய் சேர்க்கவும்.' } },
            { text: { en: 'Knead into a soft, sticky dough. Cover and let rise for 1-2 hours until doubled.', ta: 'மென்மையான ஒட்டும் மாவாக பிசையவும். மூடி 1-2 மணிநேரம் இரட்டிப்பாகும் வரை விடவும்.' } },
            { text: { en: 'Divide into 6-8 portions. Roll each into an oval shape.', ta: '6-8 பகுதிகளாக பிரிக்கவும். ஒவ்வொன்றையும் ஓவல் வடிவில் தேய்க்கவும்.' } },
            { text: { en: 'Sprinkle nigella seeds and press gently. Wet one side with water.', ta: 'கருஞ்சீரகம் தூவி மெதுவாக அழுத்தவும். ஒரு பக்கத்தை நீரால் நனைக்கவும்.' } },
            { text: { en: 'Heat a cast iron pan. Place naan wet side down. Cook until bubbles form.', ta: 'இரும்பு கடாயை சூடாக்கவும். நான் ஈரமான பக்கம் கீழாக போடவும். குமிழ்கள் வரும் வரை சுடவும்.' } },
            { text: { en: 'Flip and cook other side. Brush with butter and serve hot.', ta: 'திருப்பி மறுபுறம் சுடவும். வெண்ணெய் தடவி சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '49',
        name: { en: 'Palak Paneer', ta: 'பாலக் பன்னீர்' },
        description: {
            en: 'Creamy spinach curry with soft paneer cubes. A nutritious and delicious Punjabi vegetarian dish.',
            ta: 'மென்மையான பன்னீர் துண்டுகளுடன் கிரீமி கீரை கறி. ஊட்டச்சத்து நிறைந்த சுவையான பஞ்சாபி சைவ உணவு.'
        },
        image: '/images/recipes/palak_paneer.jpg',
        prepTime: 35,
        servings: 4,
        spiceLevel: 'Mild',
        calories: 320,
        category: 'Dinner',
        isVeg: true,
        rating: 4.8,
        reviewCount: 3800,
        ingredients: [
            { name: { en: 'Spinach (Palak)', ta: 'பாலக் கீரை' }, amount: { en: '500g', ta: '500 கிராம்' } },
            { name: { en: 'Paneer', ta: 'பன்னீர்' }, amount: { en: '200g, cubed', ta: '200 கிராம், துண்டுகள்' } },
            { name: { en: 'Onion', ta: 'வெங்காயம்' }, amount: { en: '1 medium', ta: '1 நடுத்தரம்' } },
            { name: { en: 'Tomato', ta: 'தக்காளி' }, amount: { en: '1 medium', ta: '1 நடுத்தரம்' } },
            { name: { en: 'Green Chillies', ta: 'பச்சை மிளகாய்' }, amount: { en: '2', ta: '2' } },
            { name: { en: 'Ginger-Garlic Paste', ta: 'இஞ்சி-பூண்டு விழுது' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Cream', ta: 'கிரீம்' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Butter', ta: 'வெண்ணெய்' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Cumin Seeds', ta: 'சீரகம்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Garam Masala', ta: 'கரம் மசாலா' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Blanch spinach in boiling water for 2 minutes. Immediately transfer to ice water.', ta: 'கீரையை கொதிக்கும் நீரில் 2 நிமிடம் போடவும். உடனடியாக ஐஸ் தண்ணீரில் போடவும்.' } },
            { text: { en: 'Drain and blend spinach with green chillies to a smooth puree. Set aside.', ta: 'வடிகட்டி கீரையை பச்சை மிளகாயுடன் மிருதுவாக அரைக்கவும். ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Heat butter. Add cumin seeds, then onions and sauté until golden.', ta: 'வெண்ணெய் சூடாக்கவும். சீரகம், பின் வெங்காயம் சேர்த்து பொன்னிறமாக வதக்கவும்.' } },
            { text: { en: 'Add ginger-garlic paste and tomato. Cook until tomato is soft.', ta: 'இஞ்சி-பூண்டு விழுது மற்றும் தக்காளி சேர்க்கவும். தக்காளி மென்மையாகும் வரை சமைக்கவும்.' } },
            { text: { en: 'Add spinach puree, salt, and simmer for 5 minutes.', ta: 'கீரை விழுது, உப்பு சேர்த்து 5 நிமிடம் கொதிக்க விடவும்.' } },
            { text: { en: 'Add paneer cubes, garam masala, and cream. Simmer for 3 more minutes.', ta: 'பன்னீர் துண்டுகள், கரம் மசாலா, கிரீம் சேர்க்கவும். மேலும் 3 நிமிடம் கொதிக்க விடவும்.' } },
            { text: { en: 'Garnish with cream swirl. Serve hot with roti or naan.', ta: 'கிரீம் சுழலுடன் அலங்கரிக்கவும். ரொட்டி அல்லது நாணுடன் சூடாக பரிமாறவும்.' } }
        ]
    }
];
