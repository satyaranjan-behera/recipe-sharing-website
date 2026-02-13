import React from "react";
import { X, Clock, Users } from "lucide-react";

export default function ViewRecipeModal({ isOpen, onClose, recipe }) {
    if (!isOpen || !recipe) return null;

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 backdrop-blur-sm">

            
            <div className="bg-white w-full max-w-xl max-h-[90vh] overflow-y-auto rounded-2xl shadow-xl relative p-6">

                
                <button
                    onClick={onClose}
                    className="absolute top-4 right-4 p-2 rounded-lg hover:bg-gray-100 transition"
                >
                    <X size={20} />
                </button>

                
                <h2 className="text-3xl font-bold text-gray-900 mb-6">
                    {recipe.name}
                </h2>

                
                {recipe.photo && (
                    <img
                        src={recipe.photo}
                        alt={recipe.name}
                        className="w-full h-64 object-cover rounded-xl mb-6"
                    />
                )}

                
                <div className="flex items-center gap-6 text-gray-600 mb-6">
                    <div className="flex items-center gap-2">
                        <Clock size={18} />
                        <span>{recipe.prepTime || "N/A"}</span>
                    </div>

                    <div className="flex items-center gap-2">
                        <Users size={18} />
                        <span>{recipe.servings || "N/A"} servings</span>
                    </div>
                </div>

                
                <h3 className="text-xl font-semibold mb-2">Description</h3>
                <p className="text-gray-700 mb-6 leading-relaxed">
                    {recipe.description}
                </p>

                
                {recipe.ingredients && (
                    <>
                        <h3 className="text-xl font-semibold mb-2">Ingredients</h3>
                        <p className="text-gray-700 whitespace-pre-line">
                            {recipe.ingredients}
                        </p>
                    </>
                )}

                
                {recipe.instructions && (
                    <>
                        <h3 className="text-xl font-semibold mb-2">Instructions</h3>
                        <p className="text-gray-700 whitespace-pre-line">
                            {recipe.instructions}
                        </p>
                    </>
                )}
            </div>
        </div>
    );
}
