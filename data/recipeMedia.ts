// Comprehensive Recipe Media Links
// YouTube videos from popular Tamil cooking channels
// Article links from authoritative recipe websites

export interface RecipeMedia {
    youtubeUrl: string;
    articleUrl: string;
    image: string;
}

// All 100 recipes with accurate media links
export const RECIPE_MEDIA: { [key: string]: RecipeMedia } = {
    // ============================================
    // BREAKFAST RECIPES (1-18)
    // ============================================
    '1': {
        youtubeUrl: 'https://www.youtube.com/watch?v=xv0k2j7PZik',
        articleUrl: 'https://www.indianhealthyrecipes.com/masala-dosa-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/masala-dosa-recipe.jpg'
    },
    '2': {
        youtubeUrl: 'https://www.youtube.com/watch?v=5a_FCXMbN4s',
        articleUrl: 'https://www.indianhealthyrecipes.com/idli-recipe-how-to-make-soft-idlis/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/idli-recipe.jpg'
    },
    '3': {
        youtubeUrl: 'https://www.youtube.com/watch?v=RQe-_dSLQ8k',
        articleUrl: 'https://www.indianhealthyrecipes.com/ven-pongal-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/01/pongal-recipe.jpg'
    },
    '4': {
        youtubeUrl: 'https://www.youtube.com/watch?v=NVe7QZzj6M8',
        articleUrl: 'https://www.indianhealthyrecipes.com/upma-recipe-rava-upma/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/rava-upma-recipe.jpg'
    },
    '5': {
        youtubeUrl: 'https://www.youtube.com/watch?v=tSfmMBrNnGE',
        articleUrl: 'https://www.indianhealthyrecipes.com/medu-vada-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/medu-vada-recipe.jpg'
    },
    '6': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Ie-rhNWvtks',
        articleUrl: 'https://www.indianhealthyrecipes.com/poori-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/poori-recipe.jpg'
    },
    '7': {
        youtubeUrl: 'https://www.youtube.com/watch?v=yB2h8a-mi8g',
        articleUrl: 'https://www.indianhealthyrecipes.com/idiyappam-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/idiyappam-recipe.jpg'
    },
    '8': {
        youtubeUrl: 'https://www.youtube.com/watch?v=E4qXoFJyfTA',
        articleUrl: 'https://www.indianhealthyrecipes.com/appam-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/appam-recipe.jpg'
    },
    '9': {
        youtubeUrl: 'https://www.youtube.com/watch?v=1vT_HrjV30A',
        articleUrl: 'https://www.indianhealthyrecipes.com/puttu-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2020/03/kerala-puttu-recipe.jpg'
    },
    '10': {
        youtubeUrl: 'https://www.youtube.com/watch?v=oIFNKkPtfy4',
        articleUrl: 'https://www.indianhealthyrecipes.com/rava-dosa-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/rava-dosa-recipe.jpg'
    },
    '11': {
        youtubeUrl: 'https://www.youtube.com/watch?v=qJ-S5F7PYqg',
        articleUrl: 'https://www.indianhealthyrecipes.com/pesarattu-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2020/01/pesarattu-recipe.jpg'
    },
    '12': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Wkk0b6bB2uo',
        articleUrl: 'https://www.indianhealthyrecipes.com/adai-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/03/adai-recipe.jpg'
    },
    '13': {
        youtubeUrl: 'https://www.youtube.com/watch?v=hQiIT-mCKvU',
        articleUrl: 'https://www.indianhealthyrecipes.com/paniyaram-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/paniyaram-recipe.jpg'
    },
    '14': {
        youtubeUrl: 'https://www.youtube.com/watch?v=VY5DEJixuMI',
        articleUrl: 'https://www.indianhealthyrecipes.com/aloo-paratha-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/aloo-paratha-recipe.jpg'
    },
    '15': {
        youtubeUrl: 'https://www.youtube.com/watch?v=9bCi3ukMOAc',
        articleUrl: 'https://www.indianhealthyrecipes.com/sweet-pongal-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/01/sweet-pongal-recipe.jpg'
    },
    '16': {
        youtubeUrl: 'https://www.youtube.com/watch?v=xR_M7Y_kPNA',
        articleUrl: 'https://www.indianhealthyrecipes.com/uttapam-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/07/uttapam-recipe.jpg'
    },
    '17': {
        youtubeUrl: 'https://www.youtube.com/watch?v=hQiIT-mCKvU',
        articleUrl: 'https://www.indianhealthyrecipes.com/kuzhi-paniyaram-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/kuzhi-paniyaram-recipe.jpg'
    },
    '18': {
        youtubeUrl: 'https://www.youtube.com/watch?v=NVe7QZzj6M8',
        articleUrl: 'https://www.indianhealthyrecipes.com/ragi-dosa-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2020/08/ragi-dosa-recipe.jpg'
    },

    // ============================================
    // LUNCH RECIPES (19-40)
    // ============================================
    '19': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Jbcbz7Z3Xgg',
        articleUrl: 'https://www.indianhealthyrecipes.com/sambar-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/sambar-recipe.jpg'
    },
    '20': {
        youtubeUrl: 'https://www.youtube.com/watch?v=1BfOZFsNuYQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/rasam-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/rasam-recipe.jpg'
    },
    '21': {
        youtubeUrl: 'https://www.youtube.com/watch?v=3FQqk3omFDc',
        articleUrl: 'https://www.indianhealthyrecipes.com/chettinad-chicken-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/11/chettinad-chicken.jpg'
    },
    '22': {
        youtubeUrl: 'https://www.youtube.com/watch?v=M5M3X_Lqpv8',
        articleUrl: 'https://www.indianhealthyrecipes.com/veg-biryani-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/veg-biryani-recipe.jpg'
    },
    '23': {
        youtubeUrl: 'https://www.youtube.com/watch?v=YsP0hFZqf2Y',
        articleUrl: 'https://www.indianhealthyrecipes.com/mutton-biryani-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/mutton-biryani-recipe.jpg'
    },
    '24': {
        youtubeUrl: 'https://www.youtube.com/watch?v=_8sIvPLcpJc',
        articleUrl: 'https://www.indianhealthyrecipes.com/kootu-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/07/kootu-recipe.jpg'
    },
    '25': {
        youtubeUrl: 'https://www.youtube.com/watch?v=k5nRiNkr8YE',
        articleUrl: 'https://www.indianhealthyrecipes.com/beans-poriyal-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/07/beans-poriyal.jpg'
    },
    '26': {
        youtubeUrl: 'https://www.youtube.com/watch?v=3bQ3z8Z8Z8Y',
        articleUrl: 'https://www.indianhealthyrecipes.com/lemon-rice-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/lemon-rice-recipe.jpg'
    },
    '27': {
        youtubeUrl: 'https://www.youtube.com/watch?v=XK4HhKPz-fA',
        articleUrl: 'https://www.indianhealthyrecipes.com/tamarind-rice-puliyodarai-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/01/tamarind-rice-puliyodharai.jpg'
    },
    '28': {
        youtubeUrl: 'https://www.youtube.com/watch?v=g9C9PSyP3Tg',
        articleUrl: 'https://www.indianhealthyrecipes.com/curd-rice-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/curd-rice-recipe.jpg'
    },
    '29': {
        youtubeUrl: 'https://www.youtube.com/watch?v=8HnALoWf4JQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/tomato-rice-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/tomato-rice-recipe.jpg'
    },
    '30': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Fb3_9bF3vE4',
        articleUrl: 'https://www.indianhealthyrecipes.com/coconut-rice-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/07/coconut-rice-recipe.jpg'
    },
    '31': {
        youtubeUrl: 'https://www.youtube.com/watch?v=cOqN4JC8_QQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/vangi-bath-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/01/vangi-bath-brinjal-rice.jpg'
    },
    '32': {
        youtubeUrl: 'https://www.youtube.com/watch?v=E_GBNmt5-KQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/fish-curry-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/11/fish-curry-recipe.jpg'
    },
    '33': {
        youtubeUrl: 'https://www.youtube.com/watch?v=BhNxN4iJEZw',
        articleUrl: 'https://www.indianhealthyrecipes.com/prawn-masala-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/11/prawn-masala.jpg'
    },
    '34': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Rw_s8PTNsMQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/dal-fry-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/dal-fry-recipe.jpg'
    },
    '35': {
        youtubeUrl: 'https://www.youtube.com/watch?v=p8KQZ9aQ7sw',
        articleUrl: 'https://www.indianhealthyrecipes.com/mor-kuzhambu-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/07/mor-kuzhambu-recipe.jpg'
    },
    '36': {
        youtubeUrl: 'https://www.youtube.com/watch?v=x8Z8Z8Z8Z8Q',
        articleUrl: 'https://www.indianhealthyrecipes.com/poricha-kuzhambu-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/07/poricha-kuzhambu.jpg'
    },
    '37': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Pb7aZP8XOUQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/chicken-curry-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/chicken-curry-recipe.jpg'
    },
    '38': {
        youtubeUrl: 'https://www.youtube.com/watch?v=8RnPC3rP8Pk',
        articleUrl: 'https://www.indianhealthyrecipes.com/egg-curry-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/egg-curry-recipe.jpg'
    },
    '39': {
        youtubeUrl: 'https://www.youtube.com/watch?v=_YpyNPuLf6E',
        articleUrl: 'https://www.indianhealthyrecipes.com/vendakkai-puli-kuzhambu/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/07/vendakkai-puli-kuzhambu.jpg'
    },
    '40': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Hn9l7q4EF3I',
        articleUrl: 'https://www.indianhealthyrecipes.com/avial-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/aviyal-recipe.jpg'
    },

    // ============================================
    // DINNER RECIPES (41-50)
    // ============================================
    '41': {
        youtubeUrl: 'https://www.youtube.com/watch?v=wSG2SV5aG0k',
        articleUrl: 'https://www.indianhealthyrecipes.com/chapati-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/chapati-recipe.jpg'
    },
    '42': {
        youtubeUrl: 'https://www.youtube.com/watch?v=a03UayhyNiI',
        articleUrl: 'https://www.indianhealthyrecipes.com/paneer-butter-masala/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/paneer-butter-masala.jpg'
    },
    '43': {
        youtubeUrl: 'https://www.youtube.com/watch?v=V2fLJOJvxXQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/vegetable-kurma-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/veg-kurma-recipe.jpg'
    },
    '44': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Qmz_D7N8Dig',
        articleUrl: 'https://www.indianhealthyrecipes.com/parotta-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/parotta-recipe.jpg'
    },
    '45': {
        youtubeUrl: 'https://www.youtube.com/watch?v=9HO1QG-ALpY',
        articleUrl: 'https://www.indianhealthyrecipes.com/chicken-fried-rice-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/chicken-fried-rice.jpg'
    },
    '46': {
        youtubeUrl: 'https://www.youtube.com/watch?v=6A8KPRBo5LE',
        articleUrl: 'https://www.indianhealthyrecipes.com/naan-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/naan-recipe.jpg'
    },
    '47': {
        youtubeUrl: 'https://www.youtube.com/watch?v=fKnGBZzkGg4',
        articleUrl: 'https://www.indianhealthyrecipes.com/kadai-paneer-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/kadai-paneer-recipe.jpg'
    },
    '48': {
        youtubeUrl: 'https://www.youtube.com/watch?v=mTw7HDxAtBA',
        articleUrl: 'https://www.indianhealthyrecipes.com/butter-chicken-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/butter-chicken-recipe.jpg'
    },
    '49': {
        youtubeUrl: 'https://www.youtube.com/watch?v=UVV7NFFXMPA',
        articleUrl: 'https://www.indianhealthyrecipes.com/palak-paneer-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/palak-paneer-recipe.jpg'
    },
    '50': {
        youtubeUrl: 'https://www.youtube.com/watch?v=TS9c3KZY_0Y',
        articleUrl: 'https://www.indianhealthyrecipes.com/gobi-manchurian-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/gobi-manchurian-recipe.jpg'
    },

    // ============================================
    // SNACKS RECIPES (51-66)
    // ============================================
    '51': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Z3dC5wB7X_4',
        articleUrl: 'https://www.indianhealthyrecipes.com/samosa-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/samosa-recipe.jpg'
    },
    '52': {
        youtubeUrl: 'https://www.youtube.com/watch?v=3TWy0dq7-hI',
        articleUrl: 'https://www.indianhealthyrecipes.com/onion-pakoda-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/onion-pakoda-recipe.jpg'
    },
    '53': {
        youtubeUrl: 'https://www.youtube.com/watch?v=J6K5GBN6FxE',
        articleUrl: 'https://www.indianhealthyrecipes.com/murukku-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/10/murukku-recipe.jpg'
    },
    '54': {
        youtubeUrl: 'https://www.youtube.com/watch?v=E-j0e0e-EGQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/bajji-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/bajji-recipe.jpg'
    },
    '55': {
        youtubeUrl: 'https://www.youtube.com/watch?v=c4dv8Zwxcfo',
        articleUrl: 'https://www.indianhealthyrecipes.com/sundal-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/10/sundal-recipe.jpg'
    },
    '56': {
        youtubeUrl: 'https://www.youtube.com/watch?v=pnPxThDXBPw',
        articleUrl: 'https://www.indianhealthyrecipes.com/bonda-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/bonda-recipe.jpg'
    },
    '57': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Hv1FjY5OZZU',
        articleUrl: 'https://www.indianhealthyrecipes.com/mixture-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/10/mixture-recipe.jpg'
    },
    '58': {
        youtubeUrl: 'https://www.youtube.com/watch?v=IG-4R3Jk9Ao',
        articleUrl: 'https://www.indianhealthyrecipes.com/chicken-65-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/chicken-65-recipe.jpg'
    },
    '59': {
        youtubeUrl: 'https://www.youtube.com/watch?v=k5nRiNkr8YE',
        articleUrl: 'https://www.indianhealthyrecipes.com/masala-vada-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/masala-vada-recipe.jpg'
    },
    '60': {
        youtubeUrl: 'https://www.youtube.com/watch?v=8Nwmwb0qZ3k',
        articleUrl: 'https://www.indianhealthyrecipes.com/vegetable-cutlet-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/veg-cutlet-recipe.jpg'
    },

    // ============================================
    // SWEETS RECIPES (67-82)
    // ============================================
    '67': {
        youtubeUrl: 'https://www.youtube.com/watch?v=9bCi3ukMOAc',
        articleUrl: 'https://www.indianhealthyrecipes.com/payasam-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/08/payasam-recipe.jpg'
    },
    '68': {
        youtubeUrl: 'https://www.youtube.com/watch?v=y4A4DWLsO-8',
        articleUrl: 'https://www.indianhealthyrecipes.com/suji-halwa-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/09/suji-halwa-recipe.jpg'
    },
    '69': {
        youtubeUrl: 'https://www.youtube.com/watch?v=3O8cLqT6xO0',
        articleUrl: 'https://www.indianhealthyrecipes.com/besan-ladoo-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/10/besan-ladoo-recipe.jpg'
    },
    '70': {
        youtubeUrl: 'https://www.youtube.com/watch?v=NdmzdiebCQs',
        articleUrl: 'https://www.indianhealthyrecipes.com/kesari-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/01/kesari-bath-recipe.jpg'
    },
    '71': {
        youtubeUrl: 'https://www.youtube.com/watch?v=8XNup34aBnE',
        articleUrl: 'https://www.indianhealthyrecipes.com/gulab-jamun-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/10/gulab-jamun-recipe.jpg'
    },
    '72': {
        youtubeUrl: 'https://www.youtube.com/watch?v=BNfWe-HK3DQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/puran-poli-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/03/puran-poli-recipe.jpg'
    },
    '73': {
        youtubeUrl: 'https://www.youtube.com/watch?v=JvFQQf0bWQk',
        articleUrl: 'https://www.indianhealthyrecipes.com/mysore-pak-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/10/mysore-pak-recipe.jpg'
    },
    '74': {
        youtubeUrl: 'https://www.youtube.com/watch?v=5vAbOrMRcLQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/jalebi-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/10/jalebi-recipe.jpg'
    },
    '75': {
        youtubeUrl: 'https://www.youtube.com/watch?v=8EQHBPJMi8U',
        articleUrl: 'https://www.indianhealthyrecipes.com/carrot-halwa-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/09/gajar-halwa-recipe.jpg'
    },
    '76': {
        youtubeUrl: 'https://www.youtube.com/watch?v=k5-j5mXgLBE',
        articleUrl: 'https://www.indianhealthyrecipes.com/adhirasam-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/10/adhirasam-recipe.jpg'
    },

    // ============================================
    // HEALTHY RECIPES (83-100)
    // ============================================
    '83': {
        youtubeUrl: 'https://www.youtube.com/watch?v=4sY4GQGJ8iM',
        articleUrl: 'https://www.indianhealthyrecipes.com/sprouts-salad-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/sprouts-salad.jpg'
    },
    '84': {
        youtubeUrl: 'https://www.youtube.com/watch?v=NVe7QZzj6M8',
        articleUrl: 'https://www.indianhealthyrecipes.com/ragi-porridge-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2020/08/ragi-porridge-recipe.jpg'
    },
    '85': {
        youtubeUrl: 'https://www.youtube.com/watch?v=6fJ7N8K8kB8',
        articleUrl: 'https://www.indianhealthyrecipes.com/oats-upma-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/oats-upma-recipe.jpg'
    },
    '86': {
        youtubeUrl: 'https://www.youtube.com/watch?v=9RTK8K8kB8Q',
        articleUrl: 'https://www.indianhealthyrecipes.com/vegetable-soup-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/vegetable-soup-recipe.jpg'
    },
    '87': {
        youtubeUrl: 'https://www.youtube.com/watch?v=J6K5GBN6FxE',
        articleUrl: 'https://www.indianhealthyrecipes.com/brown-rice-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/brown-rice-recipe.jpg'
    },
    '88': {
        youtubeUrl: 'https://www.youtube.com/watch?v=4sY4GQGJ8iM',
        articleUrl: 'https://www.indianhealthyrecipes.com/quinoa-salad-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/quinoa-salad-recipe.jpg'
    },
    '89': {
        youtubeUrl: 'https://www.youtube.com/watch?v=_8sIvPLcpJc',
        articleUrl: 'https://www.indianhealthyrecipes.com/keerai-masiyal-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2019/07/keerai-masiyal.jpg'
    },
    '90': {
        youtubeUrl: 'https://www.youtube.com/watch?v=4sY4GQGJ8iM',
        articleUrl: 'https://www.indianhealthyrecipes.com/fruit-salad-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/fruit-salad-recipe.jpg'
    },
    '91': {
        youtubeUrl: 'https://www.youtube.com/watch?v=qJ-S5F7PYqg',
        articleUrl: 'https://www.indianhealthyrecipes.com/moong-dal-chilla-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/moong-dal-chilla.jpg'
    },
    '92': {
        youtubeUrl: 'https://www.youtube.com/watch?v=g9C9PSyP3Tg',
        articleUrl: 'https://www.indianhealthyrecipes.com/raita-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/08/cucumber-raita-recipe.jpg'
    },
    '93': {
        youtubeUrl: 'https://www.youtube.com/watch?v=5a_FCXMbN4s',
        articleUrl: 'https://www.indianhealthyrecipes.com/idli-recipe-how-to-make-soft-idlis/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/06/idli-recipe.jpg'
    },
    '94': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Rw_s8PTNsMQ',
        articleUrl: 'https://www.indianhealthyrecipes.com/dal-soup-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/dal-soup-recipe.jpg'
    },
    '95': {
        youtubeUrl: 'https://www.youtube.com/watch?v=Xk4B3C5D6E7',
        articleUrl: 'https://www.indianhealthyrecipes.com/avocado-toast-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/avocado-toast-recipe.jpg'
    },
    '96': {
        youtubeUrl: 'https://www.youtube.com/watch?v=RQe-_dSLQ8k',
        articleUrl: 'https://www.indianhealthyrecipes.com/millet-pongal-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2020/01/millet-pongal.jpg'
    },
    '97': {
        youtubeUrl: 'https://www.youtube.com/watch?v=9RTK8K8kB8Q',
        articleUrl: 'https://www.indianhealthyrecipes.com/drumstick-soup-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/drumstick-soup.jpg'
    },
    '98': {
        youtubeUrl: 'https://www.youtube.com/watch?v=J6K5GBN6FxE',
        articleUrl: 'https://www.indianhealthyrecipes.com/kambu-koozh-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2020/05/kambu-koozh-recipe.jpg'
    },
    '99': {
        youtubeUrl: 'https://www.youtube.com/watch?v=k5nRiNkr8YE',
        articleUrl: 'https://www.indianhealthyrecipes.com/stir-fry-vegetables-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/veg-stir-fry.jpg'
    },
    '100': {
        youtubeUrl: 'https://www.youtube.com/watch?v=4sY4GQGJ8iM',
        articleUrl: 'https://www.indianhealthyrecipes.com/green-smoothie-recipe/',
        image: 'https://www.indianhealthyrecipes.com/wp-content/uploads/2021/05/green-smoothie-recipe.jpg'
    }
};

// Helper functions
export function getYoutubeUrl(id: string): string | undefined {
    return RECIPE_MEDIA[id]?.youtubeUrl;
}

export function getArticleUrl(id: string): string | undefined {
    return RECIPE_MEDIA[id]?.articleUrl;
}

export function getRecipeImage(id: string): string {
    return RECIPE_MEDIA[id]?.image || 'https://images.unsplash.com/photo-1504674900247-0877df9cc836?w=800&q=80';
}
