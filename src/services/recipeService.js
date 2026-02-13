const STORAGE_KEY = "recipes";

// Save Recipe to Local Storage
export const saveRecipe = async (formData) => {
  try {
    const recipes = getRecipes();

    // Compress image before saving
    let imageData = null;
    if (formData.photo) {
      imageData = await compressImage(formData.photo);
    }

    const newRecipe = {
      id: Date.now(),
      ...formData,
      photo: imageData,
    };

    recipes.push(newRecipe);

    localStorage.setItem(STORAGE_KEY, JSON.stringify(recipes));

    return newRecipe;
  } catch (error) {
    console.error("Error saving recipe:", error);
  }
};

//Get Recipes from Local Storage
export const getRecipes = () => {
  const data = localStorage.getItem(STORAGE_KEY);
  return data ? JSON.parse(data) : [];
};

// Delete Recipe from Local Storage
export const deleteRecipe = (id) => {
  const recipes = getRecipes();
  const updated = recipes.filter((r) => r.id !== id);
  localStorage.setItem(STORAGE_KEY, JSON.stringify(updated));
  return updated;
};

// Image Compression 
const compressImage = (file) => {
  return new Promise((resolve) => {
    const reader = new FileReader();
    reader.readAsDataURL(file);

    reader.onload = (event) => {
      const img = new Image();
      img.src = event.target.result;

      img.onload = () => {
        const canvas = document.createElement("canvas");
        const ctx = canvas.getContext("2d");

        const MAX_WIDTH = 400; // reduce size
        const scale = MAX_WIDTH / img.width;

        canvas.width = MAX_WIDTH;
        canvas.height = img.height * scale;

        ctx.drawImage(img, 0, 0, canvas.width, canvas.height);

        // 0.6 = compression quality
        const compressedBase64 = canvas.toDataURL("image/jpeg", 0.6);

        resolve(compressedBase64);
      };
    };
  });
};
