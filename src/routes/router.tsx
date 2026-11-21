import { createBrowserRouter } from "react-router"

import Home from "../pages/Home"
import NotFound from "../pages/NotFound"
import App from "../App"
import Game from "../pages/Game"
import Games from "../pages/Games"
import About from "../pages/About"

const router = createBrowserRouter([
	{
		path: "/",
		Component: App,
		children: [
			{
				index: true,
				Component: Home,
			},
			{
				path: "games",
				Component: Games,
			},
			{
				path: "game/:id",
				Component: Game,
			},
			{
				path: "about",
				Component: About,
			},
			{
				path: "*",
				Component: NotFound,
			},
		],
	},
])

export default router
