import React, { useState } from "react";
import { UnitContext } from "./UnitContext";


export const UnitProvider = ({ children }) => {
  const [unit, setUnit] = useState("C"); // "C" o "F"
  return (
    <UnitContext.Provider value={{ unit, setUnit }}>
      {children}
    </UnitContext.Provider>
  );
};