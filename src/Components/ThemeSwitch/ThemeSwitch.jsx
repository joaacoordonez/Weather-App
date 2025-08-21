import React, { useContext } from "react";
import { ThemeContext } from "../../Contexts/ThemeContext/ThemeContext.js";

const ThemeSwitch = () => {
  const { theme, toggleTheme } = useContext(ThemeContext);

  return (
    <button onClick={toggleTheme}>
      Tema actual: {theme === "light" ? "Claro" : "Oscuro"} (Cambiar)
    </button>
  );
};

export default ThemeSwitch;