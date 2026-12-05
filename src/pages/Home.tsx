import CarouselGame from "../componenets/Home/CarouselGame";

export default function Home() {
	return (
		<div>
			<h1 className="text-xl font-semibold mb-6">Recommended games</h1>

			<div className="flex flex-row gap-2 overflow-x-auto snap-x snap-mandatory">
				<div className="w-[90%] shrink-0 snap-center">
					<CarouselGame />
				</div>
				<div className="w-[90%] shrink-0 snap-center">
					<CarouselGame />
				</div>
			</div>
		</div>
	)
}
