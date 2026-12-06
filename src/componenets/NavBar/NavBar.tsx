import { ListIcon, XIcon } from "@phosphor-icons/react";
import { useState } from "react";
import NavBarLink from "./NavBarLink";
import { useUserStore } from "../../stores/userStore";

export default function NavBar() {
	const username = useUserStore((state) => state.username)

	const [isOpen, setIsOpen] = useState<boolean>(false)

	return (
		<nav className="w-full fixed z-100 bg-surface/95 flex items-center justify-between gap-8 p-8">
			<h1 className="text-2xl font-semibold">INDIE GAMES STATION</h1>

			{/* Desktop navigation */}
			<div className="hidden md:flex gap-8 items-center">
				<NavBarLink to="/" label="Home" />
				<NavBarLink to="games" label="Games" />
				<NavBarLink to="about" label="About" />
				<NavBarLink to="/collections" label={username} />
			</div>

			{/* Mobile navigation */}
			<button
				onClick={() => setIsOpen(!isOpen)}
				className="md:hidden bg-foreground hover:bg-foreground/50 text-surface p-2 rounded-md cursor-pointer transition-all duration-200"
			>
				<ListIcon size={32} />
			</button>

			{/* Full-screen mobile menu */}
			{isOpen && (
				<div className="fixed inset-0 z-100 md:hidden">
					{/* Backdrop */}
					<div
						onClick={() => setIsOpen(false)}
						className="absolute inset-0 bg-primary/15"
					/>

					{/* Menu drawer */}
					<div className="absolute right-0 top-0 h-full w-3/4 bg-surface flex flex-col items-center justify-center gap-12 shadow-xl">
						<button
							onClick={() => setIsOpen(false)}
							className="absolute top-10 right-8 bg-foreground hover:bg-foreground/50 text-surface p-2 rounded-md cursor-pointer transition-all duration-200"
						>
							<XIcon size={32} weight="bold" />
						</button>

						<NavBarLink to="/" label="Home" />
						<NavBarLink to="/games" label="Games" />
						<NavBarLink to="/about" label="About" />
						<NavBarLink to="/collections" label={username} />
					</div>
				</div>
			)}
		</nav>
	)
}
