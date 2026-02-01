import React from "react";
import { createRoot } from "react-dom/client";
import App from "./App.tsx";
import "./index.css";

// Ensure React is available globally for all hooks and components
if (!React || !React.useState || !React.useEffect) {
  console.error('React is not properly loaded!');
} else {
  console.log('React loaded successfully');
}

// Make React available globally for external libraries
(window as any).React = React;

createRoot(document.getElementById("root")!).render(<App />);
