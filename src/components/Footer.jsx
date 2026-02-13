import React from "react";
import {  Facebook, Instagram, Twitter, Mail } from "lucide-react";
import { Link } from "react-router-dom";
import logo from "../assets/icon2.png";

export default function Footer() {
  return (
    <footer className="bg-[#0B1C2D] text-gray-300">
      <div className="max-w-7xl mx-auto px-6 py-16">
        
        {/* Top Section */}
        <div className="grid grid-cols-1 md:grid-cols-3 gap-12">
          
          {/* Left - Logo & Description */}
          <div>
            <div className="flex items-center gap-3 mb-5">
              <div className="p-2 rounded-xl flex items-center justify-center">
                <img src={logo} alt="Logo" className="w-15 h-15" />
              </div>
              <h2 className="text-xl font-bold text-white">
                RecipeShare
              </h2>
            </div>

            <p className="text-gray-400 leading-relaxed mb-6">
              A community-driven platform where food enthusiasts share
              their favorite recipes, cooking tips, and culinary adventures.
              Join us in celebrating the joy of cooking!
            </p>

            {/* Social Icons */}
            <div className="flex gap-5">
              <Facebook className="w-5 h-5 hover:text-orange-500 cursor-pointer transition" />
              <Instagram className="w-5 h-5 hover:text-orange-500 cursor-pointer transition" />
              <Twitter className="w-5 h-5 hover:text-orange-500 cursor-pointer transition" />
              <Mail className="w-5 h-5 hover:text-orange-500 cursor-pointer transition" />
            </div>
          </div>

          {/* Middle - Quick Links */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Quick Links
            </h3>
            <ul className="space-y-4">
              <li><Link to="/" className="hover:text-orange-500 cursor-pointer transition">Home</Link></li>
              <li><Link to="/about" className="hover:text-orange-500 cursor-pointer transition">About Us</Link></li>
              <li><Link to="/recipes" className="hover:text-orange-500 cursor-pointer transition">Recipes</Link></li>
              <li className="hover:text-orange-500 cursor-pointer transition">Contact</li>
            </ul>
          </div>

          {/* Right - Categories */}
          <div>
            <h3 className="text-white text-lg font-semibold mb-6">
              Categories
            </h3>
            <ul className="space-y-4">
              <li><Link to="/recipes" className="hover:text-orange-500 cursor-pointer transition"> Breakfast</Link></li>
              <li><Link to="/recipes" className="hover:text-orange-500 cursor-pointer transition">Lunch & Dinner</Link></li>
              <li><Link to="/recipes" className="hover:text-orange-500 cursor-pointer transition">Desserts</Link></li>
              <li><Link to="/recipes" className="hover:text-orange-500 cursor-pointer transition">Beverages</Link></li>
            </ul>
          </div>
        </div>

        {/* Divider */}
        <div className="border-t border-gray-700 mt-12 pt-6 text-center text-gray-400 text-sm">
          © 2026 RecipeShare. All rights reserved. 
        </div>
      </div>
    </footer>
  );
}
