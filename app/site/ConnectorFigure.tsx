// The connector, drawn at 16:10 with few, large parts so it reads inside the
// projects carousel. Colours come from the .fig classes in site.css.

export default function ConnectorFigure() {
	return (
		<svg
			className="fig"
			viewBox="0 0 800 500"
			role="img"
			aria-label="A brief goes to an agent, which plans, writes code and decides what to run next. The connector carries those jobs to university HPC, AWS or RunPod and brings the results back, and every turn is recorded in order."
		>
			<rect className="bx" x={20} y={16} width={760} height={62} />
			<rect className="tick" x={40} y={32} width={4} height={30} />
			<text className="tb" x={58} y={57}>Brief</text>
			<text className="tm" x={170} y={57}>one file</text>

			<path className="ar" d="M90 78 L90 104" markerEnd="url(#fig-ar)" />

			<rect className="bx" x={20} y={108} width={310} height={296} />
			<rect className="tick" x={40} y={128} width={4} height={30} />
			<text className="tb" x={58} y={153}>Agent</text>
			<text className="t" x={44} y={205}>plans</text>
			<text className="t" x={44} y={243}>writes code</text>
			<text className="t" x={44} y={281}>reads results</text>
			<text className="t" x={44} y={319}>decides next</text>
			<text className="tm" x={44} y={372}>days unattended</text>

			<rect className="cn" x={362} y={108} width={56} height={296} rx={4} />
			<text className="cnT" x={390} y={256} textAnchor="middle" transform="rotate(-90 390 256)">CONNECTOR</text>

			<path className="ar" d="M336 256 L356 256" markerEnd="url(#fig-ar)" />
			<path className="ar" d="M424 256 L444 256" markerEnd="url(#fig-ar)" />

			<rect className="bx" x={450} y={108} width={330} height={296} />
			<rect className="tick" x={470} y={128} width={4} height={30} />
			<text className="tb" x={488} y={153}>GPU providers</text>
			<text className="t" x={474} y={205}>University HPC</text>
			<text className="t" x={474} y={243}>AWS</text>
			<text className="t" x={474} y={281}>RunPod</text>
			<text className="tm" x={474} y={372}>any provider</text>

			<rect className="bx" x={20} y={424} width={760} height={62} />
			<rect className="tick tick-b" x={40} y={440} width={4} height={30} />
			<text className="tb" x={58} y={465}>Trace</text>
			<text className="tm" x={170} y={465}>every turn · tool call · retry · in order</text>

			<defs>
				<marker id="fig-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="6" markerHeight="6" orient="auto-start-reverse">
					<path className="arh" d="M0 0 L10 5 L0 10 z" />
				</marker>
			</defs>
		</svg>
	);
}
