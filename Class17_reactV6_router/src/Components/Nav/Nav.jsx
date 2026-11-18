import React from 'react'
import { Link } from "react-router-dom"

const Nav = () => {
  return (
    <nav>
        <ul>
            <li>
                <Link to="/">Inicio</Link>
            </li>
            <li>
                <Link to="/category/Human">Humanos</Link>
                <Link to="/category/Alien">Aliens</Link>
            </li>
        </ul>
    </nav>
  )
}

export default Nav