import { useTranslation } from "react-i18next";
import "./LanguageSwitcher.css";

function LanguageSwitcher() {
  const { i18n } = useTranslation();

  const changeLanguage = (language) => {
    i18n.changeLanguage(language);
    localStorage.setItem("language", language);
  };

  return (
    <div className="language-switcher">
      <label>Language / ენა</label>

      <select
        value={i18n.resolvedLanguage || i18n.language}
        onChange={(event) => changeLanguage(event.target.value)}
      >
        <option value="ka">ქართული 🇬🇪</option>
        <option value="en">English 🇬🇧</option>
      </select>
    </div>
  );
}

export default LanguageSwitcher;
