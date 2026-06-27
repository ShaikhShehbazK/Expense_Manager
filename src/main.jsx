import { createRoot } from "react-dom/client";
import "./index.css";
import { Toaster } from "react-hot-toast";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { getTheme } from "./utils/localStorage";
import { applyTheme } from "./utils/theme";

applyTheme(getTheme() || "light");

createRoot(document.getElementById("root")).render(
  <BrowserRouter>
    <Toaster
      toastOptions={{
        className: "dark:!bg-gray-800 dark:!text-gray-100 dark:!border dark:!border-gray-700",
      }}
    />
    <App />
  </BrowserRouter>
);
