import React from "react";
import "./App.css";
// import GanttComponent from './components/GanttComponent';
// import DataGridComponent from "./components/DataGridComponent";

// function App() {
//   return (
//     <div>
//       <DataGridComponent />
//     </div>
//   );
// }

// export default App;
import {
  BrowserRouter as Router,
  Routes,
  Route,
  NavLink,
  useLocation,
} from "react-router-dom";
import GanttComponent from "./components/GanttComponent";
import DataGridComponent from "./components/DataGridComponent";
import Mapping from "./components/Mapping";
import { Nav } from "react-bootstrap";
import "wx-react-grid/dist/grid.css";

function NavigationBar() {
  const location = useLocation();
  // const entityId = queryParams.get("e");
  const params = new URLSearchParams(location.search);
  const t = params.get("t");
  const templateKey = `template${t}`;

  return (
    <Nav className="justify-content-center" activeKey={location.pathname}>
      <Nav.Item>
        <NavLink className="nav-link" to={`/projectplan?t=${templateKey}`}>
          Project Plan
        </NavLink>
      </Nav.Item>
      <Nav.Item>
        <NavLink className="nav-link" to={`/mapview?`}>
          Mapping
        </NavLink>
      </Nav.Item>
    </Nav>
  );
}

function App() {
  return (
    <>
      <NavigationBar />
      <hr />
      <Routes>
         <Route path="/projectplan" element={<DataGridComponent />} /> 

        <Route path="/mapview" element={<Mapping />} />
       {/* <Route path="/projectplan" element={<GanttComponent />} /> */}
      </Routes>
    </>
  );
}

export default App;
