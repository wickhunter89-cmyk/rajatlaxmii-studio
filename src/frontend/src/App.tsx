import FloatingButtons from "@/components/FloatingButtons";
import Navbar from "@/components/Navbar";
import AboutPage from "@/pages/AboutPage";
import HomePage from "@/pages/HomePage";
import PortfolioGalleryPage from "@/pages/PortfolioGalleryPage";
import TransformationsPage from "@/pages/TransformationsPage";
import { QueryClient, QueryClientProvider } from "@tanstack/react-query";
import {
  Link,
  Outlet,
  RouterProvider,
  createRootRoute,
  createRoute,
  createRouter,
} from "@tanstack/react-router";

const queryClient = new QueryClient();

// Root layout wrapping Navbar + page outlet + floating buttons
function RootLayout() {
  return (
    <div className="relative" style={{ background: "#F5F1E8" }}>
      <Navbar />
      <Outlet />
      <FloatingButtons />
    </div>
  );
}

// Routes
const rootRoute = createRootRoute({ component: RootLayout });
const homeRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/",
  component: HomePage,
});
const portfolioRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/portfolio",
  component: PortfolioGalleryPage,
});
const aboutRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/about",
  component: AboutPage,
});
const transformationsRoute = createRoute({
  getParentRoute: () => rootRoute,
  path: "/transformations",
  component: TransformationsPage,
});

const routeTree = rootRoute.addChildren([
  homeRoute,
  portfolioRoute,
  aboutRoute,
  transformationsRoute,
]);
const router = createRouter({ routeTree });

declare module "@tanstack/react-router" {
  interface Register {
    router: typeof router;
  }
}

export default function App() {
  return (
    <QueryClientProvider client={queryClient}>
      <RouterProvider router={router} />
    </QueryClientProvider>
  );
}
