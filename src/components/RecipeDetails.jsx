
function RecipeDetails({ recipe, onClose }) {

    if (!recipe) {
        return null;
    }

    return (
        <div className="recipe-details">

            <button onClick={onClose}>
                ← Back to Recipes
            </button>

            <div className="details-header">

                <img
                    src={recipe.image}
                    alt={recipe.name}
                    className="details-image"
                />

                <div className="details-info">
                    <h2>{recipe.name}</h2>
                    <p>Cuisine: {recipe.cuisine}</p>
                    <p>Preparation Time: {recipe.prepTime || 'Not available'}</p>
                    <p>Servings: {recipe.servings || 'Not available'}</p>
                </div>

            </div>

            <h3>Ingredients</h3>

            {recipe.ingredients?.length > 0 ? (
                <ul>
                    {recipe.ingredients.map((item, index) => (
                        <li key={index}>{item}</li>
                    ))}
                </ul>
            ) : (
                <p>No ingredients added yet.</p>
            )}

            <h3>Cooking Instructions</h3>

            {recipe.instructions ? (
                <p>{recipe.instructions}</p>
            ) : (
                <p>No cooking instructions added yet.</p>
            )}

        </div>
    );
}

export default RecipeDetails;
