import React from "react";
import ReactDOM from "react-dom/client";
import { BrowserRouter } from "react-router-dom";
import { Toaster } from "react-hot-toast";
import App from "./App";
import { AuthProvider } from "./context/AuthContext";
import { supabaseConfigError } from "./services/supabase";
import "./styles.css";

if (supabaseConfigError) {
  console.error(
    "Supabase is not configured. Set VITE_SUPABASE_URL and VITE_SUPABASE_ANON_KEY and rebuild the app."
  );
}

ReactDOM.createRoot(document.getElementById("root")).render(
  <React.StrictMode>
    {supabaseConfigError ? (
      <main className="auth-page">
        <div className="auth-card" role="alert">
          <h1>Service temporarily unavailable</h1>
          <p>Supabase is not configured. Please contact the site administrator.</p>
        </div>
      </main>
    ) : (
      <BrowserRouter>
        <AuthProvider>
          <App />
          <Toaster position="top-right" />
        </AuthProvider>
      </BrowserRouter>
    )}
  </React.StrictMode>
);
