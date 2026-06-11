import { createBrowserRouter } from "react-router";
import { NotFoundPage } from "./pages/NotFound";
import { HomePage } from "./pages/Home";
import { RedirectPage } from "./pages/Redirect";

export const router = createBrowserRouter([
  {
    path: "/",
    element: <HomePage />,
  },
  {
    path: "/404",
    element: <NotFoundPage />,
  },
  {
    path: "/:shortUrl",
    element: <RedirectPage />,
  },
  {
    path: "/*",
    element: <NotFoundPage />,
  },
]);
