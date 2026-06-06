import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { SolarSpongePlayer } from "../solar-sponge/SolarSpongePlayer";
import "./style.css";

const rootElement = document.getElementById("root");

if (!rootElement) {
  throw new Error("Could not find #root for the pitch player.");
}

createRoot(rootElement).render(
  <StrictMode>
    <SolarSpongePlayer />
  </StrictMode>,
);
