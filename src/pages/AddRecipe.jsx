import React, { useState } from "react";
import axios from "axios";
import { toast } from "react-toastify";


function AddRecipe() {
  const [recipe, setRecipe] = useState({
    name: "",
    image: "",
    category: "",
    ingredients: "",
    instructions: "",
  });

  const addRecipe = async () => {
    try {
      let apiResponse = await axios.post(
        "https://recipeplanner-be.onrender.com/recipes",
        recipe,
      );

      if (apiResponse.status == 201) {
        toast.success("Recipe added successfully");

        setRecipe({
          name: "",
          image: "",
          category: "",
          ingredients: "",
          instructions: "",
        });
      } else {
        alert("Failed to add recipe");
      }
    } catch (error) {
      console.log(error);
      toast.error("API call failed");
    }
  };

  return (
    <div
      className="mt-5 min-h-screen bg-cover bg-center p-8"
      style={{
        backgroundImage:
          "url('https://img.freepik.com/premium-photo/table-with-many-different-foods-including-variety-food_1316278-8835.jpg?w=1380')",
      }}
    >
      <div className="bg-white max-w-xl mx-auto p-6 rounded-xl shadow">
        <h1 className="text-2xl font-bold text-center">Add New Recipe</h1>

        <form className="mt-6">
          <label>Recipe Name</label>
          <input
            type="text"
            placeholder="Enter recipe name"
            className="border w-full p-2 rounded mt-2 mb-4"
            value={recipe.name}
            onChange={(e) => setRecipe({ ...recipe, name: e.target.value })}
          />

          <label>Image URL</label>
          <input
            type="text"
            placeholder="Enter image URL"
            className="border w-full p-2 rounded mt-2 mb-4"
            value={recipe.image}
            onChange={(e) => setRecipe({ ...recipe, image: e.target.value })}
          />

          <label>Category</label>
          <select
            className="border w-full p-2 rounded mt-2 mb-4"
            value={recipe.category}
            onChange={(e) => setRecipe({ ...recipe, category: e.target.value })}
          >
            <option value="">Choose Category</option>
            <option>Breakfast</option>
            <option>Lunch</option>
            <option>Dinner</option>
            <option>Desserts</option>
            <option>Snacks</option>
          </select>

          <label>Ingredients</label>
          <textarea
            placeholder="Enter ingredients"
            className="border w-full p-2 rounded mt-2 mb-4"
            value={recipe.ingredients}
            onChange={(e) =>
              setRecipe({ ...recipe, ingredients: e.target.value })
            }
          />

          <label>Preparation Instructions</label>
          <textarea
            placeholder="Enter preparation steps"
            className="border w-full p-2 rounded mt-2 mb-4"
            value={recipe.instructions}
            onChange={(e) =>
              setRecipe({ ...recipe, instructions: e.target.value })
            }
          />

          <button
            type="button"
            onClick={addRecipe}
            className="bg-green-600 text-white w-full py-2 rounded"
          >
            Add Recipe
          </button>
        </form>
      </div>
    </div>
  );
}

export default AddRecipe;
