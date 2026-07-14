import { createRoot } from "react-dom/client";

/* Self-hosted variable fonts — no render-blocking third-party font CDN. */
import "@fontsource-variable/manrope/index.css";
import "@fontsource-variable/bricolage-grotesque/opsz.css";

import App from "./App.tsx";
import "./index.css";

createRoot(document.getElementById("root")!).render(<App />);
