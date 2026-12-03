
import { createSlice, createAsyncThunk } from '@reduxjs/toolkit';
import { getRecipes } from './recipeAPI';

// Load saved recipes from LocalStorage
const loadRecipes = () => {
    try {
        const savedRecipes = localStorage.getItem('recipes');

        return savedRecipes ? JSON.parse(savedRecipes) : [];
    } catch (error) {
        console.error('Error loading recipes:', error);
        return [];
    }
};

// Fetch Recipes
export const fetchRecipes = createAsyncThunk(
    'recipes/fetchRecipes',
    async () => {
        return await getRecipes();
    }
);

const recipeSlice = createSlice({
    name: 'recipes',

    initialState: {
        recipes: loadRecipes(),
        loading: false,
        error: null
    },

    reducers: {

        // Add Recipe
        addRecipe: (state, action) => {
            state.recipes.unshift(action.payload);
        },

        // Delete Recipe
        deleteRecipe: (state, action) => {
            state.recipes = state.recipes.filter(
                (recipe) => recipe.id !== action.payload
            );
        },

        // Update Recipe
        updateRecipe: (state, action) => {
            const index = state.recipes.findIndex(
                (recipe) => recipe.id === action.payload.id
            );

            if (index !== -1) {
                state.recipes[index] = action.payload;
            }
        }
    },

    extraReducers: (builder) => {
        builder
            .addCase(fetchRecipes.pending, (state) => {
                state.loading = true;
                state.error = null;
            })

            .addCase(fetchRecipes.fulfilled, (state, action) => {
                state.loading = false;

                const recipesMap = new Map();

                action.payload.forEach((recipe) => {
                    recipesMap.set(recipe.id, recipe);
                });

                // Preserve locally saved recipes and edits
                state.recipes.forEach((recipe) => {
                    recipesMap.set(recipe.id, recipe);
                });

                state.recipes = Array.from(recipesMap.values());
            })

            .addCase(fetchRecipes.rejected, (state, action) => {
                state.loading = false;
                state.error = action.error.message;
            });
    }
});

export const {
    addRecipe,
    deleteRecipe,
    updateRecipe
} = recipeSlice.actions;

export default recipeSlice.reducer;
