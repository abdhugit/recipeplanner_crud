import React, { useState, useEffect } from "react";
import { FaHeart } from "react-icons/fa";
import { useNavigate } from "react-router-dom";

function Favorites({ setSelectedRecipe }) {
  const [favorites, setFavorites] = useState([]);

  const navigate = useNavigate();

  useEffect(() => {
    getFavorites();
  }, []);

  const getFavorites = () => {
    let apiResponse = JSON.parse(localStorage.getItem("favorites")) || [];

    setFavorites(apiResponse);
  };

  const removeFavorite = (id) => {
    let favoriteData = JSON.parse(localStorage.getItem("favorites")) || [];

    let updatedData = favoriteData.filter((each) => each.id != id);

    localStorage.setItem("favorites", JSON.stringify(updatedData));

    setFavorites(updatedData);

    alert("Removed from Favorites");
  };

  return (
    <div
      className="mt-5 min-h-screen bg-cover bg-center p-8"
      style={{
        backgroundImage:
          "url('https://static.vecteezy.com/system/resources/thumbnails/022/148/349/small_2x/banner-with-fast-food-copy-space-background-generative-ai-free-photo.jpeg')",
      }}
    >
      <h1 className="text-3xl font-bold">My Favorites</h1>

      <p className="text-gray-500 mt-2">Your favourite recipes.</p>

      <div className="flex flex-wrap gap-6 mt-8">
        {favorites.map((each) => (
          <div
            key={each.id}
            className="bg-white w-72 rounded-2xl shadow border"
          >
            <img
              src={each.image}
              alt={each.name}
              className="w-full h-48 object-cover rounded-2xl"
            />

            <div className="p-4">
              <h2 className="text-lg font-bold">{each.name}</h2>

              <p className="text-gray-500 mt-1">{each.category}</p>

              <button
                onClick={() => removeFavorite(each.id)}
                className="bg-red-500 text-white w-full py-2 rounded mt-4 flex justify-center gap-2 items-center"
              >
                <FaHeart />
                Remove from Favorites
              </button>

              <button
                onClick={() => {
                  setSelectedRecipe(each);
                  navigate("/details");
                }}
                className="block text-center bg-green-600 text-white w-full py-2 rounded mt-3"
              >
                View Recipe
              </button>
            </div>
          </div>
        ))}
      </div>
    </div>
  );
}

export default Favorites;
