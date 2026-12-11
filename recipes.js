import { ingredients } from './assets/kitchen/pantry.js?v=menu10';
export { ingredients };

export const recipes = [
  {
    id: 'egg-fried-rice', name: 'Golden egg fried rice', shortName: 'Egg fried rice',
    description: 'Your two pantry heroes, one golden little dinner.',
    ingredients: ['eggs', 'rice'], minutes: 25, color: 'gold',
    amounts: ['2 eggs', '½ cup uncooked rice (or 1½ cups freshly cooked rice)'],
    steps: ['Cook the rice following the packet instructions, then drain well. Skip this step if using freshly cooked rice.', 'Beat the eggs. Warm a non-stick pan over medium heat, adding a little oil if you like.', 'Add the eggs and gently stir until set. Add the cooked rice and stir-fry for 2–3 minutes until hot throughout.', 'Season to taste with salt, pepper, or any sauce you already have. Serve straight away.'],
    tip: 'Fluff the rice with a fork before adding it to the pan for lovely, separate grains.',
  },
  {
    id: 'tomato-eggs', name: 'Sunny tomato scramble', shortName: 'Tomato scrambled eggs',
    description: 'Soft eggs meet sweet tomatoes. Simple happiness.',
    ingredients: ['eggs', 'tomatoes'], minutes: 10, color: 'peach',
    amounts: ['2 eggs', '2 medium tomatoes, chopped'],
    steps: ['Chop the tomatoes and beat the eggs in a small bowl.', 'Warm a non-stick pan over medium heat. Add the tomatoes with a splash of water or a little oil.', 'Cook for 3–4 minutes until the tomatoes soften. Pour in the eggs and gently fold until set.', 'Season however you like and serve warm.'],
    tip: 'Cook the tomatoes first so their juices make a delicious sauce for the eggs.',
  },
  {
    id: 'tomato-rice', name: 'One-pot tomato rice', shortName: 'Tomato rice',
    description: 'Cozy, colorful, and only one pot to wash.',
    ingredients: ['rice', 'tomatoes'], minutes: 25, color: 'rose',
    amounts: ['½ cup uncooked rice', '2 medium tomatoes, chopped'],
    steps: ['Rinse the rice. Chop the tomatoes into small pieces.', 'Add the tomatoes to a saucepan with a splash of water and cook for 3–4 minutes until soft.', 'Stir in the rice. Add the water quantity recommended on your rice packet and an optional pinch of salt.', 'Cover and simmer for the time on the packet, until the rice is tender and the liquid is absorbed. Rest off the heat for 5 minutes, then fluff with a fork.'],
    tip: 'Keep the lid on while the rice cooks so the steam can do its thing.',
  },
  {
    id: 'cheesy-pasta', name: 'Comfort-in-a-bowl pasta', shortName: 'Cheesy pasta',
    description: 'A creamy, cheesy hug. You deserve this one.',
    ingredients: ['pasta', 'cheese'], minutes: 15, color: 'butter',
    amounts: ['150 g pasta', '60 g grated melting cheese'],
    steps: ['Boil the pasta in water following the packet instructions. Salt the water if you like.', 'Before draining, carefully save a cup of the starchy pasta water.', 'Return the drained pasta to the warm pan, off the heat. Add the grated cheese and a small splash of pasta water.', 'Stir well, adding a little more pasta water as needed until the cheese coats the pasta. Serve immediately.'],
    tip: 'Grate the cheese finely and stir it in off the heat for a smoother sauce.',
  },
  {
    id: 'garlic-pasta', name: 'Little garlic, big love', shortName: 'Garlic pasta',
    description: 'Fragrant garlic. Twirly pasta. Nothing extra needed.',
    ingredients: ['pasta', 'garlic'], minutes: 15, color: 'sage',
    amounts: ['150 g pasta', '3 garlic cloves, finely sliced'],
    steps: ['Boil the pasta following the packet instructions, saving a cup of pasta water before draining.', 'While the pasta cooks, peel and finely slice the garlic.', 'Gently cook the garlic in a non-stick pan with a splash of water, or a little oil if you have it, until softened and fragrant. Keep the heat low so it does not burn.', 'Toss in the cooked pasta and a splash of pasta water. Stir over low heat for a minute, season to taste, and serve.'],
    tip: 'Garlic loves gentle heat. Take your time and let its flavor mellow.',
  },
  {
    id: 'tomato-pasta', name: 'Everyday tomato pasta', shortName: 'Tomato pasta',
    description: 'A bright little classic that always feels like home.',
    ingredients: ['pasta', 'tomatoes'], minutes: 20, color: 'terracotta',
    amounts: ['150 g pasta', '3 medium tomatoes, chopped'],
    steps: ['Boil the pasta following the packet instructions. Save a cup of pasta water before draining.', 'Chop the tomatoes and place in a pan with a splash of water or a little oil.', 'Simmer for 8–10 minutes, stirring and gently crushing the tomatoes until saucy.', 'Add the pasta and a splash of pasta water. Toss until coated, season to taste, and serve.'],
    tip: 'The riper your tomatoes, the sweeter and richer your sauce will be.',
  },
  {
    id: 'nori-rolls', name: 'Little nori rice rolls', shortName: 'Nori rice rolls',
    description: 'Tender rice rolled into bite-size maki with crisp seaweed.',
    ingredients: ['rice', 'nori'], minutes: 35, color: 'sage',
    amounts: ['½ cup short-grain sushi rice', '2 sheets of roasted nori'],
    steps: ['Cook the short-grain rice.', 'Spread the rice on nori.', 'Roll and seal.', 'Slice and serve.'],
    tip: 'Short-grain rice holds its shape. Wet your fingers lightly before spreading it.',
  },
  {
    id: 'california-rolls', shortName: 'California rolls', minutes: 45,
    ingredients: ['rice', 'nori', 'crab', 'avocado', 'cucumber'],
    amounts: ['½ cup short-grain sushi rice', '2 roasted nori sheets', '4 ready-to-eat imitation crab sticks', '½ avocado', '¼ cucumber'],
    tip: 'Cover your mat with food wrap so the rice releases cleanly.',
  },
  {
    id: 'cheese-pizza', shortName: 'Cheese pizza', minutes: 30,
    ingredients: ['dough', 'tomatoes', 'cheese'],
    amounts: ['1 small ball prepared pizza dough', '1 ripe tomato, grated and drained', '75 g mozzarella or other melting cheese'],
    tip: 'Drain the tomato well to keep the middle of the pizza crisp.',
  },
  {
    id: 'apple-hand-pies', shortName: 'Apple hand pies', minutes: 40,
    ingredients: ['apple', 'pastry'],
    amounts: ['1 sweet apple, finely diced', '1 small sheet ready-rolled puff pastry, thawed but cold'],
    tip: 'Leave a clean border around the filling so the pastry seals.',
  },
];

/** Matching has no side effects; order ties retain the original recipe order. */
export function matchRecipes(selectedIngredients) {
  const selected = new Set(selectedIngredients);
  return recipes.map((recipe, index) => {
    const missing = recipe.ingredients.filter(id => !selected.has(id));
    return { ...recipe, missing, ready: missing.length === 0, index };
  }).sort((a, b) => a.missing.length - b.missing.length || a.index - b.index);
}

export function ingredientName(id) {
  return ingredients.find(ingredient => ingredient.id === id)?.name ?? id;
}
