import { createBrowserRouter } from "react-router";

import App from "./App";
import Clasificados from "./pages/Clasificados";
import Jugadores from "./pages/Jugadores";

const router = createBrowserRouter([
  {
    path: '/',
    Component: App,
    children: [
      { index: true, Component: Clasificados },
      { path: 'players', Component: Jugadores }
    ]
  },
]);

export default router;