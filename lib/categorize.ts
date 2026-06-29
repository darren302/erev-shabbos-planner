import { GroceryCategory } from './data'

export function guessCategory(ingredient: string): GroceryCategory {
  const s = ingredient.toLowerCase()
  if (/chicken|beef|meat|brisket|flanken|ground beef|turkey|veal|deli|hot dog|salami|kishka|schnitzel|meatball|nugget/.test(s)) return 'Meat/Chicken'
  if (/salmon|tuna|fish|gefilte|herring|tilapia|cod|halibut|canned tuna/.test(s)) return 'Fish'
  if (/challah|bread|puff pastry|roll|cake|cookie|brownie|babka|kokosh|cracker|crouton|matzah meal|matza/.test(s)) return 'Bakery'
  if (/egg|mayo|mayonnaise|sour cream|yogurt|cheese|butter|milk|cream|kefir/.test(s)) return 'Refrigerated'
  if (/frozen|ice cream|pareve ice cream|gefilte fish loaf|frozen soup/.test(s)) return 'Frozen'
  if (/paper|foil|bag|wrap|napkin|cup|plate/.test(s)) return 'Paper Goods'
  if (/wine|juice|broth|soda|water|stock|sparkling/.test(s)) return 'Drinks'
  if (/tomato|pepper|onion|garlic|carrot|celery|cucumber|lettuce|romaine|zucchini|potato|avocado|mango|lemon|lime|orange|parsley|dill|cilantro|eggplant|cabbage|beet|broccoli|cauliflower|squash|sweet potato|green bean|scallion|apple|grape|melon|pineapple|berr|fruit|parsnip|mushroom|artichoke|asparagus|kale|spinach|arugula/.test(s)) return 'Produce'
  return 'Dry Goods'
}
