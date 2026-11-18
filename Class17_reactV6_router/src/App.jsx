import React from 'react'
import Header from "./Components/Header/Header.jsx"
import Footer from "./Components/Footer/Footer.jsx"
import "./App.css"
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from "./Pages/HomePage/HomePage.jsx"
import DetailPage from "./Pages/DetailPage/DetailPage.jsx"
import CategoryPage from "./Pages/CategoryPage/CategoryPage.jsx"
import Nav from './Components/Nav/Nav.jsx'

const App = () => {
  return (
    <>
      <Header/>
      <BrowserRouter>
        <Nav/>
        <Routes>
          <Route path="/" element={<HomePage/>}/>          
          <Route path="/category/:type" element={<CategoryPage/>}/>          
          <Route path="/detail/:id" element={<DetailPage/>}/>          
        </Routes>
      </BrowserRouter>
      <Footer/>
    </>
  )
}

export default App