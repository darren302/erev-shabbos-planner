export type GroceryCategory =
  | 'Produce'
  | 'Meat/Chicken'
  | 'Fish'
  | 'Bakery'
  | 'Dry Goods'
  | 'Refrigerated'
  | 'Frozen'
  | 'Paper Goods'
  | 'Drinks'
  | 'Household'
  | 'Other'

export type TaskTiming =
  | 'Early Week'
  | 'Wednesday'
  | 'Thursday'
  | 'Friday Morning'
  | 'Last Hour'

export type LearnCategory =
  | 'Cooking'
  | 'Hosting'
  | 'Table Setup'
  | 'Erev Shabbos Logistics'
  | 'Simchas'
  | 'Yom Tov'

export type MealType = 'Friday Night' | 'Shabbos Lunch' | 'Seuda Shlishit' | 'Seudah Shlishis'

export type SuggestedDishCategory =
  | 'Dips'
  | 'Challah'
  | 'Fish/Appetizer'
  | 'Soup'
  | 'Main'
  | 'Side/Kugel'
  | 'Side'
  | 'Salad'
  | 'Cholent/Lunch'
  | 'Kids/Easy'
  | 'Dessert'
  | 'Seudah Shlishis'
  | 'Simcha'

export type SuggestedMealFit =
  | 'Friday Night'
  | 'Shabbos Lunch'
  | 'Seudah Shlishis'
  | 'Yom Tov'
  | 'Simcha'
  | 'Shalom Zachar'

export interface SuggestedDish {
  name: string
  category: SuggestedDishCategory
  mealFit: SuggestedMealFit[]
  description: string
  ingredients: string[]
  steps: string[]
}

export interface GroceryItem {
  id: string
  name: string
  category: GroceryCategory
  quantity?: string
  checked: boolean
  fromMenuItem?: string
}

export interface MenuItem {
  id: string
  name: string
  mealType: MealType
  ingredients: Array<{
    id: string
    name: string
    category: GroceryCategory
    quantity?: string
    checked: boolean
  }>
}

export interface Guest {
  id: string
  name: string
  isAdult: boolean
  dietaryNotes?: string
}

export interface Task {
  id: string
  title: string
  timing: TaskTiming
  completed: boolean
  isDefault?: boolean
}

export interface Meal {
  id: string
  type: MealType
  adultCount: number
  kidCount: number
}

export type PlanStatus = 'draft' | 'active' | 'completed' | 'archived'

export interface Plan {
  id: string
  shabbosDate: string
  candleLightingTime: string
  createdAt: string
  meals: Meal[]
  guests: Guest[]
  menuItems: MenuItem[]
  groceryList: GroceryItem[]
  tasks: Task[]
  template?: string
  notes?: string
  status: PlanStatus
  completedAt?: string
}

export interface LearnContent {
  id: string
  title: string
  description: string
  category: LearnCategory
  url: string
  duration?: string
  type: 'article' | 'video' | 'podcast' | 'recipe'
  featured?: boolean
}

export const GROCERY_CATEGORIES: GroceryCategory[] = [
  'Produce',
  'Meat/Chicken',
  'Fish',
  'Bakery',
  'Dry Goods',
  'Refrigerated',
  'Frozen',
  'Paper Goods',
  'Drinks',
  'Household',
  'Other',
]

export const TASK_TIMINGS: TaskTiming[] = [
  'Early Week',
  'Wednesday',
  'Thursday',
  'Friday Morning',
  'Last Hour',
]

export const DEFAULT_TASKS: Omit<Task, 'id' | 'completed'>[] = [
  { title: 'Place grocery order or plan shopping', timing: 'Early Week', isDefault: true },
  { title: 'Check pantry for staples', timing: 'Early Week', isDefault: true },
  { title: 'Confirm guest count', timing: 'Early Week', isDefault: true },
  { title: 'Plan the menu', timing: 'Early Week', isDefault: true },
  { title: 'Defrost chicken or meat', timing: 'Wednesday', isDefault: true },
  { title: 'Make soup or stock', timing: 'Wednesday', isDefault: true },
  { title: 'Prepare desserts that store well', timing: 'Wednesday', isDefault: true },
  { title: 'Order challah or start dough', timing: 'Wednesday', isDefault: true },
  { title: 'Cook main dishes', timing: 'Thursday', isDefault: true },
  { title: 'Prepare salads (except dressed)', timing: 'Thursday', isDefault: true },
  { title: 'Set up extra chairs and tables', timing: 'Thursday', isDefault: true },
  { title: 'Iron tablecloth', timing: 'Thursday', isDefault: true },
  { title: 'Pick up challah', timing: 'Friday Morning', isDefault: true },
  { title: 'Set the Shabbos table', timing: 'Friday Morning', isDefault: true },
  { title: 'Prepare kugel and side dishes', timing: 'Friday Morning', isDefault: true },
  { title: 'Clean and tidy the house', timing: 'Friday Morning', isDefault: true },
  { title: 'Prepare hot water urn', timing: 'Last Hour', isDefault: true },
  { title: 'Set up hot plate / blech', timing: 'Last Hour', isDefault: true },
  { title: 'Shower and get dressed', timing: 'Last Hour', isDefault: true },
  { title: 'Light candles', timing: 'Last Hour', isDefault: true },
]

type RawIngredient = {
  name: string
  category: GroceryCategory
  quantity?: string
}

type RawMenuItem = {
  name: string
  mealType: MealType
  ingredients: RawIngredient[]
}

