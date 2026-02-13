import React, { Suspense, lazy } from 'react'
import "./App.css"
import { BrowserRouter, Routes, Route } from 'react-router-dom'
import Navbar from "./components/Navbar"
import Footer from "./components/Footer"
import { ToastContainer } from "react-toastify";
import "react-toastify/dist/ReactToastify.css";
import ScrollToTop from './ScrollToTop'


const Home = lazy(() => import("./pages/Home"))
const Recipes = lazy(() => import("./pages/Recipes"))
const About = lazy(() => import("./pages/About"))


export default function App() {
  return (
    <BrowserRouter>
      <ToastContainer position="top-right" autoClose={2000} />

      <Suspense fallback={<div>Loading...</div>}>
        <Navbar />
        <ScrollToTop/>
        <Routes>

          <Route path="/" element={<Home />} />
          <Route path="/recipes" element={<Recipes />} />
          <Route path="/about" element={<About />} />

        </Routes>

        <Footer />

      </Suspense>

    </BrowserRouter>
  )
}
