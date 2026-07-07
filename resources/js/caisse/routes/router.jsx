import { createBrowserRouter } from "react-router";

import RecettesPage from "../pages/RecettesPage";
import ChargesPage from "../pages/ChargesPage";
import Login from "../login";
import AppLayout from "../components/layouts/App";
import Home from "../pages/Home";
import Protected from "./protected";
import AdminProtected from "./adminProtected";
import AdminPage from "../pages/AdminPage";

const routes = createBrowserRouter([
  {
    path: "/",
    Component: Protected,
    children: [
      {
        index: true,
        Component: Home,
      },
      {
        path: "recettes",
        Component: RecettesPage,
      },
      {
        path: "charges",
        Component: ChargesPage,
      },
      {
        path: "admin",
        Component: AdminProtected,
        children: [
          {
            index: true,
            Component: AdminPage,
          },
        ],
      },
    ],
  },
  {
    path: "/login",
    Component: Login,
  },
]);

export default routes;
