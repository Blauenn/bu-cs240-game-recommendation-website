import { GithubLogoIcon, UsersThreeIcon } from "@phosphor-icons/react"
import TeamMemberCard from "../componenets/About/TeamMemberCard"
import Breadcrumbs from "../componenets/UI/Breadcrumbs"
import { teamMembers } from "../data/team"
import usePageTitle from "../hooks/usePageTitle"
import type { Team } from "../types/team"

export default function About() {
	usePageTitle("About")

	const sortedTeam: Team[] = teamMembers.slice().sort((a, b) => a.id - b.id)

	return (
		<div>
			<div className="mb-8">
				<Breadcrumbs
					items={[
						{ label: "Home", href: "/" },
						{ label: "About", href: `/about` },
					]}
				/>
			</div>

			<div className="flex items-center gap-4 mb-6">
				<UsersThreeIcon size={30} weight="duotone" />
				<h1 className="text-2xl font-bold">Team members</h1>
			</div>

			<div className="grid md:grid-cols-2 gap-4 items-start">
				{sortedTeam.map((member) => (
					<TeamMemberCard key={member.id} member={member} />
				))}

				<div className="bg-surface rounded-md p-6">
					<p className="text-lg opacity-50 mb-3">Check out the source code at...</p>
					<div className="flex items-center gap-4">
						<GithubLogoIcon weight="duotone" className="opacity-75 text-4xl mb-1" />
						<a
							href="https://github.com/Blauenn/bu-cs240-game-recommendation-website"
							target="_blank"
							rel="noopener noreferrer"
							className="text-3xl font-black pb-px border-b-2 border-foreground md:border-transparent hover:border-foreground transition-all duration-200 cursor-pointer">
							GitHub repository
						</a>
					</div>
				</div>
			</div>
		</div>
	)
}
