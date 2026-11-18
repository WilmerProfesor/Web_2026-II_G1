import { useState, useEffect } from 'react'
import "./Main.css"
import CardCharacter from '../CardCharacter/CardCharacter'
import { Link } from 'react-router-dom'

const Main = () => {

  const [personajes, setPersonajes] = useState([])

  useEffect(() => {
    fetch("https://thronesapi.com/api/v2/Characters")
      .then(results => results.json())
      .then(data => setPersonajes(data))
      // .then(data => console.log(data))
      .catch(()=>console.log("No se cargaron los datos desde el fetch"))
    }, [])

  return (
    <main>
      
      {
        personajes.map(personaje => {
          return (
            <Link to={`detail/${personaje.id}`}>
              <CardCharacter key= {personaje.id} imageUrl={personaje.imageUrl} fullName={personaje.fullName} family={personaje.family} title={personaje.title} />
            </Link>
          )
        })
      }
    </main>
  )
}

export default Main