import { Routes, Route, NavLink } from "react-router-dom";

//mport Home from "./pages/Home";
import Philosophers from "./pages/Philosophers";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Conversations from "./pages/Conversations";
import Chat from "./pages/Chat";
import Home from "./pages/Home";

import "./App.css";

function App() {
  return (
    <div className="app">
      <nav className="navbar">
        <NavLink to="/" className="logo">
          Echoes of History
        </NavLink>

        <div className="nav-links">
          <NavLink to="/">Home</NavLink>
          <NavLink to="/philosophers">Philosophers</NavLink>
          <NavLink to="/my-conversations">My Conversations</NavLink>
          <NavLink to="/login">Login</NavLink>
          <NavLink to="/register">Register</NavLink>
        </div>
      </nav>

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/philosophers" element={<Philosophers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route path="/my-conversations" element={<Conversations />} />
        <Route path="/chat/:characterId" element={<Chat />} />
      </Routes>
    </div>
  );
}

export default App;