export const MENU_TEMPLATES: Record<string, RawMenuItem[]> = {
  'Simple Shabbos': [
    {
      name: 'Roast Chicken',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Whole chickens', category: 'Meat/Chicken', quantity: '2' },
        { name: 'Garlic', category: 'Produce', quantity: '1 head' },
        { name: 'Olive oil', category: 'Dry Goods', quantity: '1 bottle' },
        { name: 'Lemon', category: 'Produce', quantity: '2' },
      ],
    },
    {
      name: 'Chicken Soup',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Soup bones', category: 'Meat/Chicken', quantity: '2 lbs' },
        { name: 'Carrots', category: 'Produce', quantity: '4' },
        { name: 'Celery', category: 'Produce', quantity: '4 stalks' },
        { name: 'Onion', category: 'Produce', quantity: '2' },
        { name: 'Parsley', category: 'Produce', quantity: '1 bunch' },
      ],
    },
    {
      name: 'Noodle Kugel',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Egg noodles', category: 'Dry Goods', quantity: '1 lb' },
        { name: 'Eggs', category: 'Refrigerated', quantity: '6' },
        { name: 'Sugar', category: 'Dry Goods', quantity: '1 cup' },
        { name: 'Oil', category: 'Dry Goods', quantity: '1/2 cup' },
      ],
    },
    {
      name: 'Challah',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Challah', category: 'Bakery', quantity: '2 loaves' },
      ],
    },
  ],
  'Standard Shabbos': [
    {
      name: 'Gefilte Fish',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Gefilte fish loaf', category: 'Frozen', quantity: '1' },
        { name: 'Horseradish', category: 'Refrigerated', quantity: '1 jar' },
        { name: 'Carrots', category: 'Produce', quantity: '2' },
      ],
    },
    {
      name: 'Chicken Soup with Matza Balls',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Whole chicken', category: 'Meat/Chicken', quantity: '1' },
        { name: 'Carrots', category: 'Produce', quantity: '4' },
        { name: 'Celery', category: 'Produce', quantity: '4 stalks' },
        { name: 'Onion', category: 'Produce', quantity: '2' },
        { name: 'Matza ball mix', category: 'Dry Goods', quantity: '1 box' },
        { name: 'Eggs', category: 'Refrigerated', quantity: '4' },
      ],
    },
    {
      name: 'Brisket',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Brisket', category: 'Meat/Chicken', quantity: '4 lbs' },
        { name: 'Onions', category: 'Produce', quantity: '3' },
        { name: 'Garlic', category: 'Produce', quantity: '1 head' },
        { name: 'Crushed tomatoes', category: 'Dry Goods', quantity: '1 can' },
        { name: 'Red wine', category: 'Drinks', quantity: '1 cup' },
      ],
    },
    {
      name: 'Roast Potatoes',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Potatoes', category: 'Produce', quantity: '3 lbs' },
        { name: 'Olive oil', category: 'Dry Goods', quantity: '1/4 cup' },
        { name: 'Rosemary', category: 'Produce', quantity: '1 sprig' },
      ],
    },
    {
      name: 'Israeli Salad',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Tomatoes', category: 'Produce', quantity: '4' },
        { name: 'Cucumbers', category: 'Produce', quantity: '2' },
        { name: 'Red onion', category: 'Produce', quantity: '1' },
        { name: 'Lemon', category: 'Produce', quantity: '1' },
      ],
    },
    {
      name: 'Challah',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Challah', category: 'Bakery', quantity: '2 loaves' },
      ],
    },
    {
      name: 'Cholent',
      mealType: 'Shabbos Lunch',
      ingredients: [
        { name: 'Beef chuck', category: 'Meat/Chicken', quantity: '2 lbs' },
        { name: 'Potatoes', category: 'Produce', quantity: '4' },
        { name: 'Pearl barley', category: 'Dry Goods', quantity: '1/2 cup' },
        { name: 'Kidney beans', category: 'Dry Goods', quantity: '1 can' },
        { name: 'Onions', category: 'Produce', quantity: '2' },
      ],
    },
    {
      name: 'Potato Kugel',
      mealType: 'Shabbos Lunch',
      ingredients: [
        { name: 'Russet potatoes', category: 'Produce', quantity: '5 lbs' },
        { name: 'Eggs', category: 'Refrigerated', quantity: '4' },
        { name: 'Oil', category: 'Dry Goods', quantity: '1/2 cup' },
        { name: 'Onion', category: 'Produce', quantity: '1' },
      ],
    },
  ],
  'Last-Minute Shabbos': [
    {
      name: 'Rotisserie Chicken',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Rotisserie chicken', category: 'Meat/Chicken', quantity: '2' },
      ],
    },
    {
      name: 'Challah',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Challah', category: 'Bakery', quantity: '2 loaves' },
      ],
    },
    {
      name: 'Ready-made soup',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Frozen chicken soup', category: 'Frozen', quantity: '2 quarts' },
      ],
    },
    {
      name: 'Deli platter',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Deli meats assortment', category: 'Meat/Chicken', quantity: '1 platter' },
        { name: 'Pickles', category: 'Refrigerated', quantity: '1 jar' },
        { name: 'Mustard', category: 'Refrigerated', quantity: '1 jar' },
      ],
    },
    {
      name: 'Bagged salad',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Pre-washed salad mix', category: 'Produce', quantity: '2 bags' },
        { name: 'Salad dressing', category: 'Refrigerated', quantity: '1 bottle' },
      ],
    },
    {
      name: 'Store-bought dessert',
      mealType: 'Friday Night',
      ingredients: [
        { name: 'Pareve cake or cookies', category: 'Bakery', quantity: '1' },
      ],
    },
  ],
}

