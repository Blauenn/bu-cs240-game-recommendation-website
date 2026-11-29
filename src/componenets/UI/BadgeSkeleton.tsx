export default function BadgeSkeleton() {
	const randomWidth = Math.floor(Math.random() * 4) + 3

	return (
		<div
			className="h-6 w-16 rounded-md bg-foreground/20 animate-pulse"
			style={{ width: `${randomWidth}rem` }}
		></div>
	)
}
