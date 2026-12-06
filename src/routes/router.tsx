import { createBrowserRouter } from "react-router"

import Home from "../pages/Home"
import NotFound from "../pages/NotFound"
import App from "../App"
import Game from "../pages/Game"
import Games from "../pages/Games"
import About from "../pages/About"
import Collections from "../pages/Collections"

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
				path: "game/:slug",
				Component: Game,
			},
			{
				path: "about",
				Component: About,
			},
			{
				path: "collections",
				Component: Collections,
			},
			{
				path: "*",
				Component: NotFound,
			},
		],
	},
])

export default router
