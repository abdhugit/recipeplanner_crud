
import React, { useState } from 'react'
import { Routes, Route } from 'react-router-dom'
import Header from './components/Header'
import Footer from './components/Footer'
import Home from './pages/Home'
import Favorites from './pages/Favorites'
import AddRecipe from './pages/AddRecipe'
import RecipeDetails from './pages/AddRecipeDetails'
import { ToastContainer, Bounce } from 'react-toastify'
import 'react-toastify/dist/ReactToastify.css'


function App() {

  const [selectedRecipe, setSelectedRecipe] = useState({})

  return (
    <>
      <Header />

      <Routes>

        <Route
          path="/"
          element={<Home setSelectedRecipe={setSelectedRecipe} />}
        />

        <Route
          path="/favorites"
          element={<Favorites setSelectedRecipe={setSelectedRecipe} />}
        />

        <Route path="/add" element={<AddRecipe />} />

        <Route
          path="/details"
          element={<RecipeDetails recipe={selectedRecipe} />}
        />

      </Routes>

      <Footer />
      <ToastContainer
position="top-right"
autoClose={5000}
hideProgressBar={false}
newestOnTop={false}
closeOnClick={false}
rtl={false}
pauseOnFocusLoss
draggable
pauseOnHover
theme="light"
transition={Bounce}
/>
    </>
  )
}

export default App






