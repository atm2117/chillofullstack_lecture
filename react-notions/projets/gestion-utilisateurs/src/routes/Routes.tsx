import { createBrowserRouter } from "react-router";
import App from '../App.tsx'
import Users from "../pages/users/Users.tsx";
import { USERS } from "../utils/data/index.ts";
import Dashboard from "../pages/dashboard/Dashboard.tsx";
import Demandes from "../pages/demandes/Demandes.tsx";

const router = createBrowserRouter([
  {
    path: "/",
    children: [
      { index: true, Component: App },  //page principal
    ]
 },
 {
    path: "",
    Component: Dashboard,
    children: [
        {
            path: "users",
            element: <Users users={USERS}/>
        },
        {
            path: "demandes",
            element: <Demandes />
        },
    ]
 }
]);

export {router};
