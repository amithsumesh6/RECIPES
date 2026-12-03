
import { useEffect, useState } from 'react';
import { useDispatch, useSelector } from 'react-redux';

import { fetchRecipes } from './features/recipes/recipeSlice';

import RecipeForm from './components/RecipeForm';
import RecipeList from './components/RecipeList';
import RecipeDetails from './components/RecipeDetails';

function App() {

    const dispatch = useDispatch();

    const { recipes, loading, error } = useSelector(
        (state) => state.recipes
    );

    const [search, setSearch] = useState('');
    const [editData, setEditData] = useState(null);
    const [selectedRecipe, setSelectedRecipe] = useState(null);

    // Fetch recipes
    useEffect(() => {
        dispatch(fetchRecipes());
    }, [dispatch]);

    // Search by cuisine
    const filteredRecipes = recipes.filter((recipe) =>
        recipe.cuisine?.toLowerCase().includes(search.toLowerCase())
    );

    // Show recipe details
    if (selectedRecipe) {
        return (
            <div className="app">
                <RecipeDetails
                    recipe={selectedRecipe}
                    onClose={() => setSelectedRecipe(null)}
                />
            </div>
        );
    }

    return (
        <div className="app">

            <h1>Recipe Management App</h1>

            <RecipeForm
                editData={editData}
                setEditData={setEditData}
            />

            <h2>All Recipes</h2>

            <input
                type="text"
                placeholder="Search by cuisine..."
                value={search}
                onChange={(e) => setSearch(e.target.value)}
            />

            {loading && <h3>Loading Recipes...</h3>}

            {error && <h3>Error: {error}</h3>}

            {!loading && !error && filteredRecipes.length === 0 && (
                <p>No recipes found</p>
            )}

            {!loading && !error && (
                <RecipeList
                    recipes={filteredRecipes}
                    setEditData={setEditData}
                    onSelectRecipe={setSelectedRecipe}
                />
            )}

        </div>
    );
}

export default App;
