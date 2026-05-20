import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { GoogleOAuthProvider } from "@react-oauth/google";
import { AppProvider } from "./context/AppContext.tsx";
import "leaflet/dist/leaflet.css";
import { SocketProvider } from "./context/SocketContext.tsx";

export const authService = "https://tomato-auth-mugi.onrender.com";
export const restaurantService = "https://tomato-restaurant-5j2e.onrender.com";
export const utilsService = "https://tomato-utils-3flx.onrender.com";
export const realtimeService = "https://tomato-realtime-veba.onrender.com";
export const riderService = "https://tomato-rider-gttp.onrender.com";
export const adminService = "https://tomato-admin-yh1e.onrender.com";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <GoogleOAuthProvider clientId="695943526344-ui48n9on1hnucd9f65gf4lhie1h36ic5.apps.googleusercontent.com">
      <AppProvider>
        <SocketProvider>
          <App />
        </SocketProvider>
      </AppProvider>
    </GoogleOAuthProvider>
  </StrictMode>
);
