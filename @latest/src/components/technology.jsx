import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import data from '../data.json'
export const Technology = () => {
  const [selected,setSelected]=useState(0)
  const currentTechnology = data.technology[selected]
  const changeSelected = (index) => {
    setSelected(index)
  }

  useEffect(() => {
    document.body.style.backgroundImage = `url(assets/technology/background-technology-desktop.jpg)`

  },[])
  return (
    <div>
      <div className="technology-background">
        
        <div className="teachnology-header">
          <h2><span>03</span>SPACE LAUNCH 101</h2>
        </div>
        <div className="main-technology-content">
          <div className="main-content-technology">
            <div className="technology-buttons">
    {data.technology.map((technology,idx) =>   <button key={idx} className={`technology-button ${idx === selected && "active"}`} onClick={() => setSelected(idx)}>{idx + 1}</button>)}
            </div>
            <div className="text-content-technology">
              <h3>THE TERMINOLOGY...</h3>
              <h2>{currentTechnology.name}</h2>
              <p>{currentTechnology.description}</p>
            </div>
            <figure className="image-section-technology">
              <img src={currentTechnology.images.portrait} />
            </figure>
          </div>
        </div>
      </div>
    </div>
  );
};
export default Technology;
