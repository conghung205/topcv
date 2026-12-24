import { createRoot } from "react-dom/client";
import "./index.css";
import App from "./App.jsx";
import { BrowserRouter } from "react-router-dom";
import QueryProvider from "./app/providers/QueryProvider";
import AuthProvider from "@/app/providers/AuthProvider";
import { TooltipProvider } from "@/components/ui/tooltip";

createRoot(document.getElementById("root")).render(
    <QueryProvider>
        <BrowserRouter>
            <AuthProvider>
                <TooltipProvider>
                    <App />
                </TooltipProvider>
            </AuthProvider>
        </BrowserRouter>
    </QueryProvider>,
);
