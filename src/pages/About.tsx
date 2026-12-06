import { UsersThreeIcon } from "@phosphor-icons/react"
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

			<div className="grid lg:grid-cols-2 gap-4">
				{sortedTeam.map((member) => (
					<TeamMemberCard key={member.id} member={member} />
				))}
			</div>
		</div>
	)
}
