import test from 'node:test';
import assert from 'node:assert/strict';
import { cookingSteps } from '../assets/kitchen/guides.js';
import { sceneArt } from '../assets/kitchen/scenes.js';
import { unlockSuggestion } from '../assets/kitchen/pantry.js';
import { existsSync } from 'node:fs';
import { ingredients, recipes, matchRecipes, portionAmounts } from '../recipes.js';

test('school brief: eggs and rice are ready; unticking rice lists only rice', () => {
  const ready = matchRecipes(['eggs', 'rice']).find(r => r.id === 'egg-fried-rice');
  assert.equal(ready.ready, true);
  assert.deepEqual(ready.missing, []);
  const missing = matchRecipes(['eggs']).find(r => r.id === 'egg-fried-rice');
  assert.equal(missing.ready, false);
  assert.deepEqual(missing.missing, ['rice']);
});

test('all ten recipes have a photograph, matching ingredients and illustrated cooking steps', () => {
  assert.equal(recipes.length, 10);
  assert.equal(new Set(recipes.map(r => r.id)).size, recipes.length);
  assert.equal(ingredients.length, 13);
  assert.ok(ingredients.every(item => item.icon && item.name));
  assert.deepEqual(new Set(ingredients.map(i => i.id)), new Set(recipes.flatMap(r => r.ingredients)));
  for (const recipe of recipes) {
    const single = portionAmounts(recipe, 1);
    const group = portionAmounts(recipe, 3);
    assert.deepEqual(single.map(a => a.id), recipe.ingredients);
    assert.ok(single.every((a, i) => a.label && a.grams > 0 && group[i].grams === 3*a.grams));
    assert.ok(existsSync(new URL('../assets/photos/previews/' + recipe.id + '.webp', import.meta.url)));
    assert.ok(existsSync(new URL('../assets/photos/' + recipe.id + '.jpg', import.meta.url)));
    const steps = cookingSteps(recipe);
    assert.equal(steps.length, 4);
    for (const step of steps) {
      assert.ok(step.title && step.text);
      const artwork = sceneArt(step.scene);
      assert.match(artwork, /<svg/);
      assert.doesNotMatch(artwork, /undefined/);
    }
  }
});

test('each selection gives the exact missing ingredients and stable recipe order', () => {
  for (let mask = 0; mask < 2 ** ingredients.length; mask++) {
    const selected = ingredients.filter((_, i) => mask & (1 << i)).map(item => item.id);
    const matches = matchRecipes(selected);
    assert.equal(matches.length, recipes.length);
    for (const [i, recipe] of matches.entries()) {
      assert.deepEqual(recipe.missing, recipe.ingredients.filter(id => !selected.includes(id)));
      assert.equal(recipe.ready, recipe.missing.length === 0);
      assert.equal(recipe.matchedCount, recipe.ingredients.filter(id => selected.includes(id)).length);
      if (i > 0) {
        const previous = matches[i - 1];
        assert.ok(previous.ready || !recipe.ready);
        if (previous.ready !== recipe.ready) continue;
        assert.ok(previous.matchedCount >= recipe.matchedCount);
        if (previous.matchedCount !== recipe.matchedCount) continue;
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

test('the unlock hint suggests the ingredient that completes the most meals', () => {
  const [id, meals] = unlockSuggestion(matchRecipes(['eggs','tomatoes']));
  assert.equal(id, 'rice');
  assert.equal(meals.length, 2);
});

test('use first promotes only ready recipes using the starred pantry ingredient', () => {
  const pantry = ['rice', 'eggs', 'tomatoes'];
  const original = matchRecipes(pantry);
  const starred = matchRecipes(pantry, 'tomatoes');
  assert.deepEqual(starred.filter(r => r.ready).map(r => r.id), ['tomato-eggs', 'tomato-rice', 'egg-fried-rice']);
  assert.deepEqual(starred.filter(r => r.useFirst).map(r => r.id), ['tomato-eggs', 'tomato-rice']);
  assert.deepEqual(starred.filter(r => !r.ready), original.filter(r => !r.ready));
  assert.deepEqual(matchRecipes(pantry, 'garlic'), original);
  assert.deepEqual(matchRecipes(pantry, null), original);
});

test('a dish with more checked ingredients moves above other ready dishes when its final ingredient is ticked', () => {
  const pantry = ['rice', 'nori', 'avocado', 'crab'];
  assert.deepEqual(matchRecipes(pantry).slice(0, 2).map(r => r.id), ['nori-rolls', 'california-rolls']);
  assert.deepEqual(matchRecipes([...pantry, 'cucumber']).slice(0, 2).map(r => r.id), ['california-rolls', 'nori-rolls']);
});
