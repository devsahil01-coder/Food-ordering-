import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import FoodContext from "./Context/FoodContext.jsx";
import { Provider } from "react-redux";
import { store } from "./redux/store.js";
createRoot(document.getElementById("root")).render(
  <Provider store={store}>

  <StrictMode>
    <FoodContext>
      <App />
    </FoodContext>
  </StrictMode>,
  </Provider>
);
