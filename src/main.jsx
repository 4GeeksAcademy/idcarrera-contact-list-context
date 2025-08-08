import React from "react";
import ReactDOM from "react-dom/client";
import App from "./routes.jsx";
import { GlobalProvider } from "./hooks/useGlobalReducer";
import "./index.css";

ReactDOM.createRoot(document.getElementById("root")).render(
    <GlobalProvider>
        <App />
    </GlobalProvider>
);
