import { useEffect,} from "react";
import React from "react";
import { NavLink } from "react-router";
export const Header = () => {
  useEffect(() => {
      document.body.style.backgroundImage = `url(assets/home/background-home-desktop.jpg)`
  
    },[])
  return (
    <div className="header">
      <div className="main-content">
        <div className="text-content">
          <h5>SO YOU WANT TO TAVEL TO SPACE</h5>
          <h1>SPACE</h1>
          <p>
            Let’s face it; if you want to go to space, you might as well
            genuinely <br />
            go to outer space and not hover kind of on the edge of it. Well sit
            back, <br />
            and relax because we’ll give you a truly out of this world
            experience!
          </p>
        </div>
        <div className="explore-btn">
          <button className="explore-btnn">EXPLORE</button>
        </div>
      </div>
    </div>
  );
};
export default Header;
