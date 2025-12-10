import Header from "./components/header";
import Destination from "./components/Destination";
import Crew from "./components/crew";
import Technology from "./components/technology";
import { BrowserRouter as Router, Routes, Route } from "react-router";
import AppHeader from "./components/AppHeader";
export function App() {
  return (
    <div>
     
      <Router>
        <Routes>
          <Route  element={<AppHeader />}>
            <Route path="/" element={<Header />} />
          <Route path="/destination" element={<Destination />} />
          <Route path="/crew" element={<Crew />} />
          <Route path="/technology" element={<Technology />} />
          </Route>
        </Routes>
      </Router>
    </div>
  );
}

export default App;
