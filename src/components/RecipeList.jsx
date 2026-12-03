
import { useDispatch } from 'react-redux';
import { deleteRecipe } from '../features/recipes/recipeSlice';

function RecipeList({ recipes, setEditData, onSelectRecipe }) {

    const dispatch = useDispatch();

    return (
        <div className="recipe-container">

            {recipes.map((recipe) => (

                <div className="recipe-card" key={recipe.id}>

                    <img
                        src={recipe.image}
                        alt={recipe.name}
                        onClick={() => onSelectRecipe(recipe)}
                    />

                    <div className="recipe-info">

                        <h3>{recipe.name}</h3>

                        <span className="cuisine-badge">
                            {recipe.cuisine}
                        </span>

                        <div className="recipe-actions">

                            <button
                                className="edit-btn"
                                onClick={() => setEditData(recipe)}
                            >
                                Edit
                            </button>

                            <button
                                className="delete-btn"
                                onClick={() => dispatch(deleteRecipe(recipe.id))}
                            >
                                Delete
                            </button>

                        </div>

                        <button
                            className="details-btn"
                            onClick={() => onSelectRecipe(recipe)}
                        >
                            View Details →
                        </button>

                    </div>

                </div>

            ))}

        </div>
    );
}

export default RecipeList;
