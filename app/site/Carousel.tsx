'use client';

import { useRef, useState, type ReactNode } from 'react';

// Swipeable slides for a project: native scroll-snap, so touch and trackpad
// swipes work on their own; the arrows and dots are for mouse and keyboard.
export default function Carousel({ slides, label }: { slides: ReactNode[]; label: string }) {
	const track = useRef<HTMLDivElement>(null);
	const [at, setAt] = useState(0);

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
			>
				{slides.map((s, i) => (
					<div
						className="car-slide"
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
				<div className="car-bar">
					<button type="button" className="car-arrow" onClick={() => go(at - 1)} disabled={at === 0} aria-label="Previous">
						‹
					</button>
					<div className="car-dots">
						{slides.map((_, i) => (
							<button
								type="button"
								key={i}
								onClick={() => go(i)}
								aria-current={i === at}
								aria-label={`Go to slide ${i + 1}`}
							/>
						))}
					</div>
					<button type="button" className="car-arrow" onClick={() => go(at + 1)} disabled={at === slides.length - 1} aria-label="Next">
						›
					</button>
				</div>
			)}
		</div>
	);
}
