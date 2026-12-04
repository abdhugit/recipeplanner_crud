import React, { useEffect, useState } from "react";
import { FaHeart, FaSearch } from "react-icons/fa";
import { useNavigate } from "react-router-dom";
import axios from "axios";
import { FaRegTrashCan } from "react-icons/fa6";
import { toast } from "react-toastify";

function Home({ setSelectedRecipe }) {
  const [recipes, setRecipes] = useState([]);
  const [searchValue, setSearchValue] = useState("");
  const [category, setCategory] = useState("All");

  const navigate = useNavigate();

  useEffect(() => {
    getRecipes();
  }, []);


  const getRecipes = async () => {
    try {
      let apiResponse = await axios.get(`https://recipeplanner-be.onrender.com/recipes`);

      if (apiResponse.status == 200) {
        setRecipes(apiResponse.data);
      } else {
        alert("API fetching failed");
      }
    } catch (error) {
      console.log(error);
    }
  };


  const deleteRecipe = async (id) => {
    try {
      let apiResponse = await axios.delete(
         `https://recipeplanner-be.onrender.com/recipes/${id}`,
      );

      if (apiResponse.status == 200) {
        toast.success("Successfully deleted");
        getRecipes();
      } else {
        toast.error("Failed to delete");
      }
    } catch (error) {
      console.log(error);
    }
  };


  const categoryData = recipes.filter(
    (each) => category == "All" || each.category == category,
  );

 
  const filterRecipe = categoryData.filter((each) =>
    each.name.includes(searchValue),
  );

 
  const addToFavorites = (recipe) => {
    let favorites = JSON.parse(localStorage.getItem("favorites")) || [];

    let check = favorites.find((each) => each.id == recipe.id);

    if (check) {
      alert("Already added to Favorites");
    } else {
      favorites.push(recipe);
      localStorage.setItem("favorites", JSON.stringify(favorites));
      toast.success("Added to Favorites");
    }
  };

  return (
    <div className="bg-green-50 min-h-screen">
      <div className="text-center py-10 px-4">
        <h1 className="text-5xl font-bold text-gray-800 mt-3">
          Discover Recipes
        </h1>

        <p className="text-gray-500 mt-3">
          Find your favourite meals and plan your day.
        </p>
      </div>

      <div
        className="bg-cover bg-center mx-5 rounded-2xl p-8 shadow-lg"
        style={{
          backgroundImage:
            "url('https://images.unsplash.com/photo-1490645935967-10de6ba17061')",
        }}
      >
        <div className="flex justify-center">
          <div className="flex items-center bg-white p-3 rounded-xl w-full max-w-xl shadow-md">
            <FaSearch className="text-green-600" />

            <input
              type="text"
              placeholder="Search your favourite recipes..."
              value={searchValue}
              onChange={(e) => setSearchValue(e.target.value)}
              className="outline-none ml-3 w-full text-gray-700"
            />
          </div>
        </div>

        <div className="flex justify-center gap-3 mt-5 flex-wrap">
          <button
            onClick={() => setCategory("All")}
            className="bg-white border px-4 py-2 rounded-lg hover:bg-green-500"
          >
            All
          </button>

          <button
            onClick={() => setCategory("Breakfast")}
            className="bg-white border px-4 py-2 rounded-lg hover:bg-green-500"
          >
            Breakfast
          </button>

          <button
            onClick={() => setCategory("Lunch")}
            className="bg-white border px-4 py-2 rounded-lg hover:bg-green-500"
          >
            Lunch
          </button>

          <button
            onClick={() => setCategory("Dinner")}
            className="bg-white border px-4 py-2 rounded-lg hover:bg-green-500"
          >
            Dinner
          </button>

          <button
            onClick={() => setCategory("Desserts")}
            className="bg-white border px-4 py-2 rounded-lg hover:bg-green-500"
          >
            Desserts
          </button>

          <button
            onClick={() => setCategory("Snacks")}
            className="bg-white border px-4 py-2 rounded-lg hover:bg-green-500"
          >
            Snacks
          </button>
        </div>
      </div>

      <div className="mt-10 ml-10">
        <h2 className="text-xl font-bold mb-5">Recipes</h2>

        <div className="flex flex-wrap gap-6">
          {filterRecipe.map((each) => (
            <div
              key={each.id}
              className="bg-white rounded-xl shadow-lg border w-72"
            >
              <img
                src={each.image}
                alt={each.name}
                className="w-full object-cover"
              />

              <div className="p-5">
                <h3 className="text-lg font-bold">{each.name}</h3>

                <p className="text-gray-500 mt-2">{each.category}</p>

                <button
                  onClick={() => addToFavorites(each)}
                  className="flex items-center justify-center gap-2 bg-red-500 text-white w-full mt-4 py-2 rounded-lg hover:bg-pink-600"
                >
                  <FaHeart />
                  Add to Favorites
                </button>

                <button
                  onClick={() => {
                    setSelectedRecipe(each);
                    navigate("/details");
                  }}
                  className="block text-center bg-green-600 text-white w-full mt-3 py-2 rounded-lg hover:bg-green-700"
                >
                  View Recipe
                </button>

                <button
                  onClick={() => deleteRecipe(each.id)}
                  className=" flex items-center justify-center bg-white-500 text-gray-600 w-full mt-3 py-2 rounded-lg hover:bg-gray-400"
                >
                  <FaRegTrashCan />
                  Delete Recipe
                </button>
              </div>
            </div>
          ))}
        </div>
      </div>
    </div>
  );
}

export default Home;
