import { BrowserRouter, Routes, Route } from "react-router-dom";
import Login from "./pages/Login";
import Employees from "./pages/Employees";
import AddEmployee from "./pages/AddEmployee";
import Teams from "./pages/Teams"; 
import Home from "./pages/Home"; 
import EditEmployee from "./pages/EditEmployee";
import EditTeam from "./pages/EditTeam";
import Logs from "./pages/Logs";

function App() {
  return (
    <BrowserRouter>
      <Routes>
        <Route path="/" element={<Login />} />
        <Route path="/home" element={<Home />} />
        <Route path="/employees" element={<Employees />} />
        <Route path="/add-employee" element={<AddEmployee />} />
        <Route path="/teams" element={<Teams />} />
        <Route path="/edit-employee/:id" element={<EditEmployee />} />
        <Route path="/edit-team/:id" element={<EditTeam />} />
        <Route path="/logs" element={<Logs />} />
      </Routes>
    </BrowserRouter>
  );
}

export default App;
