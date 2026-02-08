import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import App from "./App.jsx";
import { GoogleOAuthProvider } from "@react-oauth/google";

// ⭐ Add this log to VERIFY which client ID your app is using
const CLIENT_ID =
  "742153767364-3e3qrs0uao6bofuk0ap8pf2psne88v2l.apps.googleusercontent.com";

console.log("CLIENT ID USED →", CLIENT_ID);

ReactDOM.createRoot(document.getElementById("root")).render(
  <GoogleOAuthProvider clientId={CLIENT_ID}>
    <BrowserRouter>
      <App />
    </BrowserRouter>
  </GoogleOAuthProvider>
);
