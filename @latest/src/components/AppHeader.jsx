import { NavLink, Outlet } from "react-router";

const AppHeader = () => {
    return   <div>

       <header class="header-container">
        <figure>
          <img src="\assets\shared\logo.svg" />
        </figure>
        <nav class="nav-links">
          <ul>
            <li>
              <NavLink
                to="/"
                className={({ isActive }) => (isActive ? "" : "")}
              >
                00 HOME
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/destination"
                className={({ isActive }) => (isActive ? "" : "")}
              >
                01 DESTINATION
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/crew"
                className={({ isActive }) => (isActive ? "" : "")}
              >
                02 CREW
              </NavLink>
            </li>
            <li>
              <NavLink
                to="/technology"
                className={({ isActive }) => (isActive ? "" : "")}
              >
                03 TECHNOLOGY
              </NavLink>
            </li>
          </ul>
        </nav>
      </header>


      <Outlet />
    </div>
}


export default AppHeader