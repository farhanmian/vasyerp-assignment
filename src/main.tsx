// import { StrictMode } from "react";
import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.tsx";
import { Provider } from "react-redux";
import { store, persistor } from "./store/module/index.ts";
import { PersistGate } from "redux-persist/integration/react";

createRoot(document.getElementById("root")!).render(
  // <StrictMode>
  <Provider store={store}>
    <PersistGate
      loading={
        <div className="flex min-h-dvh items-center justify-center p-6 text-sm text-muted-foreground">
          Loading...
        </div>
      }
      persistor={persistor}
    >
      <App />
    </PersistGate>
  </Provider>
  // </StrictMode>
);
