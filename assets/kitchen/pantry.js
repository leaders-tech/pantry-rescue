const staples = ['Eggs', 'Rice', 'Tomatoes', 'Pasta', 'Cheese', 'Garlic', 'Nori'];
export const ingredients = staples.map(name => ({
  id: name.toLowerCase(), name, category: 'Recipe essentials',
}));

const rice = ['egg-fried-rice', 'tomato-rice'];
const egg = ['egg-fried-rice', 'tomato-eggs'];
const pasta = ['cheesy-pasta', 'garlic-pasta', 'tomato-pasta'];
const tomato = ['tomato-eggs', 'tomato-rice', 'tomato-pasta'];
const all = [...new Set([...rice, ...egg, ...pasta])];

// Each group shares a preparation method and a place in compatible recipes.
function group(category, names, dishes, phase, instruction) {
  for (const name of names.split('|')) {
    ingredients.push({ id: name.toLowerCase().replaceAll(' ', '-'), name,
      category, dishes, phase, instruction });
  }
}
group('Vegetables', 'Spinach|Baby kale|Arugula|Swiss chard', all, 'finish', 'Chop and fold in until wilted. Remove tough stems first.');
group('Vegetables', 'Carrots|Bell peppers|Zucchini|Broccoli|Cauliflower|Green beans|Asparagus', all, 'prep', 'Dice small, sauté with a splash of water until tender, and reserve to fold into the finished dish.');
group('Vegetables', 'Mushrooms|Leeks|Onion|Shallots|Celery|Fennel', all, 'prep', 'Slice thinly, soften in the pan, then set aside and return to the dish before serving.');
group('Vegetables', 'Sweetcorn|Peas|Shelled edamame', rice.concat(egg), 'finish', 'Cook according to the packet, drain, then stir in and heat through.');
group('Beans & proteins', 'Cooked chickpeas|Cooked lentils|Cooked white beans|Cooked black beans|Cooked kidney beans', tomato, 'finish', 'Drain, rinse and stir into the tomato mixture. Heat through before serving.');
group('Beans & proteins', 'Firm tofu|Smoked tofu', rice, 'prep', 'Pat dry, cube and brown in a pan. Fold the cubes into the hot rice.');
group('Beans & proteins', 'Cooked chicken|Cooked turkey|Cooked prawns', rice, 'finish', 'Chop into bite-size pieces and heat through thoroughly with the rice.');
group('Beans & proteins', 'Canned tuna|Canned salmon', pasta, 'finish', 'Drain, flake and gently fold into the hot pasta.');
group('Herbs & spices', 'Basil|Parsley|Chives|Dill|Cilantro|Mint', all, 'garnish', 'Rinse, chop and scatter a small handful over the finished dish.');
group('Herbs & spices', 'Smoked paprika|Ground cumin|Coriander powder|Chilli flakes|Black pepper|Turmeric', rice.concat(tomato), 'finish', 'Stir in a pinch, warm briefly and taste before adding more.');
group('Herbs & spices', 'Dried oregano|Dried thyme|Dried rosemary', tomato, 'finish', 'Crush a pinch between your fingers and stir into the simmering tomatoes.');
group('Sauces & seasonings', 'Soy sauce|Tamari|Sesame oil|Chilli oil|Rice vinegar', ['egg-fried-rice'], 'garnish', 'Toss through a few drops just before serving and taste.');
group('Sauces & seasonings', 'Pesto|Harissa|Olive tapenade', pasta, 'finish', 'Loosen a teaspoon with pasta water and toss it through.');
group('Sauces & seasonings', 'Lemon|Lime', all, 'garnish', 'Cut a wedge and squeeze a little juice over the plate.');
group('Cheese & toppings', 'Parmesan|Pecorino|Cheddar', pasta, 'garnish', 'Finely grate a little over the hot pasta.');
group('Cheese & toppings', 'Feta|Ricotta', tomato, 'garnish', 'Crumble or spoon a little over the tomatoes before serving.');
group('Cheese & toppings', 'Pumpkin seeds|Sunflower seeds|Sesame seeds|Pine nuts|Breadcrumbs', all, 'garnish', 'Toast briefly in a dry pan, then sprinkle over the finished plate.');
group('Cheese & toppings', 'Green olives|Black olives|Capers|Sun-dried tomatoes', pasta, 'finish', 'Drain and chop, then toss through the sauce to warm.');

export function extrasFor(recipe, selected) {
  return ingredients.filter(item => selected.has(item.id) && item.dishes?.includes(recipe.id));
}

export function unlockSuggestion(matches) {
  const options = new Map();
  for (const match of matches) {
    if (match.missing.length !== 1) continue;
    const id = match.missing[0];
    if (!options.has(id)) options.set(id, []);
    options.get(id).push(match.shortName);
  }
  return [...options].sort((a, b) => b[1].length - a[1].length)[0];
}
