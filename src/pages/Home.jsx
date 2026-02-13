import React, { useEffect } from 'react'
import { Link } from "react-router-dom";
import { ArrowRight, Users, BookOpen, Award } from "lucide-react";
import cook1img from "../assets/cook1.jpg"
import { useState } from 'react';
import AddRecipesModal from './AddRecipesModal';
import Recipes from './Recipes';


export default function home() {

  const [isModalOpen, setIsModalOpen] = useState(false);

  return (
    <>
      <section
        className="relative h-screen bg-cover bg-center flex items-center justify-center"
        style={{
          backgroundImage:
            `url(${cook1img})`,
        }}
      >
        <div className="absolute inset-0 bg-black/60"></div>

        <div className="relative z-10 text-center px-6 max-w-4xl">
          <h1 className="text-white text-4xl md:text-6xl font-bold leading-tight mb-6">
            Share Your Culinary <br /> Masterpieces
          </h1>

          <p className="text-gray-200 text-lg md:text-xl mb-10 leading-relaxed">
            Discover, create, and share amazing recipes with food lovers
            around the world. Your kitchen stories deserve to be told.
          </p>

          
          <div className="flex flex-col sm:flex-row gap-5 justify-center">

            
            <button
              onClick={() => setIsModalOpen(true)}
              className="flex items-center justify-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-8 py-3 rounded-xl text-lg font-medium transition"
            >
              Share Your Recipe
              <ArrowRight size={18} />
            </button>

            <Link to="/recipes">
              <button className="px-8 py-3 rounded-xl text-lg font-medium border border-white text-white hover:bg-white hover:text-black transition">
                Explore Recipes
              </button>
            </Link>
          </div>
        </div>
      </section>

      <section className="bg-gray-100 py-20 px-6">
        <div className="max-w-6xl mx-auto text-center">
 
          <h2 className="text-3xl md:text-4xl font-bold text-gray-900 mb-4">
            About RecipeShare
          </h2>

          <p className="text-gray-600 text-lg max-w-2xl mx-auto mb-16">
            We're building a community where every recipe tells a story and every cook has a voice.
          </p>

          <div className="grid grid-cols-1 md:grid-cols-3 gap-12">

            <div className="text-center">
              <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-orange-100 mb-6">
                <Users className="text-orange-500 w-8 h-8" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Community Driven
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Join thousands of home cooks and professional chefs sharing their passion for cooking.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-orange-100 mb-6">
                <BookOpen className="text-orange-500 w-8 h-8" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Diverse Recipes
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Discover recipes from around the world, from traditional family favorites to modern fusion cuisine.
              </p>
            </div>

            <div className="text-center">
              <div className="w-20 h-20 mx-auto flex items-center justify-center rounded-full bg-orange-100 mb-6">
                <Award className="text-orange-500 w-8 h-8" />
              </div>

              <h3 className="text-xl font-semibold text-gray-900 mb-3">
                Quality Content
              </h3>

              <p className="text-gray-600 leading-relaxed">
                Every recipe is crafted with care, featuring detailed instructions and beautiful photography.
              </p>
            </div>

          </div>
        </div>
      </section>

      <section>
        <Recipes />
      </section>


      <AddRecipesModal
        isOpen={isModalOpen}
        onClose={() => setIsModalOpen(false)}
      />

    </>

  )
}
