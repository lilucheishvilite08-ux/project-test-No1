import "./auth.css";
import { useState } from "react";
import { useNavigate, Link } from "react-router-dom";
import API from "../api/axios";
import { useTranslation } from "react-i18next";

function Login() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");
  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleLogin = async (event) => {
    event.preventDefault();

    setMessage("");

    const cleanEmail = email.trim();

    if (!cleanEmail || !password) {
      setMessage(t("pleaseEnterEmailAndPassword"));
      return;
    }

    setLoading(true);

    try {
      const response = await API.post("/auth/login", {
        email: cleanEmail,
        password,
      });

      // Save the login token
      localStorage.setItem("token", response.data.token);

      // Save the user information
      localStorage.setItem("user", JSON.stringify(response.data.user));

      // Send the user to the philosophers page
      navigate("/philosophers", {
        state: {
          message: t("welcomeBackMessage"),
        },
      });
    } catch (error) {
      if (error.response?.status === 401) {
        setMessage(t("invalidEmailOrPassword"));
      } else {
        setMessage(error.response?.data?.message || t("somethingWentWrong"));
      }
    } finally {
      setLoading(false);
    }
  };

  return (
    <main className="auth-page">
      <div className="auth-card">
        <div className="auth-decoration">✦</div>

        <h1>{t("welcomeBack")}</h1>

        <p className="auth-subtitle">{t("theLibraryRemembersYou")}</p>

        <form className="auth-form" onSubmit={handleLogin}>
          <div className="form-group">
            <label htmlFor="email">{t("email")}</label>
            <input
              type="email"
              id="email"
              placeholder={t("enterEmail")}
              value={email}
              onChange={(event) => setEmail(event.target.value)}
              required
            />
          </div>

          <div className="form-group">
            <label htmlFor="password">{t("password")}</label>
            <input
              type="password"
              id="password"
              placeholder={t("enterPassword")}
              value={password}
              onChange={(event) => setPassword(event.target.value)}
              required
            />
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? t("entering") : t("enterTheLibrary")}
          </button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch">
          {t("newToTheLibrary")}{" "}
          <Link to="/register">{t("createAccount")}</Link>
        </p>
      </div>
    </main>
  );
}

export default Login;
