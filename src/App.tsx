import { Outlet } from "react-router"
import NavBar from "./componenets/NavBar/NavBar"
import ScrollToTop from "./componenets/UI/ScrollToTop"

function App() {

	return (
		<div className="min-h-screen bg-dusk text-foreground">
			<ScrollToTop />
			<NavBar />

			<main className="pt-40 md:pt-36 px-8 pb-8">
				<Outlet />
			</main>
		</div>
	)
}

export default App
