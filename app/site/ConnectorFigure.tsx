// The connector, drawn in the site's own palette so it works in both themes.
// Colours come from CSS variables via the .fig classes in site.css.

const STEPS = ['Plan', 'Environment', 'Dataset', 'Search methods', 'Generate', 'Evaluate'];

function Step({ label, y }: { label: string; y: number }) {
	return (
		<>
			<rect className="bx2" x={410} y={y} width={250} height={40} />
			<text className="t" x={428} y={y + 25}>{label}</text>
		</>
	);
}

function Num({ n, label, cy }: { n: number; label: string; cy: number }) {
	return (
		<>
			<circle className="num" cx={38} cy={cy} r={13} />
			<text className="numT" x={38} y={cy + 4} textAnchor="middle">{n}</text>
			<text className="tf" x={58} y={cy + 4}>{label}</text>
		</>
	);
}

function Pill({ label, x, w }: { label: string; x: number; w: number }) {
	return (
		<>
			<rect className="pill" x={x} y={540} width={w} height={26} rx={13} />
			<text className="ts" x={x + w / 2} y={557} textAnchor="middle">{label}</text>
		</>
	);
}

export default function ConnectorFigure() {
	return (
		<svg
			className="fig"
			viewBox="0 0 960 600"
			role="img"
			aria-label="The connector: a brief goes to an agent, which plans, generates and evaluates; the connector submits those jobs to university HPC, AWS or RunPod and brings results back, and every turn is recorded in a trace."
		>
			{/* 1 · ASK */}
			<Num n={1} label="ASK" cy={55} />
			<rect className="bx" x={130} y={24} width={806} height={62} />
			<rect className="tick" x={150} y={41} width={3} height={28} />
			<text className="tb" x={166} y={61}>Brief</text>
			<text className="tm" x={236} y={61}>one file</text>

			{/* 2 · RUN */}
			<Num n={2} label="RUN" cy={285} />
			<path className="ar" d="M200 86 L200 124" markerEnd="url(#fig-ar)" />

			<rect className="bx" x={130} y={130} width={260} height={290} />
			<rect className="tick" x={150} y={148} width={3} height={26} />
			<text className="tb" x={166} y={167}>Agent</text>
			<text className="t" x={152} y={215}>Plans</text>
			<text className="t" x={152} y={245}>Writes code</text>
			<text className="t" x={152} y={275}>Reads results</text>
			<text className="t" x={152} y={305}>Decides next</text>
			<line className="ln" x1={152} y1={340} x2={368} y2={340} />
			<text className="tm" x={152} y={366}>Days unattended</text>

			{STEPS.map((s, i) => <Step key={s} label={s} y={140 + i * 48} />)}
			<path className="ar" d="M390 280 L404 280" markerEnd="url(#fig-ar)" />

			{/* the connector itself */}
			<rect className="cn" x={700} y={140} width={40} height={280} rx={4} />
			<text className="cnT" x={720} y={285} textAnchor="middle" transform="rotate(-90 720 285)">CONNECTOR</text>

			{/* jobs out, results back */}
			<path className="ar" d="M660 352 L700 352" />
			<path className="ar" d="M740 352 L792 352" markerEnd="url(#fig-ar)" />
			<text className="tl" x={770} y={341} textAnchor="middle">jobs</text>
			<path className="ar" d="M800 400 L740 400" />
			<path className="ar" d="M700 400 L666 400" markerEnd="url(#fig-ar)" />
			<text className="tl" x={770} y={389} textAnchor="middle">results</text>

			<rect className="bx" x={800} y={140} width={136} height={280} />
			<rect className="tick" x={818} y={158} width={3} height={26} />
			<text className="tb" x={834} y={177}>GPU</text>
			<text className="tb" x={834} y={199}>providers</text>
			<text className="t" x={820} y={248}>University HPC</text>
			<text className="t" x={820} y={278}>AWS</text>
			<text className="t" x={820} y={308}>RunPod</text>
			<line className="ln" x1={820} y1={344} x2={918} y2={344} />
			<text className="tm" x={820} y={370}>Any provider</text>

			{/* 3 · RECORD */}
			<Num n={3} label="RECORD" cy={540} />
			<path className="ar" d="M200 420 L200 494" markerEnd="url(#fig-ar)" />
			<text className="tm" x={212} y={466}>records</text>

			<rect className="bx" x={130} y={500} width={806} height={80} />
			<rect className="tick tick-b" x={150} y={514} width={3} height={24} />
			<text className="tb" x={166} y={532}>Trace</text>
			<Pill label="Turns" x={166} w={74} />
			<Pill label="Tool calls" x={248} w={100} />
			<Pill label="Retries" x={356} w={84} />
			<Pill label="In order" x={448} w={90} />

			<defs>
				<marker id="fig-ar" viewBox="0 0 10 10" refX="9" refY="5" markerWidth="7" markerHeight="7" orient="auto-start-reverse">
					<path className="arh" d="M0 0 L10 5 L0 10 z" />
				</marker>
			</defs>
		</svg>
	);
}
