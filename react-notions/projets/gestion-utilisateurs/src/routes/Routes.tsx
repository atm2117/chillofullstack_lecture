import { createBrowserRouter } from "react-router";
import App from "../App.tsx";
import Users from "../pages/users/Users.tsx";
import { USERS } from "../utils/data/index.ts";
import Dashboard from "../pages/dashboard/Dashboard.tsx";
import Demandes from "../pages/demandes/Demandes.tsx";
import UserDetails from "../pages/user-details/UserDetails.tsx";
import DemandeDetails from "../pages/demandes-details/DemandeDetails.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      { index: true, Component: App }, //page principal
    ],
  },
  {
    path: "",
    Component: Dashboard,
    children: [
      {
        path: "users",
        element: <Users users={USERS} />,
      },
      {
        path: "users/:userId",
        element: <UserDetails />,
      },
      {
        path: "demandes",
        element: <Demandes />,
      },
      {
        path: "demandes/:demandeId",
        element: <DemandeDetails />,
      },
    ],
  },
]);

export { router };
