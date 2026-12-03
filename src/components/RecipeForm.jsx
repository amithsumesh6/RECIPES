
import { useState, useEffect } from 'react';
import { useDispatch } from 'react-redux';

import {
    addRecipe,
    updateRecipe
} from '../features/recipes/recipeSlice';

function RecipeForm({ editData, setEditData }) {

    const dispatch = useDispatch();

    const [name, setName] = useState('');
    const [image, setImage] = useState('');
    const [cuisine, setCuisine] = useState('');

    // Load existing recipe details when editing
    useEffect(() => {
        if (editData) {
            setName(editData.name);
            setImage(editData.image);
            setCuisine(editData.cuisine);
        } else {
            setName('');
            setImage('');
            setCuisine('');
        }
    }, [editData]);

    // Handle form submission
    const handleSubmit = (e) => {
        e.preventDefault();

        const recipe = {
            id: editData ? editData.id : Date.now(),
            name,
            image,
            cuisine
        };

        if (editData) {
            dispatch(updateRecipe(recipe));
            setEditData(null);
        } else {
            dispatch(addRecipe(recipe));
        }

        setName('');
        setImage('');
        setCuisine('');
    };

    return (
        <form onSubmit={handleSubmit}>

            <h2>
                {editData ? 'Edit Recipe' : 'Add Recipe'}
            </h2>

            <input
                type="text"
                placeholder="Recipe Name"
                value={name}
                onChange={(e) => setName(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Image URL"
                value={image}
                onChange={(e) => setImage(e.target.value)}
                required
            />

            <input
                type="text"
                placeholder="Cuisine"
                value={cuisine}
                onChange={(e) => setCuisine(e.target.value)}
                required
            />

            <button type="submit">
                {editData ? 'Update Recipe' : 'Add Recipe'}
            </button>

            {editData && (
                <button
                    type="button"
                    onClick={() => setEditData(null)}
                >
                    Cancel
                </button>
            )}

        </form>
    );
}

export default RecipeForm;
