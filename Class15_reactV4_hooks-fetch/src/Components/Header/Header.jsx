import React from 'react'
import "./Header.css"
import NarutoLogo from "../../assets/Naruto_logo.svg"

const Header = () => {
  return (
    <header>
        <img src={NarutoLogo} alt="Logo de la Serie Naruto" />
        <p>«Jamás retrocederé a mi palabra, porque ese es mi camino ninja»</p>
    </header>
  )
}

export default Header