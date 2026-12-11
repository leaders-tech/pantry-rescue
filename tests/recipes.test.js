import test from 'node:test';
import assert from 'node:assert/strict';
import { ingredients, recipes, matchRecipes } from '../recipes.js';

test('school brief: eggs and rice are ready; unticking rice lists only rice', () => {
  const ready = matchRecipes(['eggs', 'rice']).find(r => r.id === 'egg-fried-rice');
  assert.equal(ready.ready, true);
  assert.deepEqual(ready.missing, []);
  const missing = matchRecipes(['eggs']).find(r => r.id === 'egg-fried-rice');
  assert.equal(missing.ready, false);
  assert.deepEqual(missing.missing, ['rice']);
});

test('the six school meals and the bonus sushi recipe each require two distinct, selectable ingredients', () => {
  assert.equal(recipes.length, 7);
  assert.equal(new Set(recipes.map(r => r.id)).size, 7);
  for (const recipe of recipes) {
    assert.equal(new Set(recipe.ingredients).size, 2);
    assert.equal(recipe.amounts.length, 2);
    assert.ok(recipe.ingredients.every(id => ingredients.some(item => item.id === id)));
    assert.ok(recipe.steps.length > 0);
  }
});

test('empty pantry shows everything missing and a full pantry makes all recipes ready', () => {
  assert.ok(matchRecipes([]).every(r => !r.ready && r.missing.length === 2));
  assert.equal(matchRecipes(ingredients.map(i => i.id)).filter(r => r.ready).length, 7);
});

test('all 128 pantry combinations match exactly and sort by missing count with stable ties', () => {
  for (let mask = 0; mask < 128; mask++) {
    const selected = ingredients.filter(item => item.category === 'Recipe essentials').filter((_, i) => mask & (1 << i)).map(item => item.id);
    const matches = matchRecipes(selected);
    assert.equal(matches.length, 7);
    for (let i = 0; i < matches.length; i++) {
      const recipe = matches[i];
      assert.deepEqual(recipe.missing, recipe.ingredients.filter(id => !selected.includes(id)));
      assert.equal(recipe.ready, recipe.missing.length === 0);
      if (i > 0) {
        const previous = matches[i - 1];
        assert.ok(previous.missing.length <= recipe.missing.length);
        if (previous.missing.length === recipe.missing.length) assert.ok(previous.index < recipe.index);
      }
    }
  }
});

test('matching does not mutate recipes and ignores unknown or repeated ingredients', () => {
  const before = JSON.stringify(recipes);
  const selected = ['rice', 'eggs', 'eggs', 'unknown'];
  assert.deepEqual(matchRecipes(selected), matchRecipes(['rice', 'eggs']));
  assert.deepEqual(selected, ['rice', 'eggs', 'eggs', 'unknown']);
  assert.equal(JSON.stringify(recipes), before);
});

test('every extra belongs to a cooking step and never replaces an essential', async () => {
  const { cookingSteps } = await import('../assets/kitchen/guides.js');
  const { unlockSuggestion } = await import('../assets/kitchen/pantry.js');
  const allExtras = ingredients.filter(i => i.dishes);
  assert.ok(ingredients.length >= 60);
  assert.equal(new Set(ingredients.map(i => i.id)).size, ingredients.length);
  for (const extra of allExtras) {
    const chosen = new Set([extra.id]);
    assert.ok(matchRecipes(chosen).every(r => r.missing.length === 2));
    for (const id of extra.dishes) {
      const steps = cookingSteps(recipes.find(r => r.id === id), chosen);
      assert.ok(steps.some(s => s.extras.some(e => e.names.includes(extra.name))));
    }
  }
  const [id, meals] = unlockSuggestion(matchRecipes(['eggs','tomatoes']));
  assert.equal(id, 'rice');
  assert.equal(meals.length, 2);
});
