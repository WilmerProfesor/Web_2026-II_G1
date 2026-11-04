import React from 'react'
import {useState, useEffect} from 'react'

import "./Main.css"
import CardTest from '../CardsTest/CardTest'

const Main = () => {
  
  
  const [count, setCount] = useState(0)
  const [pepe, setPepe] = useState(null)
  const [ana, setAna] = useState([])
  const [juan, setJuan] = useState("Cadena de texto")

  //ana.push("Ana");

  const handleCount = () => {
    setCount(count + 1)
  }
  
  return (
    <main>
      <CardTest dato={5} name="Pepe" />
      <CardTest  />
      <CardTest dato={15} />
      <p>
        Value of Count: {count} 
        <br />
        <button onClick={handleCount}>Increment Count</button>
        <br />
        <button onClick={() => setCount(count - 1)}>Decrement Count</button>
      </p>      
    </main>
  )
}

export default Main