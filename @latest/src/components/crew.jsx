import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import data from '../data.json'

export const Crew = () => {
  const [selected,setSelected]=useState(0)
  const currentCrew = data.crew[selected]
  const changeSelected = (index) => {
    setSelected(index)
  }
  
    useEffect(() => {
      document.body.style.backgroundImage = `url(assets/crew/background-crew-desktop.jpg)`
  
    },[])
  return (
    <div>
      <div className="crew-backgroundS">
      <div className="crew-header">
        <h1><span>02</span>MEET YOUR CREW</h1>
      </div>
      <div>
      <div className="main-content-crew">
        <div className="text-content-crew">
          <h3>{currentCrew.name} </h3>
          <h2>{currentCrew.role}</h2>
          <p>{currentCrew.bio}</p>
        </div>

        <figure className="image-section-crew">
          <img src={currentCrew.images.webp} />
        </figure>
      </div>  
        <div className="crew-dots">
    {data.crew.map((crew,idx) =>   <button key={idx} className={`crew-dot ${idx === selected && "active"}`} onClick={() => setSelected(idx)}></button>)}
        </div>
      </div>
      </div>
      
    </div>
  );
};
export default Crew;
