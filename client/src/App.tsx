import { Toaster } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import ErrorBoundary from "./components/ErrorBoundary";
import Home from "./pages/Home";

// Papel de estudio: la aplicación mantiene un lienzo cálido, editorial y silencioso.
// Este archivo limita el producto a una única experiencia de escritura sin rutas innecesarias.
function App() {
  return (
    <ErrorBoundary>
      <TooltipProvider>
        <Toaster position="bottom-right" />
        <Home />
      </TooltipProvider>
    </ErrorBoundary>
  );
}

export default App;
