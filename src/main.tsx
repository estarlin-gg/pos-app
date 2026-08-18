import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import { QueryClientProvider } from "@tanstack/react-query";
import App from "./App.tsx";
import "./index.css";
import { BrowserRouter } from "react-router-dom";
import { AuthGate } from "./components/AuthGate.tsx";
import { queryClient } from "./query/queryClient.ts";
import { ThemeProvider } from "./components/ThemeProvider.tsx";
import { OfflineBanner } from "./components/OfflineBanner.tsx";
import LoadingOverlay from "./components/LoadingOverlay.tsx";

createRoot(document.getElementById("root")!).render(
  <StrictMode>
    <QueryClientProvider client={queryClient}>
      <ThemeProvider />
      <BrowserRouter>
        <AuthGate>
          <App />
        </AuthGate>
      </BrowserRouter>
      <LoadingOverlay />
      <OfflineBanner />
    </QueryClientProvider>
  </StrictMode>
);
