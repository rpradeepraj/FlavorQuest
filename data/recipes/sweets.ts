// Sweets Recipes (10 recipes)
// Complete with detailed ingredients and step-by-step instructions

import { Recipe } from '../../types';

export const SWEETS_RECIPES: Recipe[] = [
    {
        id: '67',
        name: { en: 'Semiya Payasam', ta: 'சேமியா பாயசம்' },
        description: {
            en: 'Creamy vermicelli pudding cooked in milk with cardamom, cashews, and raisins. A classic South Indian dessert.',
            ta: 'பாலில் ஏலக்காய், முந்திரி, திராட்சையுடன் சமைத்த கிரீமி சேமியா பாயசம். கிளாசிக் தென்னிந்திய இனிப்பு.'
        },
        image: '/images/recipes/payasam.jpg',
        prepTime: 30,
        servings: 6,
        spiceLevel: 'Mild',
        calories: 280,
        category: 'Sweets',
        isVeg: true,
        rating: 4.8,
        reviewCount: 2400,
        ingredients: [
            { name: { en: 'Vermicelli (Semiya)', ta: 'சேமியா' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Milk', ta: 'பால்' }, amount: { en: '4 cups', ta: '4 கப்' } },
            { name: { en: 'Sugar', ta: 'சர்க்கரை' }, amount: { en: '3/4 cup', ta: '3/4 கப்' } },
            { name: { en: 'Ghee', ta: 'நெய்' }, amount: { en: '3 tbsp', ta: '3 மேஜைக்கரண்டி' } },
            { name: { en: 'Cashews', ta: 'முந்திரி' }, amount: { en: '15', ta: '15' } },
            { name: { en: 'Raisins', ta: 'திராட்சை' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Cardamom', ta: 'ஏலக்காய்' }, amount: { en: '3, powdered', ta: '3, பொடி' } },
            { name: { en: 'Saffron', ta: 'குங்குமப்பூ' }, amount: { en: 'a pinch', ta: 'ஒரு சிட்டிகை' } }
        ],
        instructions: [
            { text: { en: 'Heat ghee in a pan. Add cashews and raisins, fry until golden. Set aside.', ta: 'கடாயில் நெய் சூடாக்கவும். முந்திரி மற்றும் திராட்சை சேர்த்து பொன்னிறமாக வறுக்கவும். ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'In the same ghee, roast vermicelli on low heat until light golden and aromatic.', ta: 'அதே நெய்யில் சேமியாவை வெளிர் பொன்னிறமாகவும் வாசனை வரும் வரையும் மிதமான தீயில் வறுக்கவும்.' } },
            { text: { en: 'Boil milk in a heavy-bottomed pan. Add roasted vermicelli.', ta: 'கனமான பாத்திரத்தில் பால் கொதிக்க விடவும். வறுத்த சேமியா சேர்க்கவும்.' } },
            { text: { en: 'Cook on low heat, stirring occasionally, until vermicelli is soft and milk thickens.', ta: 'சேமியா மென்மையாகவும் பால் கெட்டியாகவும் மிதமான தீயில் அவ்வப்போது கிளறி சமைக்கவும்.' } },
            { text: { en: 'Add sugar and cardamom powder. Mix well. Cook for 5 more minutes.', ta: 'சர்க்கரை மற்றும் ஏலக்காய் தூள் சேர்க்கவும். நன்கு கலக்கவும். மேலும் 5 நிமிடம் சமைக்கவும்.' } },
            { text: { en: 'Add saffron soaked in warm milk for color and aroma.', ta: 'நிறம் மற்றும் வாசனைக்கு வெதுவெதுப்பான பாலில் ஊறவைத்த குங்குமப்பூ சேர்க்கவும்.' } },
            { text: { en: 'Garnish with fried cashews and raisins. Serve warm or chilled.', ta: 'வறுத்த முந்திரி மற்றும் திராட்சையால் அலங்கரிக்கவும். சூடாகவோ குளிர்ச்சியாகவோ பரிமாறவும்.' } }
        ]
    },
    {
        id: '69',
        name: { en: 'Besan Ladoo', ta: 'கடலை மாவு உருண்டை' },
        description: {
            en: 'Sweet, melt-in-mouth balls made from roasted gram flour, ghee, and sugar. A beloved Indian festival sweet.',
            ta: 'வறுத்த கடலை மாவு, நெய் மற்றும் சர்க்கரையில் செய்யப்படும் இனிப்பான வாயில் கரையும் உருண்டைகள். அன்பான இந்திய பண்டிகை இனிப்பு.'
        },
        image: '/images/recipes/besan_ladoo.jpg',
        prepTime: 35,
        servings: 15,
        spiceLevel: 'Mild',
        calories: 120,
        category: 'Sweets',
        isVeg: true,
        rating: 4.7,
        reviewCount: 2100,
        ingredients: [
            { name: { en: 'Besan (gram flour)', ta: 'கடலை மாவு' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Ghee', ta: 'நெய்' }, amount: { en: '3/4 cup', ta: '3/4 கப்' } },
            { name: { en: 'Powdered Sugar', ta: 'பொடித்த சர்க்கரை' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Cardamom', ta: 'ஏலக்காய்' }, amount: { en: '4, powdered', ta: '4, பொடி' } },
            { name: { en: 'Cashews (chopped)', ta: 'முந்திரி (நறுக்கியது)' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Almonds (chopped)', ta: 'பாதாம் (நறுக்கியது)' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Heat ghee in a heavy-bottomed kadai on low flame.', ta: 'கனமான கடாயில் நெய்யை மிதமான தீயில் சூடாக்கவும்.' } },
            { text: { en: 'Add besan and roast on low heat, stirring continuously for 15-20 minutes.', ta: 'கடலை மாவு சேர்த்து 15-20 நிமிடம் தொடர்ந்து கிளறி மிதமான தீயில் வறுக்கவும்.' } },
            { text: { en: 'Roast until deep golden brown and aromatic. The ghee will separate.', ta: 'அடர் பொன்னிறமாகவும் வாசனை வரும் வரையும் வறுக்கவும். நெய் பிரியும்.' } },
            { text: { en: 'Turn off heat. Let it cool for 10 minutes until warm but not hot.', ta: 'அடுப்பை அணைக்கவும். 10 நிமிடம் சூடாக ஆனால் வெப்பமாக இல்லாமல் ஆறவிடவும்.' } },
            { text: { en: 'Add powdered sugar, cardamom, and nuts. Mix well.', ta: 'பொடித்த சர்க்கரை, ஏலக்காய், கொட்டைகள் சேர்க்கவும். நன்கு கலக்கவும்.' } },
            { text: { en: 'When mixture is still slightly warm, shape into small balls using your palms.', ta: 'கலவை சற்று சூடாக இருக்கும் போது உள்ளங்கையால் சிறிய உருண்டைகளாக செய்யவும்.' } },
            { text: { en: 'Let cool completely. Store in airtight container for up to 2 weeks.', ta: 'முழுவதும் ஆறவிடவும். காற்றுப்புகா பாத்திரத்தில் 2 வாரம் வரை சேமிக்கவும்.' } }
        ]
    },
    {
        id: '71',
        name: { en: 'Gulab Jamun', ta: 'குலாப் ஜாமூன்' },
        description: {
            en: 'Deep-fried milk dumplings soaked in rose-flavored sugar syrup. India\'s most beloved dessert.',
            ta: 'ரோஜா சுவையுள்ள சர்க்கரை சிரப்பில் ஊறவைத்த பொரித்த பால் உருண்டைகள். இந்தியாவின் மிகவும் விரும்பப்படும் இனிப்பு.'
        },
        image: '/images/recipes/gulab_jamun.png',
        prepTime: 45,
        servings: 12,
        spiceLevel: 'Mild',
        calories: 180,
        category: 'Sweets',
        isVeg: true,
        isTrending: true,
        rating: 4.9,
        reviewCount: 4800,
        ingredients: [
            { name: { en: 'Milk Powder', ta: 'பால் தூள்' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'All Purpose Flour', ta: 'மைதா' }, amount: { en: '1/4 cup', ta: '1/4 கப்' } },
            { name: { en: 'Baking Soda', ta: 'சோடா உப்பு' }, amount: { en: '1/4 tsp', ta: '1/4 தேக்கரண்டி' } },
            { name: { en: 'Ghee (melted)', ta: 'நெய் (உருக்கியது)' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Milk', ta: 'பால்' }, amount: { en: '3-4 tbsp', ta: '3-4 மேஜைக்கரண்டி' } },
            { name: { en: 'Sugar', ta: 'சர்க்கரை' }, amount: { en: '2 cups', ta: '2 கப்' } },
            { name: { en: 'Rose Water', ta: 'பன்னீர்' }, amount: { en: '2 tsp', ta: '2 தேக்கரண்டி' } },
            { name: { en: 'Cardamom', ta: 'ஏலக்காய்' }, amount: { en: '2, crushed', ta: '2, நசுக்கியது' } },
            { name: { en: 'Oil/Ghee', ta: 'எண்ணெய்/நெய்' }, amount: { en: 'for frying', ta: 'பொரிக்க' } }
        ],
        instructions: [
            { text: { en: 'Make sugar syrup: Boil sugar with 1.5 cups water until one-string consistency. Add cardamom and rose water.', ta: 'சர்க்கரை பாகு: சர்க்கரையை 1.5 கப் நீருடன் ஒரு கம்பி பதம் வரும் வரை கொதிக்க விடவும். ஏலக்காய் மற்றும் பன்னீர் சேர்க்கவும்.' } },
            { text: { en: 'Mix milk powder, flour, and baking soda. Add melted ghee and mix.', ta: 'பால் தூள், மாவு, சோடா கலக்கவும். உருக்கிய நெய் சேர்த்து கலக்கவும்.' } },
            { text: { en: 'Add milk gradually to form a soft, smooth dough. Don\'t over-knead.', ta: 'மென்மையான மாவு உருவாக பால் படிப்படியாக சேர்க்கவும். அதிகமாக பிசையாதீர்கள்.' } },
            { text: { en: 'Divide into 12-14 small balls. Roll smooth - no cracks should remain.', ta: '12-14 சிறிய உருண்டைகளாக பிரிக்கவும். விரிசல் இல்லாமல் மென்மையாக உருட்டவும்.' } },
            { text: { en: 'Heat oil/ghee on low-medium. The oil should not be too hot.', ta: 'எண்ணெய்/நெய்யை மிதமான-குறைந்த தீயில் சூடாக்கவும். எண்ணெய் மிகவும் சூடாக இருக்கக்கூடாது.' } },
            { text: { en: 'Fry jamuns on low heat, turning constantly, until deep brown all over.', ta: 'ஜாமூன்களை மிதமான தீயில் தொடர்ந்து திருப்பி அனைத்து பக்கமும் அடர் பழுப்பாகும் வரை பொரிக்கவும்.' } },
            { text: { en: 'Drain and add hot jamuns to warm syrup. Soak for at least 2 hours. Serve warm or at room temperature.', ta: 'வடிகட்டி சூடான ஜாமூன்களை வெதுவெதுப்பான சிரப்பில் போடவும். குறைந்தது 2 மணிநேரம் ஊறவைக்கவும். சூடாகவோ அறை வெப்பநிலையிலோ பரிமாறவும்.' } }
        ]
    },
    {
        id: '74',
        name: { en: 'Jalebi', ta: 'ஜிலேபி' },
        description: {
            en: 'Crispy, spiral-shaped deep-fried batter soaked in saffron sugar syrup. A vibrant orange sweet.',
            ta: 'குங்குமப்பூ சர்க்கரை சிரப்பில் ஊறவைத்த மொறுமொறுப்பான சுழல் வடிவ பொரித்த இனிப்பு. பிரகாசமான ஆரஞ்சு நிற இனிப்பு.'
        },
        image: '/images/recipes/jalebi.jpg',
        prepTime: 50,
        servings: 20,
        spiceLevel: 'Mild',
        calories: 150,
        category: 'Sweets',
        isVeg: true,
        rating: 4.8,
        reviewCount: 3200,
        ingredients: [
            { name: { en: 'All Purpose Flour', ta: 'மைதா' }, amount: { en: '1 cup', ta: '1 கப்' } },
            { name: { en: 'Corn Flour', ta: 'சோள மாவு' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Yogurt', ta: 'தயிர்' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } },
            { name: { en: 'Baking Powder', ta: 'பேக்கிங் பவுடர்' }, amount: { en: '1/4 tsp', ta: '1/4 தேக்கரண்டி' } },
            { name: { en: 'Sugar', ta: 'சர்க்கரை' }, amount: { en: '1.5 cups', ta: '1.5 கப்' } },
            { name: { en: 'Saffron', ta: 'குங்குமப்பூ' }, amount: { en: '1/4 tsp', ta: '1/4 தேக்கரண்டி' } },
            { name: { en: 'Cardamom', ta: 'ஏலக்காய்' }, amount: { en: '2, powdered', ta: '2, பொடி' } },
            { name: { en: 'Food Color (orange)', ta: 'ஃபுட் கலர் (ஆரஞ்சு)' }, amount: { en: 'a pinch', ta: 'ஒரு சிட்டிகை' } },
            { name: { en: 'Oil', ta: 'எண்ணெய்' }, amount: { en: 'for frying', ta: 'பொரிக்க' } }
        ],
        instructions: [
            { text: { en: 'Mix flour, corn flour, baking powder, yogurt, and water to make batter. Let ferment 8-12 hours.', ta: 'மாவு, சோள மாவு, பேக்கிங் பவுடர், தயிர், நீர் கலந்து மாவு செய்யவும். 8-12 மணிநேரம் புளிக்க விடவும்.' } },
            { text: { en: 'Make sugar syrup: Boil sugar with 1 cup water, saffron, and cardamom until one-string consistency.', ta: 'சர்க்கரை பாகு: சர்க்கரையை 1 கப் நீர், குங்குமப்பூ, ஏலக்காயுடன் ஒரு கம்பி பதம் வரை கொதிக்க விடவும்.' } },
            { text: { en: 'Add food color to batter. Pour into a squeeze bottle or piping bag.', ta: 'மாவில் ஃபுட் கலர் சேர்க்கவும். ஸ்கீஸ் பாட்டில் அல்லது பைப்பிங் பேகில் ஊற்றவும்.' } },
            { text: { en: 'Heat oil on medium. Pipe batter in spiral shapes into hot oil.', ta: 'எண்ணெயை நடுத்தர தீயில் சூடாக்கவும். சூடான எண்ணெயில் சுழல் வடிவில் மாவு பிழியவும்.' } },
            { text: { en: 'Fry on both sides until crispy and golden. Don\'t make them too dark.', ta: 'இருபுறமும் மொறுமொறுப்பாகவும் பொன்னிறமாகவும் பொரிக்கவும். மிகவும் கருப்பாக்காதீர்கள்.' } },
            { text: { en: 'Drain and immediately dip hot jalebis in warm sugar syrup for 30 seconds.', ta: 'வடிகட்டி உடனடியாக சூடான ஜிலேபிகளை வெதுவெதுப்பான சிரப்பில் 30 விநாடி ஊறவைக்கவும்.' } },
            { text: { en: 'Remove and serve crispy and warm. Best enjoyed fresh!', ta: 'எடுத்து மொறுமொறுப்பாகவும் சூடாகவும் பரிமாறவும். புதிதாக சாப்பிடுவது சிறந்தது!' } }
        ]
    },
    {
        id: '75',
        name: { en: 'Carrot Halwa', ta: 'கேரட் அல்வா' },
        description: {
            en: 'Rich, indulgent dessert made with grated carrots, milk, sugar, and ghee. A winter specialty.',
            ta: 'துருவிய கேரட், பால், சர்க்கரை மற்றும் நெய்யில் செய்யப்படும் செழுமையான இனிப்பு. குளிர்கால சிறப்பு.'
        },
        image: '/images/recipes/carrot_halwa.jpg',
        prepTime: 50,
        servings: 6,
        spiceLevel: 'Mild',
        calories: 320,
        category: 'Sweets',
        isVeg: true,
        rating: 4.9,
        reviewCount: 3800,
        ingredients: [
            { name: { en: 'Carrots (grated)', ta: 'கேரட் (துருவியது)' }, amount: { en: '500g', ta: '500 கிராம்' } },
            { name: { en: 'Full Cream Milk', ta: 'முழு கொழுப்பு பால்' }, amount: { en: '3 cups', ta: '3 கப்' } },
            { name: { en: 'Sugar', ta: 'சர்க்கரை' }, amount: { en: '3/4 cup', ta: '3/4 கப்' } },
            { name: { en: 'Ghee', ta: 'நெய்' }, amount: { en: '4 tbsp', ta: '4 மேஜைக்கரண்டி' } },
            { name: { en: 'Khoya/Mawa', ta: 'கோவா/மாவா' }, amount: { en: '1/2 cup', ta: '1/2 கப்' } },
            { name: { en: 'Cardamom', ta: 'ஏலக்காய்' }, amount: { en: '4, powdered', ta: '4, பொடி' } },
            { name: { en: 'Cashews', ta: 'முந்திரி' }, amount: { en: '15', ta: '15' } },
            { name: { en: 'Almonds', ta: 'பாதாம்' }, amount: { en: '10, sliced', ta: '10, நறுக்கியது' } },
            { name: { en: 'Raisins', ta: 'திராட்சை' }, amount: { en: '2 tbsp', ta: '2 மேஜைக்கரண்டி' } }
        ],
        instructions: [
            { text: { en: 'Heat 2 tbsp ghee in a heavy pan. Fry cashews, almonds, and raisins until golden. Set aside.', ta: 'கனமான கடாயில் 2 மேஜைக்கரண்டி நெய் சூடாக்கவும். முந்திரி, பாதாம், திராட்சை பொன்னிறமாக வறுக்கவும். ஒதுக்கி வைக்கவும்.' } },
            { text: { en: 'Add grated carrots to the pan and sauté for 5 minutes until slightly softened.', ta: 'துருவிய கேரட்டை கடாயில் சேர்த்து சற்று மென்மையாகும் வரை 5 நிமிடம் வதக்கவும்.' } },
            { text: { en: 'Add milk and cook on medium heat, stirring frequently, until milk is absorbed (about 25-30 minutes).', ta: 'பால் சேர்த்து நடுத்தர தீயில் அடிக்கடி கிளறி பால் உறிஞ்சப்படும் வரை (சுமார் 25-30 நிமிடம்) சமைக்கவும்.' } },
            { text: { en: 'Add sugar, remaining ghee, and khoya. Mix well and cook for 10 more minutes.', ta: 'சர்க்கரை, மீதமுள்ள நெய், கோவா சேர்க்கவும். நன்கு கலந்து மேலும் 10 நிமிடம் சமைக்கவும்.' } },
            { text: { en: 'Add cardamom powder and mix. The halwa should be glossy and leave the sides.', ta: 'ஏலக்காய் தூள் சேர்த்து கலக்கவும். அல்வா பளபளப்பாகவும் பக்கங்களை விட்டு வர வேண்டும்.' } },
            { text: { en: 'Garnish with fried nuts. Serve warm or chilled. Can be refrigerated for a week.', ta: 'வறுத்த கொட்டைகளால் அலங்கரிக்கவும். சூடாகவோ குளிர்ச்சியாகவோ பரிமாறவும். ஒரு வாரம் குளிர்சாதனப்பெட்டியில் வைக்கலாம்.' } }
        ]
    }
];