export const LEARN_CONTENT: LearnContent[] = [
  {
    id: 'l1',
    title: 'The Art of Shabbos Cooking: Plan Once, Cook Twice',
    description: 'How to batch cook efficiently for Friday night and Shabbos lunch without spending all week in the kitchen.',
    category: 'Cooking',
    url: 'https://www.chabad.org/library/article_cdo/aid/253285/jewish/Shabbos-Cooking.htm',
    duration: '8 min read',
    type: 'article',
    featured: true,
  },
  {
    id: 'l2',
    title: 'Perfect Shabbos Brisket Every Time',
    description: 'A foolproof brisket recipe that gets better the next day — ideal for Shabbos lunch leftovers.',
    category: 'Cooking',
    url: 'https://www.kosher.com/recipe/shabbos-brisket',
    duration: '12 min read',
    type: 'recipe',
  },
  {
    id: 'l3',
    title: 'Easy Crowd-Pleasing Cholent',
    description: 'A hearty Shabbos lunch cholent that cooks overnight and feeds a crowd. Perfect for large gatherings.',
    category: 'Cooking',
    url: 'https://www.kosher.com/recipe/cholent',
    duration: '5 min read',
    type: 'recipe',
  },
  {
    id: 'l4',
    title: 'Hosting Shabbos Guests on Any Budget',
    description: 'Tips from seasoned Shabbos hosts on how to welcome guests warmly without breaking the bank.',
    category: 'Hosting',
    url: 'https://www.aish.com/sh/shbt/48910881.html',
    duration: '6 min read',
    type: 'article',
    featured: true,
  },
  {
    id: 'l5',
    title: 'The Mitzvah of Hachnasat Orchim',
    description: 'Understanding the deep Jewish value of welcoming guests and how it transforms the Shabbos experience.',
    category: 'Hosting',
    url: 'https://www.chabad.org/library/article_cdo/aid/1226530/jewish/Hospitality.htm',
    duration: '5 min read',
    type: 'article',
  },
  {
    id: 'l6',
    title: 'Shabbos Zemirot: Songs for Your Table',
    description: 'Learn the most popular Shabbos table songs to enliven your Friday night and Shabbos lunch meals.',
    category: 'Hosting',
    url: 'https://www.chabad.org/library/article_cdo/aid/144874/jewish/Shabbat-Songs.htm',
    duration: '4 min read',
    type: 'article',
  },
  {
    id: 'l7',
    title: 'Setting a Beautiful Shabbos Table',
    description: 'Simple ideas to elevate your table setting with flowers, candles, and thoughtful details that create ambiance.',
    category: 'Table Setup',
    url: 'https://www.myjewishlearning.com/article/shabbat-table-setting/',
    duration: '4 min read',
    type: 'article',
    featured: true,
  },
  {
    id: 'l8',
    title: 'The Kiddush Cup: History and Meaning',
    description: 'Exploring the beautiful traditions behind the Kiddush cup and how to choose the right one for your family.',
    category: 'Table Setup',
    url: 'https://www.chabad.org/library/article_cdo/aid/4649/jewish/Kiddush.htm',
    duration: '6 min read',
    type: 'article',
  },
  {
    id: 'l9',
    title: 'The 39 Melachot: A Practical Overview',
    description: 'A friendly guide to the categories of work prohibited on Shabbos and how they apply to modern life.',
    category: 'Erev Shabbos Logistics',
    url: 'https://www.myjewishlearning.com/article/the-39-categories-of-shabbat-work/',
    duration: '10 min read',
    type: 'article',
    featured: true,
  },
  {
    id: 'l10',
    title: 'Setting Up Your Shabbos Timers and Hot Plate',
    description: 'A step-by-step guide to preparing your appliances and timers before candle lighting.',
    category: 'Erev Shabbos Logistics',
    url: 'https://www.chabad.org/library/article_cdo/aid/561916/jewish/Hot-Plate-and-Blech.htm',
    duration: '5 min read',
    type: 'article',
  },
  {
    id: 'l11',
    title: 'Planning a Shabbos Sheva Brachos',
    description: 'How to honor a newlywed couple at your Shabbos table with the seven blessings and proper customs.',
    category: 'Simchas',
    url: 'https://www.aish.com/jl/l/m/48954006.html',
    duration: '7 min read',
    type: 'article',
    featured: true,
  },
  {
    id: 'l12',
    title: 'Bar and Bat Mitzvah Shabbos Weekend Planning',
    description: 'Coordinating meals, guests, and logistics for a simcha-weekend Shabbos with out-of-town guests.',
    category: 'Simchas',
    url: 'https://www.myjewishlearning.com/article/bar-bat-mitzvah-planning/',
    duration: '9 min read',
    type: 'article',
  },
  {
    id: 'l13',
    title: 'Rosh Hashana Menu Planning Guide',
    description: 'Traditional foods, symbolic simanim, and a complete menu plan for the High Holiday Yom Tov meals.',
    category: 'Yom Tov',
    url: 'https://www.chabad.org/holidays/JewishNewYear/template_cdo/aid/4762/jewish/Rosh-Hashana-Menu.htm',
    duration: '8 min read',
    type: 'recipe',
    featured: true,
  },
  {
    id: 'l14',
    title: 'Pesach Hosting: The Ultimate Checklist',
    description: 'Everything you need to prepare your home and kitchen for Passover, including bedikah and bitul chametz.',
    category: 'Yom Tov',
    url: 'https://www.aish.com/h/pes/p/48916991.html',
    duration: '11 min read',
    type: 'article',
  },
]

