import React from 'react'
import "./Header.css"
import dragon from "../../assets/dragonBackImage.jpeg";
// import imageTitle from "../../assets/titleGOT.jpg"
import imageTitle from "../../assets/title2GOT.webp"

const Header = () => {
  return (
    <header>
        {/* <img src={dragon} alt="" /> */}
        <img src={imageTitle} alt="" />
        {/* <h2>«El poder fluye como el agua»</h2> */}
    </header>
  )
}

export default Header