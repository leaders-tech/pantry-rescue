export const ingredients = [
  ['eggs', 'Eggs', '🥚'], ['rice', 'Rice', '🍚'], ['tomatoes', 'Tomatoes', '🍅'],
  ['pasta', 'Pasta', '🍝'], ['cheese', 'Cheese', '🧀'], ['garlic', 'Garlic', '🧄'],
  ['nori', 'Nori', '🍙'], ['cucumber', 'Cucumber', '🥒'], ['avocado', 'Avocado', '🥑'],
  ['crab', 'Crab sticks', '🦀'], ['dough', 'Pizza dough', '🍕'],
  ['apple', 'Apples', '🍎'], ['pastry', 'Puff pastry', '🥐'],
].map(([id, name, icon]) => ({ id, name, icon }));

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
