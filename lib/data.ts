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

export type MealType = 'Friday Night' | 'Shabbos Lunch' | 'Seuda Shlishit'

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
  }
}
