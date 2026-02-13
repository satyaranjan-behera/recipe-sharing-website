import React, { useState } from "react";
import { X, Upload } from "lucide-react";
import { saveRecipe } from "../services/recipeService";
import { toast } from "react-toastify";

export default function AddRecipeModal({ isOpen, onClose }) {

  const [formData, setFormData] = useState({
    name: "",
    description: "",
    photo: null,
    prepTime: "",
    servings: "",
    ingredients: "",
    instructions: "",
  });

  const [preview, setPreview] = useState(null);
  const [fileName, setFileName] = useState("");

  if (!isOpen) return null;

  const handleChange = (e) => {
    const { name, value, files } = e.target;

    if (files && files[0]) {
      const file = files[0];

      setFormData({ ...formData, [name]: file });

      // Set file name
      setFileName(file.name);

      // Create preview URL
      const previewUrl = URL.createObjectURL(file);
      setPreview(previewUrl);

    } else {
      setFormData({ ...formData, [name]: value });
    }
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    const recipeSaved = await saveRecipe(formData);
    toast.success("Recipe uploaded successfully ✅");
    // console.log("Recipe saved:", recipeSaved);
   
    onClose();
    
  };

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50">

      <div className="bg-white w-full max-w-2xl rounded-xl shadow-lg max-h-[90vh] overflow-y-auto p-6 relative">

        {/* Close Button */}
        <button
          onClick={onClose}
          className="absolute top-4 right-4 text-gray-500 hover:text-black"
        >
          <X size={20} />
        </button>

        <h2 className="text-2xl font-semibold mb-6">
          Upload New Recipe
        </h2>

        <form onSubmit={handleSubmit} className="space-y-5">

          {/* Recipe Name */}
          <div>
            <label className="block font-medium mb-1">
              Recipe Name <span className="text-red-500">*</span>
            </label>
            <input
              type="text"
              name="name"
              required
              placeholder="Enter recipe name"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
              onChange={handleChange}
            />
          </div>

          {/* Description */}
          <div>
            <label className="block font-medium mb-1">
              Description <span className="text-red-500">*</span>
            </label>
            <textarea
              name="description"
              required
              rows="3"
              placeholder="Brief description of your recipe"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
              onChange={handleChange}
            />
          </div>

          {/* Photo Upload */}
          <div>
            <label className="block font-medium mb-2">
              Recipe Photo <span className="text-red-500">*</span>
            </label>

            <label className="flex flex-col items-center justify-center border-2 border-dashed rounded-lg py-6 cursor-pointer hover:border-orange-500 transition">

              {fileName ? (
                <div className="flex items-center gap-2 text-gray-700">
                  <Upload size={18} />
                  <span>{fileName}</span>
                </div>
              ) : (
                <>
                  <Upload className="text-gray-500 mb-2" />
                  <span className="text-gray-600">Choose a photo</span>
                </>
              )}

              <input
                type="file"
                name="photo"
                required
                className="hidden"
                accept="image/*"
                onChange={handleChange}
              />
            </label>

            {/* Image Preview */}
            {preview && (
              <img
                src={preview}
                alt="Preview"
                className="mt-4 w-full h-64 object-cover rounded-lg shadow"
              />
            )}
          </div>

          {/* Prep Time & Servings */}
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <div>
              <label className="block font-medium mb-1">Prep Time</label>
              <input
                type="text"
                name="prepTime"
                placeholder="e.g., 30 minutes"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                onChange={handleChange}
              />
            </div>

            <div>
              <label className="block font-medium mb-1">Servings</label>
              <input
                type="number"
                name="servings"
                placeholder="e.g., 4"
                className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
                onChange={handleChange}
              />
            </div>
          </div>

          {/* Ingredients */}
          <div>
            <label className="block font-medium mb-1">Ingredients</label>
            <textarea
              name="ingredients"
              rows="3"
              placeholder="Step-by-step instructions"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
              onChange={handleChange}
            />
          </div>

          {/* Instructions */}
          <div>
            <label className="block font-medium mb-1">Instructions</label>
            <textarea
              name="instructions"
              rows="4"
              placeholder="Step-by-step instructions"
              className="w-full border rounded-lg px-4 py-2 focus:ring-2 focus:ring-orange-500 outline-none"
              onChange={handleChange}
            />
          </div>

          {/* Buttons */}
          <div className="flex justify-end gap-4 pt-4">
            <button
              type="button"
              onClick={onClose}
              className="px-5 py-2 rounded-lg border text-gray-700 hover:bg-gray-100 transition"
            >
              Cancel
            </button>

            <button
              type="submit"
              className="px-6 py-2 rounded-lg bg-black text-white hover:bg-gray-900 transition"
            >
              Upload Recipe
            </button>
          </div>

        </form>
      </div>
    </div>
  );
}
