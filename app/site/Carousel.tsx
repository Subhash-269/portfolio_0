'use client';

import { useEffect, useRef, useState, type ReactNode } from 'react';

// Swipeable slides for a project: native scroll-snap, so touch and trackpad
// swipes work on their own; the arrows and dots are for mouse and keyboard.
// Clicking a slide opens the same set full screen, still swipeable.
function Track({
	slides,
	label,
	start = 0,
	onOpen,
}: {
	slides: ReactNode[];
	label: string;
	start?: number;
	onOpen?: (i: number) => void;
}) {
	const track = useRef<HTMLDivElement>(null);
	const downX = useRef(0);
	const [at, setAt] = useState(start);

	useEffect(() => {
		const el = track.current;
		if (el && start) el.scrollLeft = start * el.clientWidth;
	}, [start]);

	function go(i: number) {
		const el = track.current;
		if (!el) return;
		const n = Math.max(0, Math.min(slides.length - 1, i));
		el.scrollTo({ left: n * el.clientWidth, behavior: 'smooth' });
		setAt(n);
	}

	function onScroll() {
		const el = track.current;
		if (!el) return;
		const n = Math.round(el.scrollLeft / el.clientWidth);
		if (n !== at) setAt(n);
	}

	return (
		<div className="car" role="group" aria-roledescription="carousel" aria-label={label}>
			<div
				className="car-track"
				ref={track}
				onScroll={onScroll}
				tabIndex={0}
				onKeyDown={(e) => {
					if (e.key === 'ArrowRight') { e.preventDefault(); go(at + 1); }
					if (e.key === 'ArrowLeft') { e.preventDefault(); go(at - 1); }
				}}
				onPointerDown={(e) => { downX.current = e.clientX; }}
				onClick={(e) => {
					// ignore the click that ends a swipe
					if (onOpen && Math.abs(e.clientX - downX.current) < 8) onOpen(at);
				}}
			>
				{slides.map((s, i) => (
					<div
						className={onOpen ? 'car-slide car-zoom' : 'car-slide'}
						key={i}
						aria-hidden={i !== at}
						aria-roledescription="slide"
						aria-label={`${i + 1} of ${slides.length}`}
					>
						{s}
					</div>
				))}
			</div>

			{slides.length > 1 && (
				<>
					<button type="button" className="car-arrow car-prev" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous">
						‹
					</button>
					<button type="button" className="car-arrow car-next" onClick={() => go(at + 1)} disabled={at === slides.length - 1} aria-label="Next">
						›
					</button>
					<div className="car-dots">
						{slides.map((_, i) => (
							<button
								type="button"
								key={i}
								onClick={(e) => { e.stopPropagation(); go(i); }}
								aria-current={i === at}
								aria-label={`Go to slide ${i + 1}`}
							/>
						))}
					</div>
				</>
			)}
		</div>
	);
}

export default function Carousel({ slides, label }: { slides: ReactNode[]; label: string }) {
	const [open, setOpen] = useState<number | null>(null);

	useEffect(() => {
		if (open === null) return;
		const prev = document.body.style.overflow;
		document.body.style.overflow = 'hidden';
		const onKey = (e: KeyboardEvent) => { if (e.key === 'Escape') setOpen(null); };
		window.addEventListener('keydown', onKey);
		return () => { document.body.style.overflow = prev; window.removeEventListener('keydown', onKey); };
	}, [open]);

	return (
		<>
			<Track slides={slides} label={label} onOpen={(i) => setOpen(i)} />
			{open !== null && (
				<div className="lb" role="dialog" aria-modal="true" aria-label={label} onClick={() => setOpen(null)}>
					<button type="button" className="lb-close" onClick={() => setOpen(null)} aria-label="Close">
						×
					</button>
					<div className="lb-in" onClick={(e) => e.stopPropagation()}>
						<Track slides={slides} label={label} start={open} />
					</div>
				</div>
			)}
		</>
	);
}
