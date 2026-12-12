import { useId, useLayoutEffect, useRef, useState } from 'react';
import type { PointerEvent, WheelEvent } from 'react';
import type { GalleryEvent } from '../data.ts';

export default function GalleryCarousel({
    event,
    onOpen,
}: {
    event: GalleryEvent;
    onOpen: (photo: number) => void;
}) {
    const [active, setActive] = useState(0);
    const headingId = useId();
    const activeCard = useRef<HTMLButtonElement>(null);
    const focusActive = useRef(false);
    const gesture = useRef<{ id: number; x: number; y: number } | null>(null);
    const dragged = useRef(false);
    const wheel = useRef({ distance: 0, lastInput: 0, lastStep: 0 });
    const count = event.photos.length;
    const wrap = (index: number) => (index + count) % count;
    const advance = (direction: number) => setActive((index) => wrap(index + direction));
    const visibleCount = Math.min(count, 5);
    const visible = Array.from({ length: visibleCount }, (_, index) => {
        const offset = index - Math.floor((visibleCount - 1) / 2);
        return { offset, index: wrap(active + offset) };
    });

    useLayoutEffect(() => {
        if (!focusActive.current) return;
        focusActive.current = false;
        activeCard.current?.focus({ preventScroll: true });
    }, [active]);

    const startDrag = (e: PointerEvent<HTMLDivElement>) => {
        if (!e.isPrimary || e.button !== 0 || count < 2) return;
        dragged.current = false;
        gesture.current = { id: e.pointerId, x: e.clientX, y: e.clientY };
    };

    const endDrag = (e: PointerEvent<HTMLDivElement>) => {
        const start = gesture.current;
        if (start?.id !== e.pointerId) return;
        gesture.current = null;
        const dx = e.clientX - start.x;
        const dy = e.clientY - start.y;
        if (Math.abs(dx) < 35 || Math.abs(dx) <= Math.abs(dy)) return;
        dragged.current = true;
        advance(dx < 0 ? 1 : -1);
    };

    const scroll = (e: WheelEvent<HTMLDivElement>) => {
        if (count < 2 || e.ctrlKey || Math.abs(e.deltaX) <= Math.abs(e.deltaY)) return;
        const now = performance.now();
        const input = wheel.current;
        if (now - input.lastInput > 140) input.distance = 0;
        input.lastInput = now;
        if (now - input.lastStep < 260) return;
        input.distance += e.deltaX * (e.deltaMode === 0 ? 1 : 16);
        if (Math.abs(input.distance) < 36) return;
        advance(input.distance > 0 ? 1 : -1);
        input.distance = 0;
        input.lastStep = now;
    };

    return (
        <div role="group" aria-roledescription="carousel" aria-labelledby={headingId}
            onKeyDown={(e) => {
                if (count < 2 || e.altKey || e.ctrlKey || e.metaKey || e.shiftKey) return;
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                e.preventDefault();
                focusActive.current = e.target === activeCard.current;
                advance(e.key === 'ArrowRight' ? 1 : -1);
            }}>
            <div className="flex flex-wrap items-end justify-between gap-x-5 gap-y-2 border-t border-line pt-5">
                <h3 id={headingId} className="font-serif text-[clamp(2.5rem,6vw,6rem)] leading-none">
                    {event.event || 'Past events'}
                </h3>
                {event.date && <span className="font-mono text-xs text-muted">{event.date}</span>}
            </div>
            <div className="gallery-stage" onPointerDown={startDrag} onPointerUp={endDrag}
                onPointerCancel={() => { gesture.current = null; }}
                onPointerLeave={() => { gesture.current = null; }}
                onWheel={scroll}
                onClickCapture={(e) => {
                    if (!dragged.current || e.detail === 0) return;
                    dragged.current = false;
                    e.stopPropagation();
                }}>
                {visible.map(({ offset, index }) => {
                    const photo = event.photos[index];
                    return (
                        <button key={index} type="button" className="gallery-card" data-offset={offset}
                            ref={offset === 0 ? activeCard : undefined} tabIndex={offset === 0 ? 0 : -1}
                            aria-hidden={Math.abs(offset) === 2 || undefined}
                            aria-haspopup={offset === 0 ? 'dialog' : undefined}
                            aria-label={offset === 0
                                ? `Open photo ${index + 1}${photo.alt ? `: ${photo.alt}` : ''}`
                                : `Show photo ${index + 1}`}
                            onClick={() => {
                                if (offset === 0) {
                                    onOpen(index);
                                } else {
                                    focusActive.current = true;
                                    advance(offset);
                                }
                            }}>
                            {Math.abs(offset) < 2 && <img src={photo.preview ?? photo.src}
                                srcSet={photo.previewSmall && photo.preview ? `${photo.previewSmall} 480w, ${photo.preview} 840w` : undefined}
                                sizes="(max-width: 640px) 70vw, min(58vw, 760px)"
                                alt={photo.alt} width={840} height={630} loading="lazy" decoding="async" draggable={false} />}
                        </button>
                    );
                })}
            </div>
            <div className="flex items-center justify-between gap-4 border-b border-line pb-4">
                <p className="font-mono text-xs tracking-wider text-soft" aria-live="polite" aria-atomic="true">
                    <span className="sr-only">Photo </span>{active + 1} / {count}
                </p>
                {count > 1 && (
                    <div className="flex gap-2">
                        <button type="button" onClick={() => advance(-1)} aria-label="Previous photo" className="gallery-arrow">←</button>
                        <button type="button" onClick={() => advance(1)} aria-label="Next photo" className="gallery-arrow">→</button>
                    </div>
                )}
            </div>
        </div>
    );
}