export const SUGGESTED_DISHES: SuggestedDish[] = [
  // DIPS
  {
    name: 'Heimishe Techina',
    category: 'Dips',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Classic creamy techina, perfect with challah.',
    ingredients: ['raw tahini', 'lemon juice', 'garlic', 'salt', 'water', 'parsley optional'],
    steps: ['Mix tahini, lemon, garlic, and salt.', 'Slowly add water until creamy.', 'Top with parsley if desired.'],
  },
  {
    name: 'Geshmake Matbucha',
    category: 'Dips',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Slow-cooked tomato and pepper dip with a little kick.',
    ingredients: ['tomatoes', 'red peppers', 'garlic', 'oil', 'paprika', 'salt', 'black pepper', 'optional jalapeño'],
    steps: ['Cook tomatoes, peppers, and garlic with oil.', 'Season well.', 'Simmer until thick and jammy.'],
  },
  {
    name: 'Shabbos Kodesh Chummus',
    category: 'Dips',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Smooth hummus for challah dipping.',
    ingredients: ['chickpeas', 'tahini', 'lemon juice', 'garlic', 'salt', 'olive oil', 'water'],
    steps: ['Blend chickpeas, tahini, lemon, garlic, and salt.', 'Add water until smooth.', 'Drizzle with olive oil.'],
  },
  {
    name: "Zaidy's Eggplant Dip",
    category: 'Dips',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Roasted eggplant dip with garlic and mayo.',
    ingredients: ['eggplant', 'garlic', 'mayonnaise', 'salt', 'pepper', 'lemon juice'],
    steps: ['Roast eggplant until soft.', 'Scoop out flesh.', 'Mix with garlic, mayo, lemon, salt, and pepper.'],
  },
  {
    name: 'Fire Lechaim Jalapeño Dip',
    category: 'Dips',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Spicy green dip for people who like a kick.',
    ingredients: ['jalapeños', 'garlic', 'cilantro', 'oil', 'lemon juice', 'salt'],
    steps: ['Blend jalapeños, garlic, cilantro, oil, lemon, and salt.', 'Chill before serving.'],
  },
  {
    name: "Bubby's Babaganoush",
    category: 'Dips',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Creamy smoky eggplant dip.',
    ingredients: ['eggplant', 'tahini', 'garlic', 'lemon juice', 'salt', 'olive oil'],
    steps: ['Roast eggplant.', 'Blend with tahini, garlic, lemon, and salt.', 'Top with olive oil.'],
  },
  {
    name: 'Sweet Shabbos Onion Dip',
    category: 'Dips',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Caramelized onion dip that goes perfectly with challah.',
    ingredients: ['onions', 'oil', 'salt', 'pepper', 'mayonnaise', 'optional garlic powder'],
    steps: ['Slowly sauté onions until golden.', 'Cool.', 'Mix with mayo and seasoning.'],
  },
  {
    name: 'Yerushalmi Olive Tapenade',
    category: 'Dips',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Salty olive spread for a more Israeli-style table.',
    ingredients: ['green olives', 'black olives', 'garlic', 'olive oil', 'lemon juice', 'parsley'],
    steps: ['Pulse olives, garlic, oil, lemon, and parsley.', 'Serve chunky or smooth.'],
  },

  // CHALLAH / BREAD
  {
    name: 'Golden Licht Challah',
    category: 'Challah',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Classic sweet braided challah.',
    ingredients: ['flour', 'yeast', 'sugar', 'eggs', 'oil', 'water', 'salt', 'sesame or poppy seeds'],
    steps: ['Mix and knead dough.', 'Let rise.', 'Shape, rise again, egg wash, and bake until golden.'],
  },
  {
    name: 'Mini Challah Rolls',
    category: 'Challah',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Individual challah rolls for guests or kids.',
    ingredients: ['challah dough', 'egg wash', 'sesame seeds'],
    steps: ['Divide dough into small portions.', 'Shape into rolls.', 'Rise, egg wash, and bake.'],
  },
  {
    name: 'Pull-Apart Garlic Challah',
    category: 'Challah',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Savory garlic challah for a fun appetizer.',
    ingredients: ['challah dough', 'garlic', 'oil', 'parsley', 'salt'],
    steps: ['Shape dough into small balls.', 'Coat with garlic oil.', 'Bake together in a pan.'],
  },

  // FISH / APPETIZERS
  {
    name: 'Heimishe Gefilte Fish',
    category: 'Fish/Appetizer',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Classic gefilte fish with carrots.',
    ingredients: ['gefilte fish loaf', 'carrots', 'onion', 'salt', 'pepper', 'sugar optional'],
    steps: ['Boil water with carrots and onion.', 'Add gefilte fish loaf.', 'Simmer until cooked and slice when cooled.'],
  },
  {
    name: 'Sweet Chili Salmon Bites',
    category: 'Fish/Appetizer',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Small salmon pieces with sticky sweet chili glaze.',
    ingredients: ['salmon cubes', 'sweet chili sauce', 'soy sauce', 'garlic', 'sesame seeds'],
    steps: ['Coat salmon with sauce and garlic.', 'Bake until cooked.', 'Top with sesame seeds.'],
  },
  {
    name: "L'kovod Shabbos Salmon",
    category: 'Fish/Appetizer',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Simple baked salmon with lemon and herbs.',
    ingredients: ['salmon fillet', 'lemon juice', 'olive oil', 'garlic', 'salt', 'pepper', 'dill'],
    steps: ['Season salmon.', 'Bake until flaky.', 'Serve warm or room temperature.'],
  },
  {
    name: 'Honey Mustard Salmon',
    category: 'Fish/Appetizer',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Easy sweet and tangy salmon.',
    ingredients: ['salmon', 'honey', 'Dijon mustard', 'garlic', 'salt', 'pepper'],
    steps: ['Mix honey, mustard, and garlic.', 'Spread over salmon.', 'Bake until done.'],
  },
  {
    name: 'Yerushalmi Tuna Plate',
    category: 'Fish/Appetizer',
    mealFit: ['Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Simple tuna salad served with pickles and crackers.',
    ingredients: ['canned tuna', 'mayonnaise', 'pickles', 'celery', 'salt', 'pepper'],
    steps: ['Mix tuna with mayo and chopped vegetables.', 'Serve chilled with crackers or challah.'],
  },
  {
    name: 'Crispy Schnitzel Fingers',
    category: 'Fish/Appetizer',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Mini schnitzel strips that work as an appetizer or kid-friendly main.',
    ingredients: ['chicken cutlets', 'eggs', 'bread crumbs', 'salt', 'pepper', 'garlic powder', 'oil'],
    steps: ['Dip chicken in egg and crumbs.', 'Fry until golden.', 'Serve with dipping sauce.'],
  },
  {
    name: 'Deli Roll Simcha Slices',
    category: 'Fish/Appetizer',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Classic puff pastry deli roll.',
    ingredients: ['puff pastry', 'deli meats', 'mustard', 'duck sauce or BBQ sauce', 'egg wash'],
    steps: ['Layer deli inside puff pastry.', 'Add sauce.', 'Roll, egg wash, and bake until golden.'],
  },

  // SOUPS
  {
    name: "Bubby's Golden Chicken Soup",
    category: 'Soup',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Classic clear chicken soup with vegetables.',
    ingredients: ['chicken bones or chicken pieces', 'carrots', 'celery', 'onion', 'parsnip', 'salt', 'pepper', 'dill'],
    steps: ['Add chicken and vegetables to pot.', 'Cover with water.', 'Simmer for several hours and strain if desired.'],
  },
  {
    name: 'Kneidelach Kavod Soup',
    category: 'Soup',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Chicken soup with soft matzah balls.',
    ingredients: ['chicken soup', 'matzah meal', 'eggs', 'oil', 'salt', 'pepper'],
    steps: ['Mix matzah ball batter.', 'Chill.', 'Boil balls separately or in soup until fluffy.'],
  },
  {
    name: 'Creamy Butternut Menucha Soup',
    category: 'Soup',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Smooth butternut squash soup.',
    ingredients: ['butternut squash', 'onion', 'carrots', 'garlic', 'vegetable broth', 'salt', 'pepper'],
    steps: ['Sauté onion and garlic.', 'Add squash, carrots, and broth.', 'Cook until soft and blend.'],
  },
  {
    name: 'Leil Shabbos Vegetable Soup',
    category: 'Soup',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Simple hearty vegetable soup.',
    ingredients: ['onion', 'carrots', 'celery', 'zucchini', 'potatoes', 'tomatoes', 'broth', 'salt', 'pepper'],
    steps: ['Sauté vegetables.', 'Add broth.', 'Simmer until vegetables are tender.'],
  },
  {
    name: 'Sweet Potato Neshama Soup',
    category: 'Soup',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Creamy sweet potato soup with warm flavor.',
    ingredients: ['sweet potatoes', 'onion', 'garlic', 'carrots', 'broth', 'salt', 'pepper', 'cinnamon optional'],
    steps: ['Cook vegetables in broth.', 'Blend smooth.', 'Season to taste.'],
  },

  // MAINS - CHICKEN
  {
    name: 'Classic Shabbos Roast Chicken',
    category: 'Main',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Simple roast chicken that always works.',
    ingredients: ['chicken bottoms or whole chicken', 'oil', 'paprika', 'garlic powder', 'onion powder', 'salt', 'pepper'],
    steps: ['Season chicken well.', 'Bake covered, then uncover to brown.', 'Serve with pan juices.'],
  },
  {
    name: 'Sweet Lokshen BBQ Chicken',
    category: 'Main',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Sweet saucy chicken kids usually like.',
    ingredients: ['chicken pieces', 'BBQ sauce', 'duck sauce', 'garlic', 'onion'],
    steps: ['Place chicken in pan.', 'Cover with sauces and aromatics.', 'Bake until tender.'],
  },
  {
    name: 'Apricot Simcha Chicken',
    category: 'Main',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Classic sweet apricot chicken.',
    ingredients: ['chicken pieces', 'apricot jam', 'French dressing', 'onion soup mix'],
    steps: ['Mix sauce ingredients.', 'Pour over chicken.', 'Bake covered, then uncover.'],
  },
  {
    name: 'Yerushalmi Spice Chicken',
    category: 'Main',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Warm Middle Eastern-style spiced chicken.',
    ingredients: ['chicken', 'cumin', 'paprika', 'turmeric', 'garlic', 'oil', 'salt', 'pepper'],
    steps: ['Rub chicken with spices and oil.', 'Bake until deeply colored and cooked through.'],
  },
  {
    name: 'Honey Garlic Oneg Chicken',
    category: 'Main',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Sticky honey garlic chicken.',
    ingredients: ['chicken pieces', 'honey', 'soy sauce', 'garlic', 'ginger optional', 'pepper'],
    steps: ['Mix sauce.', 'Pour over chicken.', 'Bake until glazed and tender.'],
  },
  {
    name: 'Crispy Potato Pan Chicken',
    category: 'Main',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Chicken roasted over potatoes in one pan.',
    ingredients: ['chicken', 'potatoes', 'onions', 'oil', 'paprika', 'garlic powder', 'salt', 'pepper'],
    steps: ['Layer potatoes and onions.', 'Place chicken on top.', 'Season and bake until chicken and potatoes are done.'],
  },
  {
    name: 'Shabbos Schnitzel Platter',
    category: 'Main',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'Classic fried schnitzel for lunch.',
    ingredients: ['chicken cutlets', 'eggs', 'bread crumbs', 'flour optional', 'salt', 'pepper', 'oil'],
    steps: ['Bread chicken cutlets.', 'Fry until golden.', 'Serve warm or room temperature.'],
  },
  {
    name: "Sesame Chicken L'kavod Guests",
    category: 'Main',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Sweet sesame chicken pieces.',
    ingredients: ['chicken cutlets', 'cornstarch', 'soy sauce', 'brown sugar', 'garlic', 'sesame seeds'],
    steps: ['Coat and cook chicken pieces.', 'Make sweet soy garlic sauce.', 'Toss together and top with sesame.'],
  },

  // MAINS - MEAT
  {
    name: 'Yom Tov Style Brisket',
    category: 'Main',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Tender brisket with onions and sauce.',
    ingredients: ['brisket', 'onions', 'garlic', 'ketchup or tomato sauce', 'brown sugar', 'wine optional', 'salt', 'pepper'],
    steps: ['Sear or place brisket in pan.', 'Cover with onions and sauce.', 'Bake low and slow until tender.'],
  },
  {
    name: 'Sweet and Sour Meatballs',
    category: 'Main',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Classic meatballs in sweet tomato sauce.',
    ingredients: ['ground beef', 'egg', 'bread crumbs', 'onion', 'tomato sauce', 'brown sugar', 'lemon juice'],
    steps: ['Form meatballs.', 'Simmer in sweet and sour sauce.', 'Cook until tender.'],
  },
  {
    name: 'Heimishe Cholent Meat',
    category: 'Main',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'Meaty cholent centerpiece.',
    ingredients: ['stew meat or flanken', 'potatoes', 'beans', 'barley', 'onion', 'garlic', 'paprika', 'salt', 'pepper'],
    steps: ['Layer cholent ingredients.', 'Cover with water.', 'Cook overnight in crockpot or oven.'],
  },
  {
    name: 'Mini Yapchik Squares',
    category: 'Main',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'Potato kugel-style meat bake.',
    ingredients: ['potatoes', 'eggs', 'onion', 'oil', 'salt', 'pepper', 'flanken or meat'],
    steps: ['Grate potatoes and mix kugel batter.', 'Layer with meat.', 'Bake low and slow until rich.'],
  },
  {
    name: 'Pulled Beef Shabbos Sliders',
    category: 'Main',
    mealFit: ['Shabbos Lunch', 'Simcha', 'Yom Tov'],
    description: 'Soft shredded beef for rolls or challah.',
    ingredients: ['beef roast', 'BBQ sauce', 'onions', 'garlic', 'salt', 'pepper'],
    steps: ['Cook beef with sauce and onions until soft.', 'Shred.', 'Serve with rolls or challah.'],
  },

  // SIDES / KUGELS
  {
    name: "Bubby's Potato Kugel",
    category: 'Side/Kugel',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Classic crispy potato kugel.',
    ingredients: ['potatoes', 'onion', 'eggs', 'oil', 'salt', 'pepper'],
    steps: ['Grate potatoes and onion.', 'Mix with eggs, oil, and seasoning.', 'Bake hot until crispy.'],
  },
  {
    name: 'Yerushalmi Kugel',
    category: 'Side/Kugel',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'Sweet peppery noodle kugel.',
    ingredients: ['thin noodles', 'sugar', 'oil', 'eggs', 'black pepper', 'salt'],
    steps: ['Cook noodles.', 'Caramelize sugar carefully.', 'Mix with eggs and pepper.', 'Bake until set.'],
  },
  {
    name: 'Lukshen Kugel Menucha',
    category: 'Side/Kugel',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Classic noodle kugel, sweet or savory.',
    ingredients: ['egg noodles', 'eggs', 'oil', 'sugar or salt', 'pepper', 'cinnamon optional'],
    steps: ['Cook noodles.', 'Mix with eggs and seasoning.', 'Bake until golden.'],
  },
  {
    name: 'Sweet Potato Kugel',
    category: 'Side/Kugel',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Soft sweet kugel with warm flavor.',
    ingredients: ['sweet potatoes', 'eggs', 'oil', 'sugar', 'cinnamon', 'salt'],
    steps: ['Grate or mash sweet potatoes.', 'Mix with eggs and seasoning.', 'Bake until set.'],
  },
  {
    name: 'Broccoli Kugel Kavod',
    category: 'Side/Kugel',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Easy vegetable kugel.',
    ingredients: ['frozen broccoli', 'eggs', 'mayonnaise', 'onion soup mix', 'salt', 'pepper'],
    steps: ['Cook or thaw broccoli.', 'Mix with eggs and seasonings.', 'Bake until firm.'],
  },
  {
    name: 'Cauliflower Kugel',
    category: 'Side/Kugel',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Lighter vegetable kugel.',
    ingredients: ['cauliflower', 'eggs', 'onion', 'oil', 'salt', 'pepper', 'garlic powder'],
    steps: ['Cook cauliflower.', 'Mash slightly.', 'Mix with eggs and seasoning.', 'Bake.'],
  },
  {
    name: 'Roasted Potato Lechaim Wedges',
    category: 'Side',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Crispy roasted potato wedges.',
    ingredients: ['potatoes', 'oil', 'paprika', 'garlic powder', 'salt', 'pepper'],
    steps: ['Cut potatoes.', 'Toss with oil and spices.', 'Roast until crispy.'],
  },
  {
    name: 'Honey Carrot Tzimmes',
    category: 'Side',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Sweet carrots with honey.',
    ingredients: ['carrots', 'honey', 'orange juice', 'cinnamon', 'salt', 'optional sweet potatoes'],
    steps: ['Slice carrots.', 'Cook with honey and juice.', 'Simmer or bake until soft.'],
  },
  {
    name: 'Garlic Green Beans',
    category: 'Side',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Simple green vegetable side.',
    ingredients: ['green beans', 'garlic', 'oil', 'salt', 'pepper', 'lemon optional'],
    steps: ['Toss green beans with oil and garlic.', 'Roast or sauté.', 'Season to taste.'],
  },
  {
    name: 'Rice Pilaf Shabbos Style',
    category: 'Side',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Simple rice with onions and vegetables.',
    ingredients: ['rice', 'onion', 'carrots', 'oil', 'broth', 'salt', 'pepper'],
    steps: ['Sauté onion and carrots.', 'Add rice and broth.', 'Cook until fluffy.'],
  },

  // SALADS
  {
    name: 'Israeli Salad Mamash',
    category: 'Salad',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Fresh chopped cucumber tomato salad.',
    ingredients: ['cucumbers', 'tomatoes', 'red onion', 'lemon juice', 'olive oil', 'salt', 'pepper'],
    steps: ['Dice vegetables small.', 'Dress with lemon, oil, salt, and pepper.'],
  },
  {
    name: 'Crunchy Purple Cabbage Salad',
    category: 'Salad',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Sweet tangy cabbage salad.',
    ingredients: ['purple cabbage', 'vinegar', 'sugar', 'oil', 'salt', 'pepper', 'sesame seeds optional'],
    steps: ['Shred cabbage.', 'Mix dressing.', 'Toss and let marinate.'],
  },
  {
    name: 'Cucumber Dill Menucha Salad',
    category: 'Salad',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Cool cucumber salad.',
    ingredients: ['cucumbers', 'dill', 'vinegar', 'sugar', 'salt', 'pepper'],
    steps: ['Slice cucumbers thin.', 'Mix with dressing and dill.', 'Chill.'],
  },
  {
    name: 'Shabbos Caesar Salad',
    category: 'Salad',
    mealFit: ['Friday Night', 'Yom Tov'],
    description: 'Romaine salad with creamy dressing.',
    ingredients: ['romaine lettuce', 'croutons', 'Caesar dressing', 'optional grilled chicken'],
    steps: ['Wash and chop romaine.', 'Add dressing before serving.', 'Top with croutons.'],
  },
  {
    name: 'Sweet Noodle Crunch Salad',
    category: 'Salad',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Cabbage salad with crunchy noodles.',
    ingredients: ['cabbage', 'ramen noodles', 'sliced almonds optional', 'oil', 'vinegar', 'sugar', 'soy sauce'],
    steps: ['Mix cabbage with dressing.', 'Add crunchy noodles before serving.'],
  },
  {
    name: 'Gefen Garden Salad',
    category: 'Salad',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Basic green salad with vegetables.',
    ingredients: ['lettuce', 'cucumbers', 'tomatoes', 'carrots', 'red onion', 'dressing'],
    steps: ['Chop vegetables.', 'Toss with dressing right before serving.'],
  },
  {
    name: "Beet Salad L'kavod Shabbos",
    category: 'Salad',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Sweet beet salad.',
    ingredients: ['cooked beets', 'red onion', 'oil', 'vinegar', 'sugar', 'salt', 'pepper'],
    steps: ['Slice beets.', 'Mix with onion and dressing.', 'Chill.'],
  },
  {
    name: 'Avocado Tomato Geshmak Salad',
    category: 'Salad',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Fresh avocado salad.',
    ingredients: ['avocados', 'tomatoes', 'red onion', 'lime or lemon juice', 'salt', 'pepper'],
    steps: ['Chop vegetables.', 'Toss gently with lemon or lime and seasoning.'],
  },
  {
    name: 'Mango Cabbage Simcha Slaw',
    category: 'Salad',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Simcha', 'Yom Tov'],
    description: 'Bright sweet slaw for a nicer table.',
    ingredients: ['cabbage', 'mango', 'scallions', 'oil', 'lime juice', 'honey', 'salt'],
    steps: ['Shred cabbage and slice mango.', 'Mix dressing.', 'Toss before serving.'],
  },
  {
    name: 'Egg Salad Oneg',
    category: 'Salad',
    mealFit: ['Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Classic egg salad.',
    ingredients: ['hard-boiled eggs', 'mayonnaise', 'salt', 'pepper', 'onion powder optional'],
    steps: ['Mash eggs.', 'Mix with mayo and seasoning.', 'Chill.'],
  },

  // CHOLENT / LUNCH
  {
    name: 'Classic Heimishe Cholent',
    category: 'Cholent/Lunch',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'Traditional meat cholent.',
    ingredients: ['potatoes', 'beans', 'barley', 'meat', 'onion', 'garlic', 'paprika', 'salt', 'pepper', 'water'],
    steps: ['Layer potatoes, beans, barley, and meat.', 'Season well.', 'Cook overnight.'],
  },
  {
    name: 'Kishka Kavod Cholent',
    category: 'Cholent/Lunch',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'Cholent with kishka for extra heimish flavor.',
    ingredients: ['cholent base', 'kishka', 'meat', 'potatoes', 'beans', 'barley'],
    steps: ['Prepare cholent base.', 'Place kishka on top.', 'Cook overnight until soft.'],
  },
  {
    name: 'Chicken Cholent Lighter Style',
    category: 'Cholent/Lunch',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'Chicken-based cholent instead of beef.',
    ingredients: ['chicken pieces', 'potatoes', 'beans', 'barley', 'onion', 'paprika', 'salt', 'pepper'],
    steps: ['Layer ingredients.', 'Add water and seasoning.', 'Cook overnight.'],
  },
  {
    name: 'Vegetarian Cholent Menucha',
    category: 'Cholent/Lunch',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'No-meat cholent option.',
    ingredients: ['potatoes', 'sweet potatoes', 'beans', 'barley', 'onions', 'garlic', 'paprika', 'salt', 'pepper'],
    steps: ['Combine ingredients in crockpot.', 'Season well.', 'Cook overnight.'],
  },
  {
    name: 'Yerushalmi Overnight Kugel',
    category: 'Cholent/Lunch',
    mealFit: ['Shabbos Lunch', 'Yom Tov'],
    description: 'Peppery noodle kugel cooked overnight.',
    ingredients: ['noodles', 'eggs', 'oil', 'sugar', 'black pepper', 'salt'],
    steps: ['Prepare noodle mixture.', 'Place in pan.', 'Bake or keep warm overnight.'],
  },

  // KIDS / EASY
  {
    name: 'Kinderlach Chicken Nuggets',
    category: 'Kids/Easy',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Simple chicken nuggets for kids.',
    ingredients: ['chicken pieces', 'egg', 'bread crumbs', 'salt', 'oil'],
    steps: ['Bread chicken pieces.', 'Bake or fry until cooked.', 'Serve with ketchup or sauce.'],
  },
  {
    name: 'Mini Hot Dog Pastry Bites',
    category: 'Kids/Easy',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Simcha', 'Yom Tov'],
    description: 'Kid-friendly puff pastry hot dog bites.',
    ingredients: ['mini hot dogs', 'puff pastry', 'egg wash'],
    steps: ['Wrap hot dogs in puff pastry.', 'Brush with egg.', 'Bake until golden.'],
  },
  {
    name: 'Shabbos Macaroni Side',
    category: 'Kids/Easy',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Plain pasta side for picky kids.',
    ingredients: ['pasta', 'oil or margarine', 'salt', 'garlic powder optional'],
    steps: ['Cook pasta.', 'Toss with oil and seasoning.', 'Serve plain or with sauce.'],
  },
  {
    name: 'Sweet Noodle Kinder Kugel',
    category: 'Kids/Easy',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Simple sweet noodle kugel kids usually like.',
    ingredients: ['noodles', 'eggs', 'sugar', 'cinnamon', 'oil'],
    steps: ['Cook noodles.', 'Mix with eggs, sugar, cinnamon, and oil.', 'Bake until set.'],
  },
  {
    name: 'Mini Meatballs for Kinderlach',
    category: 'Kids/Easy',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Small sweet meatballs for kids.',
    ingredients: ['ground beef', 'egg', 'bread crumbs', 'ketchup', 'brown sugar', 'tomato sauce'],
    steps: ['Form small meatballs.', 'Simmer in sweet tomato sauce.', 'Serve warm.'],
  },

  // DESSERTS
  {
    name: "Bubby's Brownies",
    category: 'Dessert',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Classic fudgy brownies.',
    ingredients: ['flour', 'cocoa', 'sugar', 'eggs', 'oil', 'vanilla', 'salt', 'chocolate chips optional'],
    steps: ['Mix wet and dry ingredients.', 'Pour into pan.', 'Bake until set.'],
  },
  {
    name: 'Chocolate Chip Oneg Cookies',
    category: 'Dessert',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Classic chocolate chip cookies.',
    ingredients: ['flour', 'sugar', 'brown sugar', 'eggs', 'oil or margarine', 'vanilla', 'baking soda', 'chocolate chips'],
    steps: ['Mix dough.', 'Scoop onto tray.', 'Bake until golden.'],
  },
  {
    name: 'Apple Kugel Dessert',
    category: 'Dessert',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Sweet apple bake.',
    ingredients: ['apples', 'sugar', 'cinnamon', 'eggs', 'oil', 'flour'],
    steps: ['Slice apples.', 'Mix batter.', 'Bake until golden and soft.'],
  },
  {
    name: 'Cinnamon Babka Bites',
    category: 'Dessert',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Simcha', 'Yom Tov'],
    description: 'Small cinnamon pastry-style dessert.',
    ingredients: ['dough or puff pastry', 'cinnamon', 'sugar', 'oil or margarine', 'egg wash'],
    steps: ['Spread cinnamon sugar filling.', 'Roll or twist.', 'Bake until golden.'],
  },
  {
    name: 'Pareve Ice Cream Sundae Bar',
    category: 'Dessert',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Simcha', 'Yom Tov'],
    description: 'Easy crowd dessert with toppings.',
    ingredients: ['pareve ice cream', 'chocolate syrup', 'sprinkles', 'cookies', 'fruit'],
    steps: ['Set out ice cream and toppings.', 'Let guests build their own dessert.'],
  },
  {
    name: 'Fruit Platter Menucha',
    category: 'Dessert',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Seudah Shlishis', 'Yom Tov'],
    description: 'Simple fresh fruit platter.',
    ingredients: ['grapes', 'melon', 'pineapple', 'berries', 'oranges'],
    steps: ['Wash and cut fruit.', 'Arrange on platter.', 'Chill until serving.'],
  },
  {
    name: 'Chocolate Mousse Cups',
    category: 'Dessert',
    mealFit: ['Friday Night', 'Simcha', 'Yom Tov'],
    description: 'Individual mousse cups for a nicer meal.',
    ingredients: ['pareve whipping cream', 'chocolate', 'sugar', 'vanilla', 'cookie crumbs optional'],
    steps: ['Melt chocolate.', 'Whip cream.', 'Fold together and portion into cups.'],
  },
  {
    name: "Marble Cake L'kavod Shabbos",
    category: 'Dessert',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Classic pareve marble cake.',
    ingredients: ['flour', 'sugar', 'eggs', 'oil', 'orange juice', 'baking powder', 'cocoa'],
    steps: ['Mix vanilla batter.', 'Separate some and add cocoa.', 'Swirl and bake.'],
  },
  {
    name: 'Easy Kokosh Cake',
    category: 'Dessert',
    mealFit: ['Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Chocolate rolled cake.',
    ingredients: ['dough', 'cocoa', 'sugar', 'oil', 'vanilla', 'egg wash'],
    steps: ['Roll dough thin.', 'Spread cocoa sugar filling.', 'Roll up and bake.'],
  },
  {
    name: 'Rice Krispie Simcha Squares',
    category: 'Dessert',
    mealFit: ['Shabbos Lunch', 'Simcha', 'Yom Tov'],
    description: 'Fast no-bake crunchy dessert.',
    ingredients: ['crispy rice cereal', 'marshmallows', 'oil or margarine', 'chocolate optional'],
    steps: ['Melt marshmallows.', 'Mix with cereal.', 'Press into pan and cool.'],
  },

  // SEUDAH SHLISHIS
  {
    name: 'Seudah Shlishis Tuna Board',
    category: 'Seudah Shlishis',
    mealFit: ['Seudah Shlishis'],
    description: 'Tuna, crackers, pickles, and vegetables.',
    ingredients: ['tuna salad', 'crackers', 'pickles', 'cucumbers', 'tomatoes', 'olives'],
    steps: ['Prepare tuna salad.', 'Arrange with crackers and vegetables.'],
  },
  {
    name: 'Egg Salad and Challah Rolls',
    category: 'Seudah Shlishis',
    mealFit: ['Seudah Shlishis'],
    description: 'Simple classic third meal.',
    ingredients: ['egg salad', 'small challah rolls', 'pickles', 'lettuce optional'],
    steps: ['Prepare egg salad.', 'Serve with rolls and sides.'],
  },
  {
    name: 'Salmon Salad Seudah',
    category: 'Seudah Shlishis',
    mealFit: ['Seudah Shlishis'],
    description: 'Flaked salmon salad for a lighter meal.',
    ingredients: ['cooked salmon', 'mayonnaise', 'celery', 'lemon juice', 'salt', 'pepper'],
    steps: ['Flake salmon.', 'Mix with mayo, celery, lemon, and seasoning.'],
  },
  {
    name: 'Avocado Toast Shalosh Seudos',
    category: 'Seudah Shlishis',
    mealFit: ['Seudah Shlishis'],
    description: 'Avocado spread with challah or crackers.',
    ingredients: ['avocados', 'lemon juice', 'salt', 'pepper', 'challah or crackers'],
    steps: ['Mash avocado with lemon and seasoning.', 'Serve with challah or crackers.'],
  },
  {
    name: 'Cheese Board Dairy Style',
    category: 'Seudah Shlishis',
    mealFit: ['Seudah Shlishis'],
    description: 'Dairy board if the meal is dairy.',
    ingredients: ['cheese', 'crackers', 'grapes', 'vegetables', 'spreads'],
    steps: ['Arrange cheese, crackers, fruit, and vegetables on a board.'],
  },

  // SIMCHA / HOSTING EXTRAS
  {
    name: 'Shalom Zachar Chickpea Bowl',
    category: 'Simcha',
    mealFit: ['Simcha', 'Shalom Zachar'],
    description: 'Classic chickpeas for a shalom zachar.',
    ingredients: ['canned chickpeas', 'salt', 'pepper', 'paprika', 'oil optional'],
    steps: ['Rinse chickpeas.', 'Season simply.', 'Serve in bowls.'],
  },
  {
    name: 'Kiddush Herring Board',
    category: 'Simcha',
    mealFit: ['Simcha', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Herring and crackers board for kiddush-style hosting.',
    ingredients: ['herring', 'crackers', 'pickles', 'onions', 'olives'],
    steps: ['Arrange herring and sides on platter.', 'Serve chilled.'],
  },
  {
    name: 'Mini Kugel Cups',
    category: 'Simcha',
    mealFit: ['Simcha', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Individual kugel portions for a simcha.',
    ingredients: ['potato kugel batter or noodle kugel batter', 'muffin tins', 'oil spray'],
    steps: ['Prepare kugel batter.', 'Portion into muffin tins.', 'Bake until crisp.'],
  },
  {
    name: 'Mini Deli Roll Spirals',
    category: 'Simcha',
    mealFit: ['Simcha', 'Friday Night', 'Shabbos Lunch', 'Yom Tov'],
    description: 'Small deli roll slices for a crowd.',
    ingredients: ['puff pastry', 'deli', 'mustard', 'duck sauce', 'egg wash'],
    steps: ['Roll deli inside pastry.', 'Bake.', 'Slice into small spirals.'],
  },
  {
    name: 'Sheva Brachos Salad Platter',
    category: 'Simcha',
    mealFit: ['Simcha'],
    description: 'Pretty platter with multiple salads.',
    ingredients: ['Israeli salad', 'cabbage salad', 'beet salad', 'egg salad', 'pickles'],
    steps: ['Prepare several salads.', 'Arrange in sections on a large platter.'],
  },
  {
    name: 'Takeaway Cookie Bags',
    category: 'Simcha',
    mealFit: ['Simcha'],
    description: 'Simple guest takeaway bags.',
    ingredients: ['cookies', 'small bags', 'ribbon', 'thank-you tags'],
    steps: ['Bake or buy cookies.', 'Pack into bags.', 'Tie with ribbon and tags.'],
  },
]

function genId() {
  return Math.random().toString(36).slice(2) + Math.random().toString(36).slice(2)
}

export function buildSamplePlan(): Plan {
  const template = 'Standard Shabbos'
  const templateItems = MENU_TEMPLATES[template]
  const menuItems: MenuItem[] = templateItems.map(item => ({
    id: genId(),
    name: item.name,
    mealType: item.mealType,
    ingredients: item.ingredients.map(ing => ({
      id: genId(),
      name: ing.name,
      category: ing.category,
      quantity: ing.quantity,
      checked: false,
    })),
  }))

  const groceryList: GroceryItem[] = templateItems.flatMap(item =>
    item.ingredients.map(ing => ({
      id: genId(),
      name: ing.name,
      category: ing.category,
      quantity: ing.quantity,
      checked: false,
      fromMenuItem: item.name,
    }))
  )
  // Pre-check a few items
  groceryList[0] && (groceryList[0].checked = true)
  groceryList[1] && (groceryList[1].checked = true)
  groceryList[3] && (groceryList[3].checked = true)

  const tasks: Task[] = DEFAULT_TASKS.map((t, i) => ({
    id: genId(),
    title: t.title,
    timing: t.timing,
    completed: i < 4,
    isDefault: t.isDefault,
  }))

  return {
    id: genId(),
    shabbosDate: '2026-07-04',
    candleLightingTime: '8:11 PM',
    createdAt: new Date().toISOString(),
    template,
    notes: 'The Goldbergs are coming. Kids might need a separate table.',
    meals: [
      { id: genId(), type: 'Friday Night', adultCount: 8, kidCount: 4 },
      { id: genId(), type: 'Shabbos Lunch', adultCount: 6, kidCount: 4 },
    ],
    guests: [
      { id: genId(), name: 'Moshe Goldberg', isAdult: true },
      { id: genId(), name: 'Rivka Goldberg', isAdult: true },
      { id: genId(), name: 'Yosef Goldberg', isAdult: false },
      { id: genId(), name: 'Chana Cohen', isAdult: true },
      { id: genId(), name: 'Dovid Cohen', isAdult: true },
      { id: genId(), name: 'Leah Cohen', isAdult: false },
    ],
    menuItems,
    groceryList,
    tasks,
    status: 'active',
  }
}

export function createNewPlan(shabbosDate: string, candleLightingTime: string, template?: string): Plan {
  const templateItems = template ? (MENU_TEMPLATES[template] || []) : []
  const menuItems: MenuItem[] = templateItems.map(item => ({
    id: genId(),
    name: item.name,
    mealType: item.mealType,
    ingredients: item.ingredients.map(ing => ({
      id: genId(),
      name: ing.name,
      category: ing.category,
      quantity: ing.quantity,
      checked: false,
    })),
  }))
  const groceryList: GroceryItem[] = templateItems.flatMap(item =>
    item.ingredients.map(ing => ({
      id: genId(),
      name: ing.name,
      category: ing.category,
      quantity: ing.quantity,
      checked: false,
      fromMenuItem: item.name,
    }))
  )
  const tasks: Task[] = DEFAULT_TASKS.map(t => ({
    id: genId(),
    title: t.title,
    timing: t.timing,
    completed: false,
    isDefault: t.isDefault,
  }))
  return {
    id: genId(),
    shabbosDate,
    candleLightingTime,
    createdAt: new Date().toISOString(),
    template,
    meals: [
      { id: genId(), type: 'Friday Night', adultCount: 2, kidCount: 0 },
      { id: genId(), type: 'Shabbos Lunch', adultCount: 2, kidCount: 0 },
    ],
    guests: [],
    menuItems,
    groceryList,
    tasks,
    status: 'active',
  }
}
