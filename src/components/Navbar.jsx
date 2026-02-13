import React from "react";
import { X, Menu } from "lucide-react";
import { useState } from "react";
import AddRecipesModal from "../pages/AddRecipesModal"
import { Link } from "react-router-dom";
import logo from "../assets/icon2.png";

export default function Navbar() {

    const [isModalOpen, setIsModalOpen] = useState(false);
    const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);

    return (
        <>
            <nav className="w-full bg-transparent backdrop-blur-md sticky top-0 z-50">
                <div className="max-w-7xl mx-auto px-6">
                    <div className="flex items-center justify-between h-20">

                        {/* Left Side - Logo */}
                        <div className="flex items-center gap-3">
                            <Link to="/" className="flex items-center gap-3">
                                <div className=" p-2 rounded-xl flex items-center justify-center">
                                    <img src={logo} alt="Logo" className="w-15 h-15" />
                                </div>
                                <h1 className="text-2xl font-bold text-black-800">
                                    RecipeShare
                                </h1>
                            </Link>
                        </div>

                        {/* Right Side - Navigation */}
                        <div className="flex items-center gap-8">
                            <ul className="text-xl hidden md:flex items-center gap-6 text-black-700 font-medium">
                                <li>
                                    <Link to="/" className="hover:text-orange-500 transition">
                                        Home
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/about" className="hover:text-orange-500 transition">
                                        About
                                    </Link>
                                </li>
                                <li>
                                    <Link to="/recipes" className="hover:text-orange-500 transition">
                                        Recipes
                                    </Link>
                                </li>
                            </ul>


                            <div className="flex items-center gap-4">
                                {/* Upload Button */}
                                <button
                                    onClick={() => setIsModalOpen(true)}
                                    className="hidden md:flex items-center gap-2 bg-orange-500 hover:bg-orange-600 text-white px-5 py-2 rounded-xl font-medium transition"
                                >
                                    <span className="text-lg">+</span>
                                    Upload Recipe
                                </button>

                                {/* Hamburger Icon */}
                                <button
                                    className="md:hidden flex items-center"
                                    onClick={() => setIsMobileMenuOpen(!isMobileMenuOpen)}
                                >
                                    {isMobileMenuOpen ? <X size={24} /> : <Menu size={24} />}
                                </button>
                            </div>
                        </div>
                    </div>
                </div>

                {/* Mobile Menu Drawer */}
                {isMobileMenuOpen && (
                    <div className="md:hidden absolute top-20 left-0 w-full bg-white shadow-lg border-t z-40">
                        <ul className="flex flex-col text-lg text-black font-medium">

                            <li className="border-b">
                                <Link
                                    to="/"
                                    className="block px-6 py-4 hover:bg-orange-50 hover:text-orange-500 transition"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Home
                                </Link>
                            </li>

                            <li className="border-b">
                                <Link
                                    to="/about"
                                    className="block px-6 py-4 hover:bg-orange-50 hover:text-orange-500 transition"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    About
                                </Link>
                            </li>

                            <li className="border-b">
                                <Link
                                    to="/recipes"
                                    className="block px-6 py-4 hover:bg-orange-50 hover:text-orange-500 transition"
                                    onClick={() => setIsMobileMenuOpen(false)}
                                >
                                    Recipes
                                </Link>
                            </li>

                            <li className="p-4">
                                <button
                                    onClick={() => {
                                        setIsModalOpen(true);
                                        setIsMobileMenuOpen(false);
                                    }}
                                    className="w-full bg-orange-500 hover:bg-orange-600 text-white py-3 rounded-xl font-medium transition"
                                >
                                    + Upload Recipe
                                </button>
                            </li>

                        </ul>
                    </div>
                )}

            </nav>

            <AddRecipesModal
                isOpen={isModalOpen}
                onClose={() => setIsModalOpen(false)}
            />
        </>
    );
}
