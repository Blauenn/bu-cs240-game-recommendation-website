import TeamMemberCard from "../componenets/About/TeamMemberCard"
import Breadcrumbs from "../componenets/UI/Breadcrumbs"
import { teamMembers } from "../data/team"
import usePageTitle from "../hooks/usePageTitle"
import type { Team } from "../types/team"

export default function About() {
	usePageTitle("About")

	const team: Team[] = teamMembers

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

			<h1 className="text-2xl font-semibold mb-8">Team members</h1>

			<div className="grid lg:grid-cols-2 gap-4">
				{team.map((member) => (
					<TeamMemberCard key={member.id} member={member} />
				))}
			</div>
		</div>
	)
}
