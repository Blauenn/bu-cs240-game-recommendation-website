import { ListIcon } from "@phosphor-icons/react"
import { useState } from "react"
import { Outlet } from "react-router"

function App() {
	const [isOpen, setIsOpen] = useState<boolean>(false)

	return (
		<div className="min-h-screen bg-background text-foreground">
			<div className="bg-primary flex items-center justify-between gap-8 p-8">
				<h1 className="text-2xl font-bold text-foreground">Indie Games Station</h1>
				<button
					onClick={() => setIsOpen(isOpen!)}
					className="bg-foreground hover:bg-foreground/50 text-primary p-2 rounded-md cursor-pointer transition-all duration-200"
				>
					<ListIcon size={32} />
				</button>
			</div>

			<main className="p-8">
				<Outlet />
			</main>
		</div>
	)
}

export default App
