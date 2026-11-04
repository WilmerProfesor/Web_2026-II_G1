import React from 'react'
import './CardCharacter.css'

const CardCharacter = ({key, character }) => {
  return (
    <article>
        <h3>{character.name}</h3>
        <img src={character.image} alt={character.name} />
        <p>Género:{character.gender}</p>        
    </article>
  )
}

export default CardCharacter