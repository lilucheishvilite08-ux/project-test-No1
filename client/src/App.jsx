import {
  Routes,
  Route,
  NavLink,
  useLocation,
  useNavigate,
  Navigate,
} from "react-router-dom";

//mport Home from "./pages/Home";
import Philosophers from "./pages/Philosophers";
import Login from "./pages/Login";
import Register from "./pages/Register";
import Conversations from "./pages/Conversations";
import Chat from "./pages/Chat";
import Home from "./pages/Home";
import { useTranslation } from "react-i18next";
import { useMusic } from "./context/MusicContext";

import "./App.css";

function ProtectedRoute({ children }) {
  const token = localStorage.getItem("token");

  if (!token) {
    return <Navigate to="/login" replace />;
  }

  return children;
}

function App() {
  const { isPlaying, toggleMusic, volume, setVolume } = useMusic();
  const { t } = useTranslation();
  const location = useLocation();
  const navigate = useNavigate();

  const handleLogout = () => {
    localStorage.removeItem("token");
    navigate("/login");
  };
  const isHome = location.pathname === "/";
  return (
    <div className="app">
      {!isHome && (
        <nav className="navbar">
          <NavLink to="/" className="logo">
            {t("echoesOfPixelsophy")}
          </NavLink>

          <div className="nav-links">
            <NavLink to="/">{t("home")}</NavLink>
            <NavLink to="/philosophers">{t("philosophers")}</NavLink>
            <NavLink to="/my-conversations">{t("conversations")}</NavLink>
            <NavLink to="/login">{t("login")}</NavLink>

            <button onClick={handleLogout}>{t("logout")}</button>
          </div>
          <div className="music-controls">
            <button onClick={toggleMusic}>
              {isPlaying ? [t("pauseMusic")] : [t("playMusic")]}
            </button>

            <label>
              {t("volume")}
              <input
                type="range"
                min="0"
                max="1"
                step="0.01"
                value={volume}
                onChange={(event) => setVolume(Number(event.target.value))}
              />
            </label>
          </div>
          <a
            href="https://www.tbceducation.ge/"
            target="_blank"
            rel="noopener noreferrer"
            className="tbc-logo-link"
          >
            <img
              src="/images/tbc-logo.png"
              alt="TBC Education"
              className="tbc-logo"
            />
          </a>
        </nav>
      )}

      <Routes>
        <Route path="/" element={<Home />} />
        <Route path="/philosophers" element={<Philosophers />} />
        <Route path="/login" element={<Login />} />
        <Route path="/register" element={<Register />} />
        <Route
          path="/my-conversations"
          element={
            <ProtectedRoute>
              <Conversations />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chat/:characterId"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />
        <Route
          path="/chat/:characterId/:conversationId"
          element={
            <ProtectedRoute>
              <Chat />
            </ProtectedRoute>
          }
        />
      </Routes>
    </div>
  );
}

export default App;
