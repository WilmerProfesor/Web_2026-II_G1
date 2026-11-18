import React from 'react'
import "./CardCharacter.css"

const CardCharacter = ({props}) => {
    const {image, name, gender, species} = props
  return (
    <div id='CardCharacter'>
        <img src={image || ""} alt={`Imagen de ${name || "Sin nombre"}`} />
        <h2>{name || "Sin Nombre"}</h2>
        <p>Genero: {gender || "Sin Sexo"}</p>
        <p>Especie: {species  || "Especie indeterminada"}</p>
    </div>
  )
}

export default CardCharacter