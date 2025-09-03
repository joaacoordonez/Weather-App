import React, { useContext } from "react";
import { UnitContext } from "../../Contexts/UnitContext/UnitContext";

const UnitSwitch = () => {
  const { unit, setUnit } = useContext(UnitContext);

  return (
    <div className="unit-switch">
      <button
        className={unit === "C" ? "active" : ""}
        onClick={() => setUnit("C")}
      >
        °C
      </button>
      <button
        className={unit === "F" ? "active" : ""}
        onClick={() => setUnit("F")}
      >
        °F
      </button>
    </div>
  );
};

export default UnitSwitch;