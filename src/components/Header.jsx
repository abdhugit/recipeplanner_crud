
import React from 'react'
import { Link } from 'react-router-dom'
import { FaHeart, FaUtensils } from 'react-icons/fa'

function Header() {
  return (
    <div className="flex justify-between items-center px-8 py-5 bg-gray-900 shadow-md">

      <Link to="/" className="flex items-center gap-3 text-green-400">
        <div className="bg-gray-800 p-3 rounded-full">
          <FaUtensils className="text-2xl" />
        </div>

        <h1 className="text-3xl font-bold">
          Recipe Planner
        </h1>
      </Link>

      <div className="flex gap-8 items-center">

        <Link to="/" className="font-semibold text-white hover:text-green-400">
          Home
        </Link>

        <Link to="/favorites" className="flex gap-2 items-center font-semibold text-white hover:text-red-400">
          <FaHeart className="text-red-400" />
          Favorites
        </Link>

        <Link to="/add" className="bg-green-600 text-white px-5 py-3 rounded-lg hover:bg-green-700">
          + Add Recipe
        </Link>

      </div>

    </div>
  )
}

export default Header



