import React from 'react'
import { useState, useEffect } from 'react'
import './App.css'
import CardCharacter from './Components/CardCharacter/CardCharacter.jsx'

const App = () => {
  const [characters, setCharacters] = useState([])

  const data = () => {
    fetch('https://rickandmortyapi.com/api/character')
      .then(response => response.json())
      .then(data => setCharacters(data.results));
  }

  useEffect(() => {
    data();
  }, [])


  return (
    <>
      <h1>Rick and Morty Characters</h1>
      {characters.map(character => (
        <CardCharacter key={character.id} character={character} />
      ))}
    </>
  )
}

export default App