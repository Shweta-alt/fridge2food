import { Recipe } from '../types';
import jeeraAlooImg from '../assets/images/jeera_aloo_v4_1785608304149.jpg';
import alooTamatarImg from '../assets/images/aloo_tamatar_v3_1785607789410.jpg';
import paneerBhurjiImg from '../assets/images/paneer_bhurji_v3_1785607801536.jpg';
import eggBhurjiImg from '../assets/images/egg_bhurji_v3_1785607813896.jpg';
import vegFriedRiceImg from '../assets/images/veg_fried_rice_v3_1785607827275.jpg';
import masalaMaggiImg from '../assets/images/masala_maggi_v3_1785607840114.jpg';
import breadUpmaImg from '../assets/images/bread_upma_v3_1785607866972.jpg';
import dalKhichdiImg from '../assets/images/dal_khichdi_v3_1785607881127.jpg';
import pohaImg from '../assets/images/poha_v3_1785607854451.jpg';
import besanChillaImg from '../assets/images/besan_chilla_v3_1785607893929.jpg';

export const RECIPES: Recipe[] = [
  {
    id: 'jeera-aloo',
    slug: 'jeera-aloo',
    title: 'Jeera Aloo',
    hindiName: 'जीरा आलू',
    category: 'Quick Meals',
    prepTimeMinutes: 10,
    cookTimeMinutes: 15,
    difficulty: 'Easy',
    servings: 2,
    description: 'Crispy boiled potatoes tossed with aromatic cumin seeds, green chillies, and warm Indian spices. A quick and classic comfort dish.',
    requiredIngredientIds: ['potato'],
    optionalIngredientIds: ['onion'],
    fullIngredientsList: [
      { item: 'Boiled Potatoes (cubed)', amount: '3 medium', ingredientId: 'potato' },
      { item: 'Cumin Seeds (Jeera)', amount: '1.5 tbsp', isPantryStaple: true },
      { item: 'Green Chillies (chopped)', amount: '2', isPantryStaple: true },
      { item: 'Ginger (finely grated)', amount: '1 tsp', isPantryStaple: true },
      { item: 'Turmeric Powder (Haldi)', amount: '1/2 tsp', isPantryStaple: true },
      { item: 'Red Chilli Powder', amount: '1/2 tsp', isPantryStaple: true },
      { item: 'Coriander Powder (Dhania)', amount: '1 tsp', isPantryStaple: true },
      { item: 'Amchur (Dry Mango Powder)', amount: '1/2 tsp', isPantryStaple: true },
      { item: 'Cooking Oil or Ghee', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Salt & Fresh Coriander', amount: 'To taste', isPantryStaple: true }
    ],
    steps: [
      'Boil medium potatoes until fork-tender, cool slightly, peel, and cut into uniform bite-sized cubes.',
      'Heat oil or ghee in a heavy pan over medium heat. Add cumin seeds and let them sizzle until golden brown and fragrant.',
      'Add chopped green chillies and grated ginger. Sauté for 30 seconds to release flavors.',
      'Lower heat, add turmeric, red chilli powder, and coriander powder. Stir quickly to prevent burning spices.',
      'Add cubed potatoes and gently toss until every potato piece is coated with the spiced oil.',
      'Pan-fry on medium-low flame for 6–8 minutes until edges turn golden and crispy.',
      'Finish with amchur powder, salt, and generous chopped fresh coriander. Serve hot with roti or puri.'
    ],
    tips: [
      'Boil potatoes a few hours prior or refrigerate them briefly before chopping so cubes hold shape without crumbling.',
      'Use extra cumin seeds for that signature crackling crunch in every bite.'
    ],
    nutrition: {
      calories: 210,
      protein: '4g',
      carbs: '32g',
      fat: '8g'
    },
    image: jeeraAlooImg,
    tags: ['Vegetarian', 'Gluten-Free', 'Under 25 mins', 'North Indian', 'Side Dish']
  },
  {
    id: 'aloo-tamatar-sabzi',
    slug: 'aloo-tamatar-sabzi',
    title: 'Aloo Tamatar Sabzi',
    hindiName: 'आलू टमाटर सब्जी',
    category: 'Lunch',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    difficulty: 'Easy',
    servings: 3,
    description: 'Soul-satisfying homestyle gravy made with boiled potatoes simmered in a tangy tomato-ginger broth with aromatic spices.',
    requiredIngredientIds: ['potato', 'tomato'],
    optionalIngredientIds: ['onion'],
    fullIngredientsList: [
      { item: 'Boiled Potatoes (rough mash)', amount: '4 medium', ingredientId: 'potato' },
      { item: 'Ripe Tomatoes (chopped)', amount: '3 large', ingredientId: 'tomato' },
      { item: 'Onion (finely chopped)', amount: '1 small', ingredientId: 'onion' },
      { item: 'Cumin Seeds & Asafoetida (Hing)', amount: '1 tsp & 1 pinch', isPantryStaple: true },
      { item: 'Ginger-Green Chilli paste', amount: '1 tbsp', isPantryStaple: true },
      { item: 'Turmeric & Kashmiri Chilli Powder', amount: '1/2 tsp & 1 tsp', isPantryStaple: true },
      { item: 'Coriander Powder & Garam Masala', amount: '1 tsp & 1/2 tsp', isPantryStaple: true },
      { item: 'Mustard Oil or Ghee', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Water', amount: '2 cups', isPantryStaple: true }
    ],
    steps: [
      'Heat oil in a pressure cooker or deep kadai. Add cumin seeds and a pinch of hing until crackling.',
      'Add chopped onions (if using) and sauté till soft. Stir in ginger-green chilli paste and chopped tomatoes.',
      'Cook tomatoes with salt until soft, mushy, and oil starts separating from sides.',
      'Add turmeric, red chilli, coriander powder, and sauté for 1 minute.',
      'Roughly crush boiled potatoes with your hands (some chunks, some mashed) and add to the tomato base.',
      'Pour in 2 cups of water, stir well, bring to a boil, and simmer covered for 8-10 minutes until thick and flavorful.',
      'Sprinkle garam masala and fresh coriander leaves before serving with kachori or hot parathas.'
    ],
    tips: [
      'Crushing potatoes by hand releases starches that naturally thicken the tangy curry without flour.',
      'A pinch of dry fenugreek leaves (Kasuri Methi) at the end elevates flavor to dhaba style.'
    ],
    nutrition: {
      calories: 240,
      protein: '5g',
      carbs: '38g',
      fat: '9g'
    },
    image: alooTamatarImg,
    tags: ['Curry', 'Comfort Food', 'Family Meal', 'Tangy', 'Gravy']
  },
  {
    id: 'paneer-bhurji',
    slug: 'paneer-bhurji',
    title: 'Paneer Bhurji',
    hindiName: 'पनीर भुर्जी',
    category: 'Dinner',
    prepTimeMinutes: 10,
    cookTimeMinutes: 12,
    difficulty: 'Easy',
    servings: 2,
    description: 'Quick scrambled cottage cheese cooked with caramelised onions, juicy tomatoes, capsicum, and bold aromatic Indian spices.',
    requiredIngredientIds: ['paneer', 'onion', 'tomato'],
    optionalIngredientIds: ['milk'],
    fullIngredientsList: [
      { item: 'Fresh Paneer (crumbled)', amount: '200g', ingredientId: 'paneer' },
      { item: 'Onion (finely diced)', amount: '1 large', ingredientId: 'onion' },
      { item: 'Tomatoes (finely diced)', amount: '2 medium', ingredientId: 'tomato' },
      { item: 'Milk (for soft texture)', amount: '2 tbsp', ingredientId: 'milk' },
      { item: 'Green Chillies & Ginger', amount: '2 chillies & 1 tsp ginger', isPantryStaple: true },
      { item: 'Butter or Ghee', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Turmeric, Red Chilli & Garam Masala', amount: '1/2 tsp each', isPantryStaple: true },
      { item: 'Kasuri Methi & Coriander', amount: '1 tsp', isPantryStaple: true }
    ],
    steps: [
      'Crumble fresh paneer coarsely with hands (do not grate to keep nice texture).',
      'Heat butter or ghee in a pan. Add cumin seeds, ginger, green chillies, and diced onions. Sauté until translucent.',
      'Add diced tomatoes and salt. Cook on medium flame until tomatoes turn soft and tender.',
      'Add turmeric powder, red chilli powder, and coriander powder. Sauté for 1 minute.',
      'Add crumbled paneer along with 2 tbsp milk. Toss well for 2–3 minutes so spices coat paneer.',
      'Do not overcook paneer to retain moist and soft texture.',
      'Garnish with Kasuri Methi, butter, and chopped coriander. Serve hot with buttered toast or parathas.'
    ],
    tips: [
      'Adding 2 tablespoons of milk while sautéing prevents the paneer from drying out and keeps it ultra-juicy.',
      'Never overcook paneer beyond 3 minutes or it becomes chewy.'
    ],
    nutrition: {
      calories: 320,
      protein: '16g',
      carbs: '10g',
      fat: '24g'
    },
    image: paneerBhurjiImg,
    tags: ['High Protein', 'Keto Friendly', 'Under 20 mins', 'North Indian', 'Breakfast or Dinner']
  },
  {
    id: 'egg-bhurji',
    slug: 'egg-bhurji',
    title: 'Egg Bhurji',
    hindiName: 'अंडा भुर्जी',
    category: 'Breakfast',
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    difficulty: 'Easy',
    servings: 2,
    description: 'Iconic street-style Indian scrambled eggs bursting with green chillies, onions, tomatoes, coriander, and spiced butter.',
    requiredIngredientIds: ['egg', 'onion', 'tomato'],
    optionalIngredientIds: ['bread'],
    fullIngredientsList: [
      { item: 'Eggs (beaten)', amount: '3 to 4', ingredientId: 'egg' },
      { item: 'Onion (finely chopped)', amount: '1 large', ingredientId: 'onion' },
      { item: 'Tomato (finely chopped)', amount: '1 medium', ingredientId: 'tomato' },
      { item: 'Bread slices (optional toast)', amount: '2 slices', ingredientId: 'bread' },
      { item: 'Green Chillies (chopped)', amount: '2', isPantryStaple: true },
      { item: 'Butter or Oil', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Turmeric, Red Chilli & Pav Bhaji Masala', amount: '1/4 tsp, 1/2 tsp, 1/2 tsp', isPantryStaple: true },
      { item: 'Salt & Fresh Coriander', amount: 'To taste', isPantryStaple: true }
    ],
    steps: [
      'Crack eggs into a bowl, add a pinch of salt, and whisk thoroughly.',
      'Melt butter in a pan on medium heat. Add chopped green chillies and finely diced onions. Sauté until golden.',
      'Add diced tomatoes and cook for 2 minutes until soft.',
      'Stir in turmeric, red chilli powder, and a secret pinch of Pav Bhaji Masala for street-style aroma.',
      'Pour whisked eggs into the pan and let sit for 10 seconds.',
      'Scramble gently with a spatula, folding continuously on low heat until soft curds form.',
      'Remove from heat while eggs are still soft and moist. Garnish with coriander and serve with buttered toasted bread or pav.'
    ],
    tips: [
      'A pinch of Pav Bhaji Masala or Garam Masala gives authentic Mumbai street food vibes.',
      'Turn off the stove slightly early; residual pan heat finishes cooking eggs perfectly without drying them.'
    ],
    nutrition: {
      calories: 280,
      protein: '18g',
      carbs: '8g',
      fat: '20g'
    },
    image: eggBhurjiImg,
    tags: ['High Protein', 'Street Food', 'Quick Breakfast', '10 mins', 'Bachelor Friendly']
  },
  {
    id: 'veg-fried-rice',
    slug: 'veg-fried-rice',
    title: 'Veg Fried Rice',
    hindiName: 'वेज फ्राइड राइस',
    category: 'Dinner',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    difficulty: 'Easy',
    servings: 2,
    description: 'Indo-Chinese street style wok-tossed rice with crisp vegetables, soy sauce, black pepper, and aromatic garlic.',
    requiredIngredientIds: ['rice', 'onion'],
    optionalIngredientIds: ['egg', 'paneer'],
    fullIngredientsList: [
      { item: 'Cooked Rice (chilled)', amount: '3 cups', ingredientId: 'rice' },
      { item: 'Onion / Spring Onion', amount: '1 medium', ingredientId: 'onion' },
      { item: 'Finely chopped garlic & ginger', amount: '1 tbsp each', isPantryStaple: true },
      { item: 'Soy Sauce & Green Chilli Sauce', amount: '1 tbsp & 1 tsp', isPantryStaple: true },
      { item: 'Vinegar', amount: '1 tsp', isPantryStaple: true },
      { item: 'Black Pepper Powder', amount: '1/2 tsp', isPantryStaple: true },
      { item: 'Oil', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Salt', amount: 'To taste', isPantryStaple: true }
    ],
    steps: [
      'Ensure cooked rice is completely cold or leftover from fridge so grains remain separate.',
      'Heat oil in a wok or large heavy frying pan on high heat until piping hot.',
      'Add minced garlic and ginger. Stir-fry for 20 seconds on high heat.',
      'Add chopped onions and any available crunchy vegetables. Stir-fry rapidly for 1–2 minutes keeping veggies crisp.',
      'Add chilled rice, soy sauce, green chilli sauce, vinegar, black pepper, and salt.',
      'Toss vigorously on high flame for 2 minutes allowing wok smokiness to infuse into rice.',
      'Garnish with spring onion greens and serve immediately hot.'
    ],
    tips: [
      'Always use leftover refrigerated rice to prevent sogginess and achieve restaurant-style individual grains.',
      'High flame stir-frying is crucial for that classic Indo-Chinese smokiness.'
    ],
    nutrition: {
      calories: 310,
      protein: '6g',
      carbs: '54g',
      fat: '8g'
    },
    image: vegFriedRiceImg,
    tags: ['Indo-Chinese', 'Leftover Special', 'Quick Dinner', 'Vegan Friendly']
  },
  {
    id: 'masala-maggi',
    slug: 'masala-maggi',
    title: 'Masala Maggi',
    hindiName: 'मसाला मैगी',
    category: 'Snacks',
    prepTimeMinutes: 5,
    cookTimeMinutes: 8,
    difficulty: 'Easy',
    servings: 1,
    description: 'Elevated street-style vegetable noodle loaded with onions, juicy tomatoes, butter, and extra chatpata spices.',
    requiredIngredientIds: ['maggi', 'onion', 'tomato'],
    optionalIngredientIds: ['paneer', 'egg'],
    fullIngredientsList: [
      { item: 'Maggi Noodles + Tastemaker', amount: '1 pack', ingredientId: 'maggi' },
      { item: 'Onion (finely chopped)', amount: '1/2 medium', ingredientId: 'onion' },
      { item: 'Tomato (finely chopped)', amount: '1/2 medium', ingredientId: 'tomato' },
      { item: 'Butter or Oil', amount: '1 tbsp', isPantryStaple: true },
      { item: 'Red Chilli & Garam Masala', amount: '1/4 tsp each', isPantryStaple: true },
      { item: 'Water', amount: '1.5 cups', isPantryStaple: true }
    ],
    steps: [
      'Melt butter in a pan on medium flame. Sauté chopped onions and green chillies until translucent.',
      'Add chopped tomatoes, red chilli powder, and a pinch of salt. Cook until tomatoes become soft and juicy.',
      'Pour 1.5 cups of water and bring to a rolling boil.',
      'Add Maggi tastemaker powder and break the noodle block into 2-3 pieces into boiling broth.',
      'Cook on medium-high flame for 3–4 minutes, stirring occasionally until noodles absorb liquid to your desired consistency (soupy or dry).',
      'Top with a dab of fresh butter, optional grated paneer, and serve steaming hot!'
    ],
    tips: [
      'Add 1/2 tsp of tomato ketchup or butter at the end for rich hostel-canteen style flavor.',
      'Top with a fried egg or paneer cubes for extra protein.'
    ],
    nutrition: {
      calories: 330,
      protein: '7g',
      carbs: '46g',
      fat: '14g'
    },
    image: masalaMaggiImg,
    tags: ['Hostel Favorite', 'Comfort Snack', '10 mins', 'Late Night']
  },
  {
    id: 'bread-upma',
    slug: 'bread-upma',
    title: 'Bread Upma',
    hindiName: 'ब्रेड उपमा',
    category: 'Breakfast',
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    difficulty: 'Easy',
    servings: 2,
    description: 'Tangy and crunchy South Indian style upma made by tossing toasted bread cubes with mustard seeds, curry leaves, and tomatoes.',
    requiredIngredientIds: ['bread', 'onion', 'tomato'],
    optionalIngredientIds: ['potato'],
    fullIngredientsList: [
      { item: 'Bread Slices (cubed)', amount: '4 to 5 slices', ingredientId: 'bread' },
      { item: 'Onion (sliced)', amount: '1 medium', ingredientId: 'onion' },
      { item: 'Tomato (chopped)', amount: '1 medium', ingredientId: 'tomato' },
      { item: 'Mustard Seeds (Rai)', amount: '1 tsp', isPantryStaple: true },
      { item: 'Curry Leaves & Green Chillies', amount: '6-8 leaves & 2 chillies', isPantryStaple: true },
      { item: 'Turmeric & Sambar Powder or Chilli Powder', amount: '1/2 tsp & 1 tsp', isPantryStaple: true },
      { item: 'Oil or Ghee', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Lemon Juice & Cilantro', amount: '1 tbsp', isPantryStaple: true }
    ],
    steps: [
      'Cut bread slices into bite-sized 1-inch cubes. Optionally toast them lightly on a tava for crispness.',
      'Heat oil in a wok. Splutter mustard seeds and curry leaves.',
      'Add sliced onions and green chillies. Sauté until onions turn golden translucent.',
      'Stir in tomatoes, turmeric powder, chilli/sambar powder, and salt. Cook until tomatoes breakdown soft.',
      'Sprinkle 2 tablespoons of water into the pan so spices don\'t dry out.',
      'Add bread cubes and gently toss on low flame for 2-3 minutes until bread absorbs the tangy spicy masala.',
      'Turn off flame, squeeze fresh lemon juice, garnish with cilantro, and serve immediately.'
    ],
    tips: [
      'Day-old slightly firm or brown bread works best because it won\'t turn soggy when tossed in masala.',
      'Adding peanuts during tempering gives a delicious nutty crunch.'
    ],
    nutrition: {
      calories: 220,
      protein: '6g',
      carbs: '34g',
      fat: '7g'
    },
    image: breadUpmaImg,
    tags: ['Quick Breakfast', 'Zero Waste', 'South Indian Fusion', '15 mins']
  },
  {
    id: 'dal-khichdi',
    slug: 'dal-khichdi',
    title: 'Dal Khichdi',
    hindiName: 'दाल खिचड़ी',
    category: 'Dinner',
    prepTimeMinutes: 10,
    cookTimeMinutes: 20,
    difficulty: 'Easy',
    servings: 3,
    description: 'Nourishing, comforting one-pot rice and yellow lentil dish tempered with desi ghee, cumin, garlic, and hing.',
    requiredIngredientIds: ['rice'],
    optionalIngredientIds: ['potato', 'onion', 'tomato'],
    fullIngredientsList: [
      { item: 'Rice & Yellow Moong Dal', amount: '1/2 cup each', ingredientId: 'rice' },
      { item: 'Onion & Tomato (optional)', amount: '1 small each', ingredientId: 'onion' },
      { item: 'Desi Ghee', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Cumin seeds & Asafoetida (Hing)', amount: '1 tsp & 1/4 tsp', isPantryStaple: true },
      { item: 'Garlic (chopped)', amount: '1 tbsp', isPantryStaple: true },
      { item: 'Turmeric & Whole Red Chillies', amount: '1/2 tsp & 2 chillies', isPantryStaple: true },
      { item: 'Water', amount: '4 cups', isPantryStaple: true }
    ],
    steps: [
      'Wash rice and moong dal together thoroughly until water runs clear. Soak for 15 minutes.',
      'In a pressure cooker, heat 1 tbsp ghee. Add half cumin seeds, turmeric, and soaked rice-dal mixture.',
      'Add 4 cups of water and salt. Pressure cook for 4 whistles on medium flame until soft and creamy.',
      'For tadka (tempering): Heat remaining ghee in a small pan. Add cumin seeds, hing, whole red chillies, and chopped garlic till golden.',
      'Pour hot aromatic ghee tadka directly over boiled khichdi.',
      'Mix gently and serve piping hot with curd, papad, and pickle.'
    ],
    tips: [
      'Roasting moong dal lightly in pan before washing adds a nutty aroma to khichdi.',
      'Generous desi ghee tadka at the end is the secret to restorative home comfort.'
    ],
    nutrition: {
      calories: 290,
      protein: '11g',
      carbs: '48g',
      fat: '6g'
    },
    image: dalKhichdiImg,
    tags: ['One Pot Meal', 'Ayurvedic', 'Comfort Food', 'Healthy', 'Gluten Free']
  },
  {
    id: 'poha',
    slug: 'poha',
    title: 'Kanda Batata Poha',
    hindiName: 'कांदा बटाटा पोहा',
    category: 'Breakfast',
    prepTimeMinutes: 10,
    cookTimeMinutes: 10,
    difficulty: 'Easy',
    servings: 2,
    description: 'Light and fluffy flattened rice cooked with soft potato cubes, sweet onions, crunchy peanuts, turmeric, and fresh lemon.',
    requiredIngredientIds: ['potato', 'onion'],
    optionalIngredientIds: ['rice'],
    fullIngredientsList: [
      { item: 'Thick Flattened Rice (Poha)', amount: '2 cups', isPantryStaple: true },
      { item: 'Potato (peeled & small diced)', amount: '1 medium', ingredientId: 'potato' },
      { item: 'Onion (finely chopped)', amount: '1 large', ingredientId: 'onion' },
      { item: 'Mustard seeds & Curry leaves', amount: '1 tsp & 8 leaves', isPantryStaple: true },
      { item: 'Peanuts & Green chillies', amount: '2 tbsp & 2 chillies', isPantryStaple: true },
      { item: 'Turmeric powder & Sugar', amount: '1/2 tsp & 1/2 tsp', isPantryStaple: true },
      { item: 'Oil', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Lemon Juice & Sev', amount: 'For garnish', isPantryStaple: true }
    ],
    steps: [
      'Place poha in a colander and rinse gently under cold tap water for 30 seconds. Drain completely, sprinkle sugar, salt, turmeric, and set aside.',
      'Heat oil in a pan. Fry peanuts until golden and crunchy, then remove and save for garnish.',
      'In same oil, add mustard seeds, curry leaves, and green chillies.',
      'Add finely diced potatoes, cover with a lid, and steam cook on low flame for 4–5 minutes until potatoes are soft.',
      'Add chopped onions and sauté until translucent.',
      'Add rinsed fluffy poha, toss gently with potato-onion mixture on low flame for 2 minutes covered.',
      'Finish with lemon juice, fresh cilantro, fried peanuts, and crispy crunchy sev.'
    ],
    tips: [
      'Do not soak poha in water; just rinse quickly so grains fluff up without getting mushy.',
      'Cover pan for 2 minutes after turning off flame so poha steams into silky perfection.'
    ],
    nutrition: {
      calories: 250,
      protein: '5g',
      carbs: '42g',
      fat: '7g'
    },
    image: pohaImg,
    tags: ['Maharashtrian', 'Light Breakfast', '15 mins', 'Gluten Free']
  },
  {
    id: 'besan-chilla',
    slug: 'besan-chilla',
    title: 'Besan Chilla',
    hindiName: 'बेसन चीला',
    category: 'Breakfast',
    prepTimeMinutes: 5,
    cookTimeMinutes: 10,
    difficulty: 'Easy',
    servings: 2,
    description: 'Savory, high-protein gram flour pancakes spiced with carom seeds, chopped onions, tomatoes, and fresh herbs.',
    requiredIngredientIds: ['besan', 'onion', 'tomato'],
    optionalIngredientIds: ['paneer'],
    fullIngredientsList: [
      { item: 'Besan (Gram Flour)', amount: '1 cup', ingredientId: 'besan' },
      { item: 'Onion (finely chopped)', amount: '1 small', ingredientId: 'onion' },
      { item: 'Tomato (finely chopped)', amount: '1 small', ingredientId: 'tomato' },
      { item: 'Ajwain (Carom seeds)', amount: '1/2 tsp', isPantryStaple: true },
      { item: 'Turmeric & Red Chilli Powder', amount: '1/4 tsp & 1/2 tsp', isPantryStaple: true },
      { item: 'Water', amount: '3/4 cup (pour to pourable batter)', isPantryStaple: true },
      { item: 'Oil or Ghee for cooking', amount: '2 tbsp', isPantryStaple: true },
      { item: 'Paneer (optional grating on top)', amount: '50g', ingredientId: 'paneer' }
    ],
    steps: [
      'In a mixing bowl, combine besan, ajwain, turmeric, red chilli powder, hing, and salt.',
      'Gradually whisk in water to make a smooth, lump-free batter of medium pourable consistency.',
      'Fold in finely chopped onions, tomatoes, green chillies, and chopped coriander.',
      'Heat a non-stick tava or cast iron skillet. Drizzle a few drops of oil.',
      'Ladle batter onto tava and spread gently in circular motion into thin crepe/pancake.',
      'Drizzle oil around edges and cook on medium flame for 2 minutes until golden crisp underneath.',
      'Flip and cook second side for 1-2 minutes. Optionally top with grated paneer and serve with mint chutney or ketchup.'
    ],
    tips: [
      'Rubbing ajwain (carom seeds) between palms before adding aids digestion and releases lovely aroma.',
      'Keep batter slightly resting for 5 minutes before cooking so besan absorbs liquid smoothly.'
    ],
    nutrition: {
      calories: 210,
      protein: '10g',
      carbs: '28g',
      fat: '6g'
    },
    image: besanChillaImg,
    tags: ['High Protein', 'Gluten Free', 'Vegan Option', 'Quick Breakfast', 'Pancake']
  }
];
