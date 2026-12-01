import AppRouter from "@/app/router/AppRouter";
import { Toaster } from "sonner";

function App() {
    return (
        <>
            <AppRouter />
            <Toaster
                position="top-right"
                richColors
                closeButton
                duration={4000}
            />
        </>
    );
}

export default App;
