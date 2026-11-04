import React from 'react'
import "./CardTest.css"

const CardTest = ({dato, name}) => {
  return (
    <div id='cardTest'>
        <h2>Card Test</h2>
        <p>This is a simple card component for testing purposes.</p>
        <p>Dato: {dato || "N/A"}</p>
        <p>Name: {name || "N/A"}</p>
    </div>
  )
}

export default CardTest