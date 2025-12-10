import React, { useEffect, useState } from "react";
import { NavLink } from "react-router";
import data from '../data.json'
export const Destination = () => {
const [selected,setSelected]=useState(0)
const currentDestination = data.destinations[selected]
const changeSelected = (index) => {
  setSelected(index)
}
  useEffect(() => {
      document.body.style.backgroundImage = `url(assets/destination/background-destination-desktop.jpg)`
  
    },[])
  return (
    <div>
      <div className="destionation-background">
         
        <h1 className="pick">
          <span>01</span> PICK YOUR DESTINATION
        </h1>
        <div className="destination-content">
        <div className="main-content-destination">
          <figure className="image-section">
            <img src={currentDestination.images.webp}/>
          </figure> 
          <div className="text-content-destination">
           <div className="destination-btns">
    {data.destinations.map((destination,idx) =>   <button key={idx} className={`destination-button ${idx === selected && "active"}`} onClick={() => setSelected(idx)}>{destination.name}</button>)}
           </div>
            <div>
              <h1>{currentDestination.name}</h1>
              <p>
           {currentDestination.description}
              </p>
            </div>
            <div className="distance-travel">
              <div>
                <h5>AVG. DISTANCE</h5>
                <h3>{currentDestination.distance}</h3>
              </div>
              <div>
                <h5>EST. TRAVEL TIME</h5>
                <h3>{currentDestination.travel}</h3>
              </div>
            </div>
          </div>
        </div>
        

        </div>
      </div>
    </div>
  );
};
export default Destination;
