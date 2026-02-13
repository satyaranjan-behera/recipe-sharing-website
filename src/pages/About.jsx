import React from "react";
import { Users, Target, Heart, ChefHat } from "lucide-react";
import aboutImg from "../assets/Pakhala-Bhata.jpg"; // you can change image

export default function About() {
  return (
    <div className="bg-gray-50">

      {/* Hero Section */}
      <section
        className="relative h-[60vh] bg-cover bg-center flex items-center justify-center"
        style={{ backgroundImage: `url(${aboutImg})` }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-6">
          <h1 className="text-white text-4xl md:text-5xl font-bold mb-4">
            About RecipeShare
          </h1>
          <p className="text-gray-200 text-lg max-w-2xl mx-auto">
            Bringing food lovers together to share recipes, stories, and
            culinary creativity.
          </p>
        </div>
      </section>

      {/* Our Story */}
      <section className="py-20 px-6 max-w-6xl mx-auto grid md:grid-cols-2 gap-12 items-center">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-6">
            Our Story
          </h2>
          <p className="text-gray-600 leading-relaxed mb-4">
            RecipeShare was created with a simple idea — every recipe has a
            story. Whether it’s your grandmother’s secret curry or your own
            creative dessert experiment, food connects us.
          </p>
          <p className="text-gray-600 leading-relaxed">
            We built this platform to give home cooks and chefs a space to
            share their culinary creations and inspire others around the world.
          </p>
        </div>

        <div>
          <img
            src={aboutImg}
            alt="Cooking"
            className="rounded-2xl shadow-lg"
          />
        </div>
      </section>

      {/* Mission & Vision */}
      <section className="bg-white py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">

          <h2 className="text-3xl font-bold text-gray-900 mb-12">
            Our Mission & Vision
          </h2>

          <div className="grid md:grid-cols-3 gap-10">

            <div className="p-8 rounded-2xl shadow-md bg-gray-50 hover:shadow-xl transition">
              <Target className="w-10 h-10 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Our Mission</h3>
              <p className="text-gray-600">
                To create a global community where everyone can share,
                discover, and celebrate amazing recipes.
              </p>
            </div>

            <div className="p-8 rounded-2xl shadow-md bg-gray-50 hover:shadow-xl transition">
              <Heart className="w-10 h-10 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Our Passion</h3>
              <p className="text-gray-600">
                We believe cooking is love made visible. Every dish tells a
                story worth sharing.
              </p>
            </div>

            <div className="p-8 rounded-2xl shadow-md bg-gray-50 hover:shadow-xl transition">
              <Users className="w-10 h-10 text-orange-500 mx-auto mb-4" />
              <h3 className="text-xl font-semibold mb-3">Our Community</h3>
              <p className="text-gray-600">
                Thousands of food lovers connecting daily to inspire and be
                inspired.
              </p>
            </div>

          </div>
        </div>
      </section>

      {/* Features */}
      <section className="py-20 px-6 max-w-6xl mx-auto text-center">
        <ChefHat className="w-12 h-12 text-orange-500 mx-auto mb-6" />
        <h2 className="text-3xl font-bold text-gray-900 mb-6">
          Why Choose RecipeShare?
        </h2>

        <div className="grid md:grid-cols-3 gap-10 mt-10 text-left">

          <div>
            <h3 className="font-semibold text-lg mb-2">
              🍳 Easy Recipe Upload
            </h3>
            <p className="text-gray-600">
              Share your recipes with simple and user-friendly forms.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">
              🌍 Global Discovery
            </h3>
            <p className="text-gray-600">
              Explore cuisines from different cultures and traditions.
            </p>
          </div>

          <div>
            <h3 className="font-semibold text-lg mb-2">
              ⭐ Quality Content
            </h3>
            <p className="text-gray-600">
              Step-by-step instructions and beautiful food presentations.
            </p>
          </div>

        </div>
      </section>

    </div>
  );
}
