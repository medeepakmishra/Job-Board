import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { ClerkProvider } from "@clerk/clerk-react";

const PUBLISHABLE_KEY = "your-clerk-publishable-key";

// Get root element
const container = document.getElementById("root");
const root = createRoot(container);

// Render app
root.render(
  <StrictMode>
    <ClerkProvider publishableKey="pk_test_cHJvZm91bmQtY2xhbS0xOS5jbGVyay5hY2NvdW50cy5kZXYk">
      <App />
    </ClerkProvider>
  </StrictMode>
);
