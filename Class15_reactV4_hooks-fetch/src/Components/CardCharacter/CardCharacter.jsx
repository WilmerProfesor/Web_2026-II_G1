import React from 'react'
import "./CardCharacter.css"

const CardCharacter = (props) => {
  return (
    <div id='cardContent'>
      <img src={props.image} alt={props.name} />
      <p><span id="subtitle">Nombre: </span> {props.name}</p>
      <p><span id="subtitle">Sexo: </span> {props.sex}</p>
      <p><span id="subtitle">Fecha de Cumpleaños: </span> {props.birthdate}</p>
    </div>
  )
}

export default CardCharacter