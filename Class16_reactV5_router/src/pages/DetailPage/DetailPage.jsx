import React, { useEffect, useState } from 'react'
import { useParams } from 'react-router-dom'
import CardCharacter from '../../Components/CardCharacter/CardCharacter'

const DetailPage = () => {

    const [character, setCharacter]= useState(null);
    const {id} = useParams();
    

    useEffect(()=>{
        fetch(`https://thronesapi.com/api/v2/Characters/${id}`)
        .then(character=>character.json())
        .then(data=>{
            console.log(data)
            setCharacter(data)
        })
        // .then(data=>console.log(data))
    },[id]);


  return (
    <div>        
        {character!=null?
            <CardCharacter imageUrl={character.imageUrl||""} fullName={character.fullName||""} family={character.family||""} title={character.title||""} />                     
            :"No data"
        }
    </div>
  )
}

export default DetailPage