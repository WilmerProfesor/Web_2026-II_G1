import React from 'react'
import "./App.css"
import Header from './Components/Header/Header'
import Footer from './Components/Footer/Footer'
import NavbarGot from './Components/NavbarGOT/NavbarGOT'
import { BrowserRouter, Routes, Route } from "react-router-dom"
import HomePage from './pages/HomePage/HomePage'
import GenderPage from './pages/GenderPage/GenderPage'
import DetailPage from './pages/DetailPage/DetailPage'

const App = () => {
  return (
    <>
      <Header />
      <BrowserRouter>
        <NavbarGot />        
        <Routes>
          <Route path="/" element={<HomePage />} />
          <Route path="/detail/:id" element={<DetailPage />} />
          <Route path="/gender/:category" element={<GenderPage />} />
        </Routes>
      </BrowserRouter>
      <Footer />
    </>
  )
}

export default App