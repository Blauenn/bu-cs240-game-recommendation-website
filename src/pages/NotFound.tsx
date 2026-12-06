import { Link } from "react-router";
import usePageTitle from "../hooks/usePageTitle";

export default function NotFound() {
	usePageTitle("Page not found")

	return (
		<div className="flex flex-col items-center justify-center gap-6 mt-16">
			<h1 className="text-8xl font-black tracking-wider">404</h1>
			<p className="text-xl opacity-75">Page not found</p>
			<Link to="/" className="text-lg font-bold bg-foreground hover:bg-foreground/50 text-surface p-4 rounded-md cursor-pointer transition-all duration-200">
				Return to home
			</Link>
		</div>
	)
}
