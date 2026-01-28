import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { BrowserRouter, Routes, Route } from "react-router-dom";
import Index from "./pages/Index";
import SRSPage from "./pages/SRSPage";
import SDDPage from "./pages/SDDPage";
import UMLPage from "./pages/UMLPage";
import ERDPage from "./pages/ERDPage";
import TestCasesPage from "./pages/TestCasesPage";
import NotFound from "./pages/NotFound";

const queryClient = new QueryClient();

const App = () => (
  <QueryClientProvider client={queryClient}>
    <TooltipProvider>
      <Toaster />
      <Sonner />
      <BrowserRouter>
        <Routes>
          <Route path="/" element={<Index />} />
          <Route path="/srs" element={<SRSPage />} />
          <Route path="/sdd" element={<SDDPage />} />
          <Route path="/uml" element={<UMLPage />} />
          <Route path="/erd" element={<ERDPage />} />
          <Route path="/test-cases" element={<TestCasesPage />} />
          <Route path="*" element={<NotFound />} />
        </Routes>
      </BrowserRouter>
    </TooltipProvider>
  </QueryClientProvider>
);

export default App;
