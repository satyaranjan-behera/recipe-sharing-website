import React, { useEffect, useState } from "react";
import { getRecipes, deleteRecipe } from "../services/recipeService";
import ViewRecipeModal from "./ViewRecipesModal";
import { Trash2 } from "lucide-react";
import { toast } from "react-toastify";


export default function Recipes() {
    const [recipes, setRecipes] = useState([]);
    const [selectedRecipe, setSelectedRecipe] = useState(null);
    const [isModalOpen, setIsModalOpen] = useState(false);
    
    // Load recipes on mount
    useEffect(() => {
        const storedRecipes = getRecipes();
        setRecipes(storedRecipes);
    }, []);

    //  Delete Handler
    const handleDelete = (e, id) => {
        e.stopPropagation(); // Prevent card click

        const confirmDelete = window.confirm(
            "⚠️ Are you sure you want to delete this recipe?"
        );

        if (confirmDelete) {
            const updatedRecipes = deleteRecipe(id);
            setRecipes(updatedRecipes);
            toast.success("Recipe deleted successfully ✅");
        }
    };

    return (
        <>
            <div className="min-h-screen bg-gray-50 py-16 px-6">
               
                <div className="text-center mb-12">
                    <h2 className="text-4xl font-bold text-gray-900">
                        Featured Recipes
                    </h2>
                    <p className="text-gray-600 mt-3 text-lg">
                        Explore our collection of delicious recipes shared by our community
                    </p>
                </div>

               
                <div className="max-w-7xl mx-auto grid gap-8 sm:grid-cols-2 lg:grid-cols-3">
                    {recipes.length === 0 ? (
                        <p className="text-center col-span-full text-gray-500">
                            No recipes found. Add a recipe to see it here.
                        </p>
                    ) : (
                        recipes.map((recipe) => (
                            <div
                                key={recipe.id}
                                onClick={() => {
                                    setSelectedRecipe(recipe);
                                    setIsModalOpen(true);
                                }}
                                className="group relative cursor-pointer bg-white rounded-2xl shadow-sm overflow-hidden hover:shadow-lg transition duration-300"
                            >
                                {/* Delete Button */}
                                <button
                                    onClick={(e) => handleDelete(e, recipe.id)}
                                    className="absolute top-3 right-3 z-10 bg-red-500 text-white p-2 rounded-full opacity-0 group-hover:opacity-100 transition duration-300 hover:bg-red-600"
                                >
                                    <Trash2 size={16} />
                                </button> 

                                {/* Image Section */}
                                <div className="relative overflow-hidden">
                                    {recipe.photo && (
                                        <img
                                            src={recipe.photo}
                                            alt={recipe.name}
                                            className="w-full h-56 object-cover transition duration-500 group-hover:scale-110"
                                        />
                                    )}

                                    {/* Overlay */}
                                    <div className="absolute inset-0 bg-black/40 opacity-0 group-hover:opacity-100 transition duration-300 flex items-center justify-center">
                                        <span className="text-white font-semibold text-lg">
                                            View Recipe
                                        </span>
                                    </div>
                                </div>

                                
                                <div className="p-6">
                                    <h3 className="text-xl font-semibold text-gray-900 mb-2">
                                        {recipe.name}
                                    </h3>

                                    <p className="text-gray-600 text-sm line-clamp-3">
                                        {recipe.description}
                                    </p>

                                    <div className="mt-4 flex justify-between text-sm text-gray-500">
                                        <span>⏱ {recipe.prepTime || "N/A"}</span>
                                        <span>🍽 {recipe.servings || "N/A"} servings</span>
                                    </div>
                                </div>
                            </div>
                        ))
                    )}
                </div>

                {/* View Modal */}
                <ViewRecipeModal
                    isOpen={isModalOpen}
                    onClose={() => setIsModalOpen(false)}
                    recipe={selectedRecipe}
                />
            </div>
        </>
    );
}
