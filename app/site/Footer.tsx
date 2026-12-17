import { person } from './data';
import OrgLogo from './OrgLogo';

export default function Footer({ wrapped = false }: { wrapped?: boolean }) {
	return (
		<footer className="foot">
			<a className="go" href={person.resume}>
				$ open resume.pdf
			</a>
			<span className="hi">say hi to <b>Neel</b></span>
			<span>{person.email}</span>
			<a href={person.linkedin}>linkedin.com/in/v-neelraj-nitta</a>
			<a href={person.github}><OrgLogo org="github" size={14} />github.com/Subhash-269</a>
			{wrapped && (
				<p className="wrapped">
					2026 in numbers · 106 deploys across 2 projects · busiest month May, 44
				</p>
			)}
		</footer>
	);
}
