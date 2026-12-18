// The connector, drawn for the narrow projects column: one vertical flow, few parts,
// labels big enough to read at ~480px. Colours come from the .fig classes in site.css.

function Box({ y, h, title, lines }: { y: number; h: number; title: string; lines?: string[] }) {
	return (
		<>
			<rect className="bx" x={30} y={y} width={440} height={h} />
			<rect className="tick" x={50} y={y + 20} width={4} height={26} />
			<text className="tb" x={68} y={y + 42}>{title}</text>
			{(lines ?? []).map((l, i) => (
				<text className="t" key={l} x={52} y={y + 84 + i * 34}>{l}</text>
			))}
		</>
	);
}

export default function ConnectorFigure() {
	return (
		<svg
			className="fig"
			viewBox="0 0 560 620"
			role="img"
			aria-label="A brief goes to an agent, which plans, writes code and decides what to run. The connector submits those jobs to university HPC, AWS or RunPod and brings the results back, and every turn is recorded in order."
		>
			<Box y={10} h={70} title="Brief" />
			<text className="tm" x={160} y={52}>one file</text>

			<path className="ar" d="M120 80 L120 108" markerEnd="url(#fig-ar)" />

			<Box y={114} h={170} title="Agent" lines={['plans · writes code', 'reads results · decides next', 'days unattended']} />

			<path className="ar" d="M120 284 L120 312" markerEnd="url(#fig-ar)" />
			<text className="tl" x={136} y={304}>jobs</text>

			<rect className="cn" x={30} y={318} width={440} height={54} rx={4} />
			<text className="cnT" x={250} y={352} textAnchor="middle">CONNECTOR</text>

			<path className="ar" d="M120 372 L120 400" markerEnd="url(#fig-ar)" />

			<Box y={406} h={170} title="GPU providers" lines={['University HPC', 'AWS · RunPod', 'any provider']} />

			{/* results come back up the right-hand rail */}
			<path className="ar" d="M470 490 L516 490 L516 200 L476 200" markerEnd="url(#fig-ar)" />
			<text className="tl" x={534} y={345} textAnchor="middle" transform="rotate(-90 534 345)">results</text>

			<defs>
				<marker id="fig-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
					<path className="arh" d="M0 0 L10 5 L0 10 z" />
				</marker>
			</defs>
		</svg>
	);
}
