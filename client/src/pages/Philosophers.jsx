import "./philosophers.css";
import { useLocation, useNavigate } from "react-router-dom";
import { useTranslation } from "react-i18next";

const philosophers = [
  {
    id: "socrates",
    name: "socrates",
    years: "470–399 BC",
    description: "socratesDescription",
    quote: "socratesQuote",
    image: "/images/socr2.png",
    hoverImage: "/images/socr1.png",
  },
  {
    id: "plato",
    name: "Plato",
    years: "428–348 BC",
    description: "platoDescription",
    quote: "platoQuote",
    image: "/images/plato.png",
    hoverImage: "/images/plato3.png",
  },
  {
    id: "aristotle",
    name: "Aristotle",
    years: "384–322 BC",
    description: "aristotleDescription",
    quote: "aristotleQuote",
    image: "/images/thearistoteleguy.png",
    hoverImage: "/images/aristotele2.png",
  },
  {
    id: "spinoza",
    name: "Baruch Spinoza",
    years: "1632–1677",
    description: "spinozaDescription",
    quote: "spinozaQuote",
    image: "/images/SPINOZATHEGOAT.png",
    hoverImage: "/images/spinoza2.png",
  },
  {
    id: "nietzsche",
    name: "Friedrich Nietzsche",
    years: "1844–1900",
    description: "nietzscheDescription",
    quote: "nietzscheQuote",
    image: "/images/friedrich.png",
    hoverImage: "/images/nietzche2.png",
  },
];

function Philosophers() {
  const { t } = useTranslation();
  const navigate = useNavigate();
  const location = useLocation();
  const message = location.state?.message;
  return (
    <main className="philosophers-page">
      {message && <div className="success-message">{message}</div>}

      <h1>{t("choosePhilosopher")}</h1>
      <p>{t("enterTheMindsOfHistory")}</p>

      <div className="philosopher-grid">
        {philosophers.map((philosopher) => (
          <div className="philosopher-card" key={philosopher.id}>
            <div className="portrait-frame">
              <div className="portrait-background"></div>

              <div className="portrait-glow"></div>

              <img
                src={philosopher.image}
                alt={philosopher.name}
                className="philosopher-portrait normal-portrait"
              />

              {philosopher.hoverImage && (
                <img
                  src={philosopher.hoverImage}
                  alt=""
                  className="philosopher-portrait hover-portrait"
                />
              )}
              <div className="portrait-pink-overlay"></div>
            </div>

            <h2>{t(philosopher.name)}</h2>

            <p className="philosopher-years">{philosopher.years}</p>

            <p>{t(philosopher.description)}</p>

            <button onClick={() => navigate(`/chat/${philosopher.id}`)}>
              {t("meet")} {t(philosopher.name)}
            </button>
          </div>
        ))}
      </div>
    </main>
  );
}

export default Philosophers;
