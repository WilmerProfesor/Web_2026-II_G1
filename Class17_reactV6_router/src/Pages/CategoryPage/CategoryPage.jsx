import React from 'react'
import { useEffect, useState } from 'react'
import CardCharacter from "../../Components/CardCharacter/CardCharacter.jsx"
import { useParams } from "react-router-dom"
import { Link } from "react-router-dom"

const CategoryPage = () => {
  const [characters, setCharacters]=useState([]);
  const [filters, setFilters]=useState([]);
  const type=useParams().type;

  useEffect(()=>{
    fetch(`https://rickandmortyapi.com/api/character`)
    .then(res=>res.json())
    .then(data=>{setCharacters(data.results); return data.results})
    .then((data)=>{setFilters(data.filter(item=>item.species==type))}
  )
    // .then(data=>console.log(data))
  },[type])



  return (
    <div id='detail'>
      {
        filters.map((character)=>{
          return(
            <Link key={character.id} id='link' to={`../../detail/${character.id}`}>
              <CardCharacter props={character}/>
            </Link>
          )
        }
        )
      }
    </div>
  )
}

export default CategoryPage