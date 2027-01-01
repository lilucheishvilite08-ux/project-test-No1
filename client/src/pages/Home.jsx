import { useState, useMemo } from "react";
import { useNavigate } from "react-router-dom";
import "./home.css";
import LanguageSwitcher from "../components/LanguageSwitcher";
import { useTranslation } from "react-i18next";

function Home() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const [showSettings, setShowSettings] = useState(false);
  const [mousePosition, setMousePosition] = useState({
    x: 0,
    y: 0,
  });
  const dustParticles = useMemo(() => {
    return Array.from({ length: 45 }).map((_, index) => ({
      id: index,
      size: Math.random() * 3 + 1,
      left: Math.random() * 100,
      duration: Math.random() * 12 + 8,
      delay: Math.random() * -20,
      drift: Math.random() * 120 - 60,
    }));
  }, []);
  const handleMouseMove = (event) => {
    const bounds = event.currentTarget.getBoundingClientRect();

    const x = (event.clientX - bounds.left) / bounds.width;
    const y = (event.clientY - bounds.top) / bounds.height;

    setMousePosition({
      x: (x - 0.5) * 2,
      y: (y - 0.5) * 2,
    });
  };

  return (
    <main
      className="home-screen"
      onMouseMove={handleMouseMove}
      onMouseLeave={() => setMousePosition({ x: 0, y: 0 })}
    >
      <div
        className="home-background"
        style={{
          transform: `translate3d(
      ${mousePosition.x * -10}px,
      ${mousePosition.y * -10}px,
      0
    ) scale(1.04)`,
        }}
      >
        <div className="background-float"></div>
      </div>

      {/* Floating dust particles */}
      <div className="dust-container">
        {/* Floating dust particles */}
        <div className="dust-container">
          {dustParticles.map((particle) => (
            <span
              key={particle.id}
              className="dust-particle"
              style={{
                left: `${particle.left}%`,
                width: `${particle.size}px`,
                height: `${particle.size}px`,
                animationDuration: `${particle.duration}s`,
                animationDelay: `${particle.delay}s`,
                "--drift": `${particle.drift}px`,
              }}
            />
          ))}
        </div>
      </div>
      {/* Atmospheric lighting */}
      <div className="home-atmosphere">
        <div className="candle-glow glow-one"></div>
        <div className="candle-glow glow-two"></div>
        <div className="candle-glow glow-three"></div>
      </div>

      {/* Main menu */}
      <section className="home-content">
        <p className="home-eyebrow">{t("journeyThroughTime")}</p>

        <h1 className="home-title">{t("echoesOfPixelsophy")}</h1>

        <p className="home-subtitle">{t("someVoicesNeverFade")}</p>

        <p className="home-description">
          {t("forgottenIdeasExtraordinaryMinds")}
        </p>

        <div className="home-menu">
          <button
            className="menu-button primary-button"
            onClick={() => navigate("/philosophers")}
          >
            {t("play")}
          </button>

          <button
            className="menu-button"
            onClick={() => navigate("/my-conversations")}
          >
            {t("continue")}
          </button>

          <button
            className="menu-button"
            onClick={() => setShowSettings(!showSettings)}
          >
            {t("settings")}
          </button>
        </div>

        {showSettings && (
          <div className="settings-panel">
            <h2>{t("settings")}</h2>

            <LanguageSwitcher />
          </div>
        )}
      </section>

      <p className="home-footer">{t("eet")}</p>
    </main>
  );
}

export default Home;
