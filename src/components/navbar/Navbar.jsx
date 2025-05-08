import React, { useEffect, useState } from "react";
import styles from "./Navbar.module.css";
import logo from "../../../assets/navbar/logo.png";
import { useTheme } from "next-themes";
import { useTranslation } from "react-i18next";
import { Around } from "@theme-toggles/react";
import "@theme-toggles/react/css/Around.css"; // ← pick any style from the package

export const Navbar = () => {
  const { theme, setTheme } = useTheme();
  const { i18n } = useTranslation();
  const currentLang = i18n.language;

  const [mounted, setMounted] = useState(false);
  useEffect(() => setMounted(true), []);

  const toggleLanguage = () => {
    i18n.changeLanguage(currentLang === "pt" ? "en" : "pt");
  };

  const handleThemeToggle = () => {
    setTheme(theme === "dark" ? "light" : "dark");
  };

  if (!mounted) return null;

  return (
    <nav className={styles.navbar}>
      <div className={styles.center}>
        <a href="/" className={styles.logoLink}>
          <img src={logo} alt="logo" className={styles.logo} />
        </a>
      </div>

      <div className={styles.controls}>
        <button onClick={toggleLanguage} title="Mudar idioma" className={styles.langBtn}>
          <div className={styles.flagWrapper}>
            <img
              key={currentLang} // triggers animation
              src={currentLang === "pt" ? "/flags/pt.svg" : "/flags/uk.svg"}
              alt={currentLang === "pt" ? "Português" : "English"}
              className={styles.flag}
            />
          </div>
        </button>

        <Around
          className={styles.themeToggle}
          toggled={theme === "dark"}
          toggle={handleThemeToggle}
          title="Alternar tema"
        />
      </div>
    </nav>
  );
};
