import { createBrowserRouter } from "react-router";
import App from "../App";
import PrivateLayout from "../components/PrivateLayout/PrivateLayout";
import Declarations from "../components/Declarations/Declarations";
import ErrorElement from "../ErrorElement";
import Home from "../components/Home/Home";

const router = createBrowserRouter([
  {
    path: "/",
    Component: App,
    errorElement: <ErrorElement />,
    children: [
      {
        path: "",
        element: <Home />,
      },
      {
        path: "private",
        element: <PrivateLayout />,
        children: [{ path: "declarations", element: <Declarations /> }],
      },
    ],
  },
]);

export { router };
