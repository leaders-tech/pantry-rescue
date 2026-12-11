// The artwork and the instruction advance together. Timers are optional, in seconds.
const guides = {
  'california-rolls': [
    ['Cook the rice', 'lid', 'Rinse and cook short-grain rice according to its packet. Season with rice vinegar if you have it and let it cool until comfortable to touch.'],
    ['Prepare the filling', 'california-fill', 'Cut cucumber, avocado and ready-to-eat crab sticks into long, thin strips. Cover a rolling mat with food wrap.'],
    ['Roll rice-side out', 'california-roll', 'Lay nori on the mat and cover with a thin layer of rice. Flip it rice-side down. Lay the filling across the nori, then lift the mat and roll firmly, keeping the mat and wrap outside. Repeat with any remaining sheets.'],
    ['Slice and serve', 'california-cut', 'Remove the wrap. Wet a sharp knife and slice each roll into even pieces. Serve fresh.'],
  ],
  'cheese-pizza': [
    ['Shape the base', 'pizza-base', 'Heat the oven to 220°C (200°C fan), or follow the dough packet. Divide the dough into one ball per person. Stretch each ball into a thin circle on a lined baking tray.'],
    ['Spread the tomato', 'pizza-sauce', 'Grate and drain the tomato. Spread it thinly over the dough, leaving a small rim.'],
    ['Add the cheese', 'pizza-cheese', 'Tear or grate the melting cheese and scatter it evenly over the tomato.'],
    ['Bake and slice', 'pizza-oven', 'Work in batches if needed. Bake according to the dough packet, usually 12–18 minutes, until the base is cooked through and the crust is golden. Rest briefly before slicing.', 720],
  ],
  'apple-hand-pies': [
    ['Soften the apple', 'apple-pan', 'Heat the oven to 200°C (180°C fan). Dice the apple finely and soften it in a pan with a splash of water for 5 minutes. Let it cool.', 300],
    ['Fill the pastry', 'pie-fill', 'Cut the cold pastry into two equal squares per person. Spoon a little cooled apple onto one half of each square, leaving the edges clear.'],
    ['Fold and crimp', 'pie-crimp', 'Moisten the edges with water. Fold each square into a triangle and press the edges together with a fork. Cut a small steam vent on top.'],
    ['Bake until golden', 'pie-oven', 'Place on a lined baking tray and bake for 18–22 minutes, or as the pastry packet directs, until puffed and golden. Let the filling cool a little before eating.', 1080],
  ],
  'nori-rolls': [
    ['Cook the sushi rice', 'lid', 'Rinse short-grain rice, then cook and rest it according to the packet. Fold in a splash of seasoned rice vinegar if available. Let it cool until comfortable to touch.'],
    ['Spread on nori', 'nori-bed', 'Lay a sheet of nori shiny side down on a clean mat or parchment. With damp fingers, spread a thin layer of rice over it. Leave a narrow strip at the far edge bare.'],
    ['Roll and seal', 'nori-roll', 'Lift the near edge of the mat and roll the nori snugly around the rice. Keep the mat outside the roll. Dab the bare edge with water and press to seal. Repeat with any remaining sheets.'],
    ['Slice into maki', 'nori-cut', 'Set each roll seam-side down. Dip a sharp knife in water, slice into bite-size pieces and serve.'],
  ],
  'egg-fried-rice': [
    ['Steam the rice', 'lid', 'Cook the rice with water as directed on the packet. Drain and fluff. If you have freshly cooked rice, continue to the next step.'],
    ['Whisk the eggs', 'whisk', 'Crack the eggs into a bowl. Beat until the yolks and whites are evenly mixed.'],
    ['Set the curds', 'scramble', 'Heat a non-stick pan over medium heat. Add the eggs and gently draw a spatula across the base until the eggs are set.'],
    ['Toss the rice', 'fried', 'Add the cooked rice. Toss and stir-fry for 2–3 minutes until hot throughout.', 120],
  ],
  'tomato-eggs': [
    ['Chop and beat', 'chop-red', 'Chop the tomatoes into small chunks. Beat the eggs in a separate bowl.'],
    ['Soften the tomatoes', 'red-pan', 'Warm the tomatoes in a pan with a splash of water over medium heat until they begin to release their juices.', 180],
    ['Fold in the eggs', 'fold', 'Pour the eggs into the softened tomatoes. Fold gently from the edge toward the centre until the eggs are set.'],
    ['Slide onto a plate', 'plate-eggs', 'Slide the soft scramble onto a warm plate and spoon the tomato juices over the top.'],
  ],
  'tomato-rice': [
    ['Soften the tomatoes', 'red-pot', 'Chop the tomatoes. Cook in a saucepan with a splash of water until soft, about 3–4 minutes.', 180],
    ['Scatter in the rice', 'scatter', 'Rinse and drain the rice. Stir it into the tomatoes and add water as directed on the rice packet.'],
    ['Cover and simmer', 'red-lid', 'Bring to a simmer, cover and cook for the time on the rice packet, until tender and the liquid is absorbed.'],
    ['Rest and fluff', 'fork', 'Take the pot off the heat. Rest covered for 5 minutes, then separate the grains with a fork.', 300],
  ],
  'cheesy-pasta': [
    ['Boil the macaroni', 'boil-short', 'Cook the pasta in boiling water for the time on the packet.'],
    ['Save the pasta water', 'drain', 'Scoop out a cup of the starchy water before draining the pasta.'],
    ['Grate the cheese', 'grate', 'Finely grate the cheese. Put the drained pasta back into the warm pan, off the heat.'],
    ['Melt and stir', 'melt', 'Add cheese and a splash of reserved water. Stir off the heat, adding water a spoonful at a time until glossy.'],
  ],
  'garlic-pasta': [
    ['Boil the spaghetti', 'boil-long', 'Cook the pasta following the packet instructions. Reserve a cup of pasta water before draining.'],
    ['Slice the garlic', 'slice', 'Peel and thinly slice the garlic while the pasta cooks.'],
    ['Gently warm the garlic', 'gold-pan', 'Soften the garlic over low heat with a splash of water or a little oil. Keep it pale gold.'],
    ['Twirl and coat', 'twirl', 'Use tongs to lift and turn the drained spaghetti in the garlic. Add a splash of pasta water to coat the strands.'],
  ],
  'tomato-pasta': [
    ['Cook the rigatoni', 'boil-tubes', 'Cook the pasta as directed. Reserve a cup of pasta water, then drain.'],
    ['Break down the tomatoes', 'crush', 'Chop the tomatoes. Put them into a pan with a splash of water and press with the back of a spoon.'],
    ['Reduce the sauce', 'reduce', 'Simmer for 8–10 minutes, stirring occasionally until the sauce thickens.', 480],
    ['Fold and serve', 'coat', 'Fold the rigatoni through the sauce. Loosen with reserved water as needed and spoon onto a plate.'],
  ],
};

export function cookingSteps(recipe) {
  return guides[recipe.id].map(([title, scene, text, seconds]) => ({ title, scene, text, seconds }));
}
