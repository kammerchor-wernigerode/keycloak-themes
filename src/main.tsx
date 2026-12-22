import { createRoot } from "react-dom/client";
import { StrictMode } from "react";
import { KcPage } from "./kc.gen";
import "./index.css";

if (import.meta.env.DEV || import.meta.env.MODE === "harness") {
    const { mockKcContextFromUrl } = await import("./dev/mockKcContextFromUrl");
    window.kcContext = await mockKcContextFromUrl(new URL(window.location.href));
}

createRoot(document.getElementById("root")!).render(
    <StrictMode>
        {!window.kcContext ? (
            <h1>No Keycloak Context</h1>
        ) : (
            <KcPage kcContext={window.kcContext} />
        )}
    </StrictMode>
);
