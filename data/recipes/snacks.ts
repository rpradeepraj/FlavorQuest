// Snacks Recipes (10 recipes)
// Complete with detailed ingredients and step-by-step instructions

import { Recipe } from '../../types';

export const SNACKS_RECIPES: Recipe[] = [
    {
        id: '51',
        name: { en: 'Samosa', ta: 'சமோசா' },
        description: {
            en: 'Crispy triangular pastry filled with spiced potato and pea mixture. India\'s most iconic street food snack.',
            ta: 'மசாலா உருளை மற்றும் பட்டாணி கலவை நிரப்பிய மொறுமொறுப்பான முக்கோண பண்டம். இந்தியாவின் மிகப் புகழ்பெற்ற தெரு உணவு.'
        },
        image: '/images/recipes/samosa.png',
        prepTime: 60,
        servings: 8,
        spiceLevel: 'Medium',
        calories: 180,
        category: 'Snacks',
        isVeg: true,
        isTrending: true,
        rating: 4.9,
        reviewCount: 4200,
        ingredients: [
            { name: { en: 'All Purpose Flour', ta: 'மைதா' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Potatoes (boiled)', ta: 'உருளை (வேகவைத்தது)' }, amount: { en: '4 medium', ta: '4 நடுத்தரம்' } },
            { name: { en: 'Green Peas', ta: 'பச்சை பட்டாணி' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Cumin Seeds', ta: 'சீரகம்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Garam Masala', ta: 'கரம் மசாலா' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Amchur Powder', ta: 'மாங்காய் தூள்' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Green Chillies', ta: 'பச்சை மிளகாய்' }, amount: { en: '2', ta: '2' } },
            { name: { en: 'Coriander Leaves', ta: 'கொத்தமல்லி' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: 'for frying', ta: 'பொரிக்க' } }
        ],
        instructions: [
            { text: { en: 'Make dough with flour, salt, oil, and water. Knead stiff. Rest for 30 minutes.', ta: 'மாவு, உப்பு, எண்ணெய், நீரால் மாவு செய்யவும். கெட்டியாக பிசையவும். 30 நிமிடம் ஓய்வு விடவும்.' } },
            { text: { en: 'For filling: Mash potatoes coarsely. Heat oil, add cumin, green chillies, and peas.', ta: 'பூரணத்திற்கு: உருளையை கரகரப்பாக மசிக்கவும். எண்ணெயில் சீரகம், மிளகாய், பட்டாணி சேர்க்கவும்.' } },
            { text: { en: 'Add potatoes, all spices, and coriander. Mix well and cool completely.', ta: 'உருளை, எல்லா மசாலா, கொத்தமல்லி சேர்க்கவும். நன்கு கலந்து முழுவதும் ஆறவிடவும்.' } },
            { text: { en: 'Divide dough into balls. Roll each into an oval and cut in half.', ta: 'மாவை உருண்டைகளாக பிரிக்கவும். ஒவ்வொன்றையும் ஓவலாக தேய்த்து பாதியாக வெட்டவும்.' } },
            { text: { en: 'Form a cone with each semi-circle. Fill with potato mixture. Seal edges with water.', ta: 'ஒவ்வொரு அரை வட்டத்தையும் கூம்பாக செய்யவும். உருளை கலவை நிரப்பவும். நீரால் ஓரங்களை ஒட்டவும்.' } },
            { text: { en: 'Heat oil on medium. Fry samosas in batches until golden and crispy.', ta: 'எண்ணெயை நடுத்தர தீயில் சூடாக்கவும். சமோசாக்களை பொன்னிறமாகி மொறுமொறுப்பாகும் வரை பொரிக்கவும்.' } },
            { text: { en: 'Drain and serve hot with mint chutney and tamarind chutney.', ta: 'வடிகட்டி புதினா சட்னி மற்றும் புளி சட்னியுடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '52',
        name: { en: 'Onion Pakoda', ta: 'வெங்காய பக்கோடா' },
        description: {
            en: 'Crispy deep-fried fritters made with sliced onions and spiced chickpea batter. Perfect monsoon snack.',
            ta: 'நறுக்கிய வெங்காயம் மற்றும் மசாலா கடலை மாவில் செய்யப்படும் மொறுமொறுப்பான பொரித்த பக்கோடா. சிறந்த மழைக்கால சிற்றுண்டி.'
        },
        image: '/images/recipes/onion_pakoda.jpg',
        prepTime: 25,
        servings: 4,
        spiceLevel: 'Medium',
        calories: 150,
        category: 'Snacks',
        isVeg: true,
        rating: 4.7,
        reviewCount: 2800,
        ingredients: [
            { name: { en: 'Onions (sliced)', ta: 'வெங்காயம் (நறுக்கியது)' }, amount: { en: '2 large', ta: '2 பெரியது' } },
            { name: { en: 'Besan (gram flour)', ta: 'கடலை மாவு' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Rice Flour', ta: 'அரிசி மாவு' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Red Chilli Powder', ta: 'மிளகாய் தூள்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Cumin Seeds', ta: 'சீரகம்' }, amount: { en: '1/2 tsp', ta: '1/2 தேக்கரண்டி' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '1 sprig', ta: '1 கொத்து' } },
            { name: { en: 'Baking Soda', ta: 'சோடா உப்பு' }, amount: { en: 'a pinch', ta: 'ஒரு சிட்டிகை' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: 'for frying', ta: 'பொரிக்க' } }
        ],
        instructions: [
            { text: { en: 'Slice onions thinly and add salt. Let sit for 10 minutes to release moisture.', ta: 'வெங்காயத்தை மெல்லியதாக நறுக்கி உப்பு சேர்க்கவும். ஈரம் வெளியேற 10 நிமிடம் வைக்கவும்.' } },
            { text: { en: 'Add besan, rice flour, red chilli, cumin, curry leaves, and baking soda.', ta: 'கடலை மாவு, அரிசி மாவு, மிளகாய், சீரகம், கறிவேப்பிலை, சோடா சேர்க்கவும்.' } },
            { text: { en: 'Mix well. Add very little water if needed - the moisture from onions should be enough.', ta: 'நன்கு கலக்கவும். தேவைப்பட்டால் மிகக் குறைவான நீர் சேர்க்கவும் - வெங்காய ஈரம் போதுமானது.' } },
            { text: { en: 'Heat oil in a kadai on medium flame. Test by dropping a small portion.', ta: 'கடாயில் எண்ணெயை நடுத்தர தீயில் சூடாக்கவும். சிறிய பகுதி போட்டு சோதிக்கவும்.' } },
            { text: { en: 'Drop small portions of the mixture into hot oil. Don\'t overcrowd.', ta: 'கலவையின் சிறிய பகுதிகளை சூடான எண்ணெயில் போடவும். அதிகமாக போடாதீர்கள்.' } },
            { text: { en: 'Fry on medium heat, turning occasionally, until golden brown and crispy.', ta: 'நடுத்தர தீயில் அவ்வப்போது திருப்பி பொன்னிறமாகி மொறுமொறுப்பாகும் வரை பொரிக்கவும்.' } },
            { text: { en: 'Drain on paper towels. Serve hot with coconut chutney or ketchup.', ta: 'காகிதத்தில் வடிகட்டவும். தேங்காய் சட்னி அல்லது கெட்ச்சப்புடன் சூடாக பரிமாறவும்.' } }
        ]
    },
    {
        id: '53',
        name: { en: 'Murukku', ta: 'முறுக்கு' },
        description: {
            en: 'Crunchy, spiral-shaped savory snack made from rice and urad dal flour. A festive South Indian treat.',
            ta: 'அரிசி மற்றும் உளுத்த மாவில் செய்யப்படும் மொறுமொறுப்பான சுழல் வடிவ சிற்றுண்டி. பண்டிகை கால தென்னிந்திய சுவை.'
        },
        image: '/images/recipes/murukku.jpg',
        prepTime: 45,
        servings: 20,
        spiceLevel: 'Mild',
        calories: 80,
        category: 'Snacks',
        isVeg: true,
        rating: 4.6,
        reviewCount: 1890,
        ingredients: [
            { name: { en: 'Rice Flour', ta: 'அரிசி மாவு' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Urad Dal Flour', ta: 'உளுத்த மாவு' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Butter', ta: 'வெண்ணெய்' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Cumin Seeds', ta: 'சீரகம்' }, amount: { en: '1 tsp', ta: '1 தேக்கரண்டி' } },
            { name: { en: 'Sesame Seeds', ta: 'எள்' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Asafoetida', ta: 'பெருங்காயம்' }, amount: { en: '1/4 tsp', ta: '1/4 தேக்கரண்டி' } },
            { name: { en: 'Salt', ta: 'உப்பு' }, amount: { en: 'to taste', ta: 'சுவைக்கேற்ப' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: 'for frying', ta: 'பொரிக்க' } }
        ],
        instructions: [
            { text: { en: 'Mix rice flour, urad dal flour, butter, cumin, sesame, asafoetida, and salt.', ta: 'அரிசி மாவு, உளுத்த மாவு, வெண்ணெய், சீரகம், எள், பெருங்காயம், உப்பு கலக்கவும்.' } },
            { text: { en: 'Add hot water gradually and knead into a smooth, pliable dough.', ta: 'சூடான நீர் படிப்படியாக சேர்த்து மென்மையான நெகிழ்வான மாவாக பிசையவும்.' } },
            { text: { en: 'Fill the murukku press with dough. Use the star-shaped disc.', ta: 'முறுக்கு அச்சில் மாவு நிரப்பவும். நட்சத்திர வடிவ தட்டை பயன்படுத்தவும்.' } },
            { text: { en: 'Heat oil in a kadai. When hot, press murukku in a spiral shape directly into oil.', ta: 'கடாயில் எண்ணெய் சூடாக்கவும். சூடாகும் போது நேரடியாக எண்ணெயில் சுழல் வடிவில் அழுத்தவும்.' } },
            { text: { en: 'Fry on medium heat until bubbles stop and murukku turns golden.', ta: 'குமிழ்கள் நிற்கும் வரையும் முறுக்கு பொன்னிறமாகும் வரையும் நடுத்தர தீயில் பொரிக்கவும்.' } },
            { text: { en: 'Flip once and fry till crispy on both sides. Drain on paper towels.', ta: 'ஒரு முறை திருப்பி இருபுறமும் மொறுமொறுப்பாகும் வரை பொரிக்கவும். காகிதத்தில் வடிகட்டவும்.' } },
            { text: { en: 'Cool completely before storing in airtight containers. Stays crisp for weeks.', ta: 'காற்றுப்புகா பாத்திரத்தில் சேமிக்கும் முன் முழுவதும் ஆறவிடவும். வாரங்களுக்கு மொறுமொறுப்பாக இருக்கும்.' } }
        ]
    },
    {
        id: '58',
        name: { en: 'Chicken 65', ta: 'சிக்கன் 65' },
        description: {
            en: 'Spicy, deep-fried chicken bites with a unique blend of South Indian spices. Restaurant-style appetizer.',
            ta: 'தனித்துவமான தென்னிந்திய மசாலா கலவையுடன் காரமான பொரித்த சிக்கன் துண்டுகள். ரெஸ்டாரண்ட் பாணி முன்னோடி உணவு.'
        },
        image: '/images/recipes/chicken_65.png',
        prepTime: 40,
        servings: 4,
        spiceLevel: 'Spicy',
        calories: 280,
        category: 'Snacks',
        isVeg: false,
        isTrending: true,
        rating: 4.9,
        reviewCount: 5100,
        ingredients: [
            { name: { en: 'Chicken (boneless)', ta: 'சிக்கன் (எலும்பில்லாத)' }, amount: { en: '500g, cubed', ta: '500 கிராம், துண்டுகள்' } },
            { name: { en: 'Yogurt', ta: 'தயிர்' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Corn Flour', ta: 'சோள மாவு' }, amount: { en: '3 tbsp', ta: '3 மேஜைக்கரண்டி' } },
            { name: { en: 'Rice Flour', ta: 'அரிசி மாவு' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Kashmiri Red Chilli', ta: 'காஷ்மீரி மிளகாய்' }, amount: { en: '2 tsp', ta: '2 தேக்கரண்டி' } },
            { name: { en: 'Ginger-Garlic Paste', ta: 'இஞ்சி-பூண்டு விழுது' }, amount: { en: '1 tbsp', ta: '1 மேஜைக்கரண்டி' } },
            { name: { en: 'Curry Leaves', ta: 'கறிவேப்பிலை' }, amount: { en: '2 sprigs', ta: '2 கொத்து' } },
            { name: { en: 'Egg', ta: 'முட்டை' }, amount: { en: '1', ta: '1' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: 'for frying', ta: 'பொரிக்க' } }
        ],
        instructions: [
            { text: { en: 'Marinate chicken with yogurt, ginger-garlic paste, red chilli, salt, and egg for 1 hour.', ta: 'சிக்கனை தயிர், இஞ்சி-பூண்டு விழுது, மிளகாய், உப்பு, முட்டையுடன் 1 மணிநேரம் ஊறவைக்கவும்.' } },
            { text: { en: 'Add corn flour and rice flour to the marinated chicken. Mix well.', ta: 'ஊறவைத்த சிக்கனில் சோள மாவு மற்றும் அரிசி மாவு சேர்க்கவும். நன்கு கலக்கவும்.' } },
            { text: { en: 'Heat oil in a kadai. The oil should be hot but not smoking.', ta: 'கடாயில் எண்ணெய் சூடாக்கவும். எண்ணெய் சூடாக இருக்க வேண்டும் ஆனால் புகை வரக்கூடாது.' } },
            { text: { en: 'Fry chicken pieces in batches until golden and cooked through. Drain.', ta: 'சிக்கன் துண்டுகளை பொன்னிறமாகி நன்கு வேகும் வரை பொரிக்கவும். வடிகட்டவும்.' } },
            { text: { en: 'For tempering: Heat 2 tbsp oil, add curry leaves and dried red chillies.', ta: 'தாளிக்க: 2 மேஜைக்கரண்டி எண்ணெயில் கறிவேப்பிலை மற்றும் காய்ந்த மிளகாய் சேர்க்கவும்.' } },
            { text: { en: 'Add fried chicken and toss well. Squeeze lime juice if desired.', ta: 'பொரித்த சிக்கன் சேர்த்து நன்கு கலக்கவும். விரும்பினால் எலுமிச்சை சாறு பிழியவும்.' } },
            { text: { en: 'Garnish with coriander. Serve hot as starter with onion rings.', ta: 'கொத்தமல்லியால் அலங்கரிக்கவும். வெங்காய வளையங்களுடன் ஸ்டார்ட்டராக சூடாக பரிமாறவும்.' } }
        ]
    }
];
