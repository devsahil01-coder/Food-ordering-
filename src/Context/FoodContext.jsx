import React, { createContext, useState } from "react";
import { food_items } from "../Food";

export const dataContext = createContext();

const FoodContext = ({ children }) => {
  const [cat, setCat] = useState(food_items);
  const [input, setInput] = useState("");

  const data = {
    input,
    setInput,
    cat,
    setCat,
  };
  return (
    <div>
      <dataContext.Provider value={data}>{children}</dataContext.Provider>
    </div>
  );
};

export default FoodContext;
