import { createBrowserRouter } from "react-router"

import Home from "../pages/Home"
import NotFound from "../pages/NotFound"
import App from "../App"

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
				path: "*",
				Component: NotFound,
			},
		],
	},
])

export default router
