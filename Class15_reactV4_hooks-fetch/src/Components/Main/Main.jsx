import {useState, useEffect} from 'react'
import "./Main.css"
import CardCharacter from '../CardCharacter/CardCharacter'

const Main = () => {
  const [characters, setCharacters]= useState([]);

  useEffect(()=>{
    fetch('https://dattebayo-api.onrender.com/characters')
    .then(response => response.json())
    .then(data => setCharacters(data.characters));
  },[]);

  return (
    <main>
      {
        characters.map((character)=>{
          return(
            <CardCharacter key={character.id} image={character.images[0]} name={character.name} sex={character.personal.sex} birthdate={character.personal.birthdate} />
          )
          
        })
      }
    </main>
  )
}

export default Main