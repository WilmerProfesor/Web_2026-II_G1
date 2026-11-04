import React from 'react'
import logo from '../../assets/logo.jpg'
import './Header.css'

const Header = () => {
  return (
    <header>
        <img src={logo} alt="My App Image" />
        <div id="header-text">
            <h1>My App of Props and State</h1>
            <p>Learning React is fun!</p>
        </div>
    </header>
  )
}

export default Header