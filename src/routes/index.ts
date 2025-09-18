import { createBrowserRouter, createHashRouter } from "react-router";
import { Paths } from "./path";
import Menu from "../pages/Menu";
import Login from "../pages/Login";
import Register from "../pages/Register";
import PrivateRoute from "../HOC/PrivateRoute";

export const router = createHashRouter([
  { 
    path: Paths.menu, 
    Component: PrivateRoute,
    children: [
      {index: true, Component: Menu}
    ]
  },
  { path: Paths.login, Component: Login },
  { path: Paths.register, Component: Register },
]);
