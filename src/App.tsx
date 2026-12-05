import { Outlet } from "react-router"
import NavBar from "./componenets/NavBar/NavBar"

function App() {

	return (
		<div className="min-h-screen bg-dusk text-foreground">
			<NavBar />

			<main className="pt-40 md:pt-36 px-8 pb-8">
				<Outlet />
			</main>
		</div>
	)
}

export default App
