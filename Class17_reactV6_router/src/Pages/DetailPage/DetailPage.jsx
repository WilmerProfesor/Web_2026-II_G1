import "./DetailPage.css"
import { useEffect, useState } from 'react'
import CardDetails from "../../Components/CardDetails/CardDetails.jsx"
import { useParams } from "react-router-dom"

const DetailPage = () => {
  const [data, setData]=useState(null);
  const id=useParams().id;
  console.log(id)

  useEffect(()=>{
    fetch(`https://rickandmortyapi.com/api/character/${id}`)
    .then(res=>res.json())
    .then(data=>setData(data))
    // .then(data=>console.log(data))
  },[id])

  return (
    <div id='detail'>
      {/* <CardCharacter key={1} props={{name:"juan",image:"", gender:"",species:""}}/> */
        data!=null?<CardDetails key={1} props={data}/>:"NO hay dtos"
      }
    </div>
  )
}

export default DetailPage