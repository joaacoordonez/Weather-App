import React, { useContext } from "react";
import { UnitContext } from "../../Contexts/UnitContext/UnitContext.js";

const UnitSwitch = () => {
  const { unit, toggleUnit } = useContext(UnitContext);

  return (
    <button onClick={toggleUnit}>
      Unidad actual: {unit === "C" ? "Celsius °C" : "Fahrenheit °F"} (Cambiar)
    </button>
  );
};

export default UnitSwitch;