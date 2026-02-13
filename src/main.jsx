import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./assets/scss/style.css";
import App from "./App.jsx";
import PaginationProvider from "./context/PaginationContext";
import { Toaster } from "sonner";
import QueryProvider from "./provider/QueryProvider";
import SearchProvider from "./context/SearchContext";

createRoot(document.getElementById("root")).render(
  <StrictMode>
    <PaginationProvider>
      <QueryProvider>
        <SearchProvider>
          <App />
          <Toaster
            visibleToasts={1}
            duration={2000}
            richColors
            position="top-right"
          />
        </SearchProvider>
      </QueryProvider>
    </PaginationProvider>
  </StrictMode>,
);
