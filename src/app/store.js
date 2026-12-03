
import { configureStore } from '@reduxjs/toolkit';
import recipeReducer from '../features/recipes/recipeSlice';

export const store = configureStore({
    reducer: {
        recipes: recipeReducer
    }
});

// Save recipes to LocalStorage whenever Redux state changes
store.subscribe(() => {
    const recipes = store.getState().recipes.recipes;

    localStorage.setItem('recipes', JSON.stringify(recipes));
});
