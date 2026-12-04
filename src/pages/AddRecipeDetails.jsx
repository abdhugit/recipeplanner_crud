import React, { useEffect, useState } from "react";
import { Link } from "react-router-dom";
import axios from "axios";

function RecipeDetails({ recipe }) {
  const [singleData, setSingleData] = useState(recipe);
  const [open, setOpen] = useState(false);

  useEffect(() => {
    setSingleData(recipe);
  }, [recipe]);

  const handleOpen = () => {
    setOpen(true);
  };

  const handleClose = () => {
    setOpen(false);
  };

  const editRecipe = async () => {
    try {
      let apiResponse = await axios.put(
         `https://recipeplanner-be.onrender.com/recipes/${singleData.id}`,
        singleData,
      );

      if (apiResponse.status == 200) {
        alert("Successfully updated");
        setSingleData(apiResponse.data);
        setOpen(false);
      } else {
        alert("Failed to update");
      }
    } catch (error) {
      console.log(error);
    }
  };

  const showForm = () => {
    if (open) {
      return (
        <div className="mt-5 border p-5 rounded-lg">
          <h2 className="text-xl font-bold mb-4">Edit Recipe</h2>

          <label>Recipe Name</label>
          <input
            className="border w-full p-2 mb-3"
            value={singleData.name}
            onChange={(e) =>
              setSingleData({ ...singleData, name: e.target.value })
            }
          />

          <label>Image URL</label>
          <input
            className="border w-full p-2 mb-3"
            value={singleData.image}
            onChange={(e) =>
              setSingleData({ ...singleData, image: e.target.value })
            }
          />

          <label>Category</label>
          <select
            className="border w-full p-2 mb-3"
            value={singleData.category}
            onChange={(e) =>
              setSingleData({ ...singleData, category: e.target.value })
            }
          >
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Desserts</option>
            <option>Snacks</option>
          </select>

          <label>Ingredients</label>
          <textarea
            className="border w-full p-2 mb-3"
            value={singleData.ingredients}
            onChange={(e) =>
              setSingleData({ ...singleData, ingredients: e.target.value })
            }
          />

          <label>Preparation Instructions</label>
          <textarea
            className="border w-full p-2 mb-3"
            value={singleData.instructions}
            onChange={(e) =>
              setSingleData({ ...singleData, instructions: e.target.value })
            }
          />

          <button
            onClick={editRecipe}
            className="bg-green-600 text-white px-5 py-2 rounded"
          >
            Update Recipe
          </button>

          <button
            onClick={handleClose}
            className="bg-red-500 text-white px-5 py-2 rounded ml-3"
          >
            Cancel
          </button>
        </div>
      );
    }
  };

  return (
    <div className="bg-gray-50 min-h-screen p-8">
      <div className="bg-white p-6 rounded-xl border border-10-bold shadow max-w-3xl mx-auto">
        <img
          src={singleData.image}
          alt={singleData.name}
          className="w-full h-64 object-cover rounded-lg"
        />

        <h1 className="text-3xl font-bold mt-5">{singleData.name}</h1>

        <p className="text-gray-500 mt-2">Category: {singleData.category}</p>

        <h2 className="text-xl font-bold mt-5">Ingredients</h2>

        <p className="mt-2">{singleData.ingredients}</p>

        <h2 className="text-xl font-bold mt-5">Preparation</h2>

        <p className="mt-2">{singleData.instructions}</p>

        <button
          onClick={handleOpen}
          className="bg-blue-600 text-white px-5 py-2 rounded mt-6"
        >
          Edit
        </button>

        {showForm()}

        <Link to="/" className="block mt-5 text-green-700">
          ← Back to Home
        </Link>
      </div>
    </div>
  );
}

export default RecipeDetails;
