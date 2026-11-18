import React from 'react'
import "./CardDetails.css"

const CardCharacter = ({props}) => {
    const {image, name, gender, species} = props
  return (
    <div id='CardCharacterDetails'>
        <img src={image || ""} alt={`Imagen de ${name || "Sin nombre"}`} />
        <h2>{name || "Sin Nombre"}</h2>
        <p>Genero: {gender || "Sin Sexo"}</p>
        <p>Especie: {species  || "Especie indeterminada"}</p>
        <p>Status: {props.status  || "Especie indeterminada"}</p>
        <p>Created: {props.created  || "Especie indeterminada"}</p>
        <p>Type: {props.type  || "Especie indeterminada"}</p>
    </div>
  )
}

export default CardCharacter