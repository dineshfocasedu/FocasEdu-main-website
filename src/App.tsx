import { Toaster } from "@/components/ui/toaster";
import { Toaster as Sonner } from "@/components/ui/sonner";
import { TooltipProvider } from "@/components/ui/tooltip";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import { createBrowserRouter, RouterProvider } from "react-router-dom";
import { useEffect } from "react";
import Index from "./pages/Index";
import NotFound from "./pages/NotFound";
import RegistrationSuccess from "./components/RegistrationSuccess";
import ExternalApp from "./components/external/ExternalApp";
//import FOCASLandingPage from "./components/FOCASLandingPage";

const queryClient = new QueryClient();

const router = createBrowserRouter(
  [
    { path: "/*", element: <ExternalApp /> },
    { path: "/focas", element: <Index /> },
    { path: "/success", element: <RegistrationSuccess /> },
   /*  {path:"/description",element:<FOCASLandingPage />}, */
    { path: "*", element: <NotFound /> },
  ],
  {
    future: {
      v7_startTransition: true,
      v7_relativeSplatPath: true,
    },
  }
);

const App = () => {
  useEffect(() => {
    const unsubscribe = router.subscribe((state) => {
      if (state.location && typeof window !== "undefined") {
        const fbq = (window as typeof window & { fbq?: (...args: unknown[]) => void }).fbq;
        if (fbq) {
          fbq("track", "PageView");
        }
      }
    });

    return () => unsubscribe();
  }, []);

  return (
    <QueryClientProvider client={queryClient}>
      <TooltipProvider>
        <Toaster />
        <Sonner />
        <RouterProvider router={router} />
      </TooltipProvider>
    </QueryClientProvider>
  );
};

export default App;
