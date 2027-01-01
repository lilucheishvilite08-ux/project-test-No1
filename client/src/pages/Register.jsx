import "./auth.css";
import { useState } from "react";
import { Link, useNavigate } from "react-router-dom";
import API from "../api/axios";
import { useTranslation } from "react-i18next";

function Register() {
  const { t } = useTranslation();
  const navigate = useNavigate();

  const [username, setUsername] = useState("");
  const [email, setEmail] = useState("");
  const [password, setPassword] = useState("");

  const [message, setMessage] = useState("");
  const [loading, setLoading] = useState(false);

  const handleRegister = async (event) => {
    event.preventDefault();

    setMessage("");

    const cleanUsername = username.trim();
    const cleanEmail = email.trim();

    if (!cleanUsername) {
      setMessage(t("usernameRequired"));
      return;
    }

    if (password.length < 8) {
      setMessage(t("passwordTooShort"));
      return;
    }

    setLoading(true);

    try {
      await API.post("/auth/register", {
        username: cleanUsername,
        email: cleanEmail,
        password,
      });

      navigate("/philosophers", {
        state: {
          message: t("accountCreatedSuccessfully"),
        },
      });
    } catch (error) {
      if (error.response?.status === 409) {
        setMessage(t("emailOrUsernameAlreadyRegistered"));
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

        <h1>{t("createAccount")}</h1>

        <p className="auth-subtitle">{t("theLibraryRemembers")}</p>

        <form className="auth-form" onSubmit={handleRegister}>
          <div className="form-group">
            <label htmlFor="username">{t("username")}</label>
            <input
              type="text"
              id="username"
              placeholder={t("chooseUsername")}
              value={username}
              onChange={(event) => setUsername(event.target.value)}
              required
            />
          </div>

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
              minLength={8}
            />
          </div>

          <button type="submit" className="auth-button" disabled={loading}>
            {loading ? t("creatingAccount") : t("createAccount")}
          </button>
        </form>

        {message && <p className="auth-message">{message}</p>}

        <p className="auth-switch">
          {t("alreadyAMember")} <Link to="/login">{t("enterTheLibrary")}</Link>
        </p>
      </div>
    </main>
  );
}

export default Register;
