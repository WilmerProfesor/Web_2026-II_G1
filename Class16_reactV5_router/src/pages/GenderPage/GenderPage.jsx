import React from 'react'
import { useParams } from 'react-router-dom'

const GenderPage = () => {
   const  {category}=useParams()
   console.log(category)
  return (
    <div>GenderPage</div>
  )
}

export default GenderPage