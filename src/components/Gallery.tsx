import { useCallback, useEffect, useRef, useState } from 'react';
import { createPortal } from 'react-dom';
import { gallery } from '../data.ts';
import GalleryCarousel from './GalleryCarousel.tsx';
import './Gallery.css';

const events = gallery.filter((event) => event.photos.length > 0);

function LightboxImage({ src, alt }: { src: string; alt: string }) {
    const [status, setStatus] = useState<'loading' | 'ready' | 'error'>('loading');
    const checkCachedImage = useCallback((img: HTMLImageElement | null) => {
        if (img?.complete) setStatus(img.naturalWidth > 0 ? 'ready' : 'error');
    }, []);

    return (
        <div className="relative flex min-h-24 min-w-48 items-center justify-center">
            <img ref={checkCachedImage} src={src} alt={alt} decoding="async"
                onLoad={() => setStatus('ready')} onError={() => setStatus('error')}
                className="max-h-[72dvh] max-w-[92vw] rounded-md object-contain motion-safe:animate-lb-pop"
                style={{ visibility: status === 'ready' ? 'visible' : 'hidden' }} />
            {status !== 'ready' && (
                <div role="status" className="absolute inset-0 grid place-items-center font-mono text-xs text-soft">
                    {status === 'loading' ? 'Loading photo…' : 'Could not load photo'}
                </div>
            )}
        </div>
    );
}

function Lightbox({
    eventIndex,
    firstPhoto,
    onClose,
}: {
    eventIndex: number;
    firstPhoto: number;
    onClose: () => void;
}) {
    const dialog = useRef<HTMLDialogElement>(null);
    const [index, setIndex] = useState(firstPhoto);
    const event = events[eventIndex];
    const count = event.photos.length;
    const photo = event.photos[index];
    const step = (direction: number) => setIndex((current) => (current + direction + count) % count);

    useEffect(() => {
        dialog.current?.showModal();
    }, []);

    return createPortal(
        <dialog ref={dialog} className="gallery-lightbox" aria-label={event.event || 'Gallery photo'}
            onClose={onClose}
            onKeyDown={(e) => {
                if (e.key !== 'ArrowLeft' && e.key !== 'ArrowRight') return;
                e.preventDefault();
                step(e.key === 'ArrowRight' ? 1 : -1);
            }}>
            <div className="flex h-full w-full flex-col items-center justify-center gap-4 p-[4vw]"
                onClick={(e) => { if (e.target === e.currentTarget) dialog.current?.close(); }}>
                <button type="button" autoFocus onClick={() => dialog.current?.close()} aria-label="Close photo"
                    className="gallery-arrow absolute top-4 right-4 text-xl">×</button>
                <LightboxImage key={index} src={photo.src} alt={photo.alt || `Event photo ${index + 1}`} />
                <div className="flex max-w-full items-center gap-4 font-mono text-xs text-soft">
                    {count > 1 && <button type="button" onClick={() => step(-1)} aria-label="Previous photo" className="gallery-arrow shrink-0">←</button>}
                    <p aria-live="polite" aria-atomic="true" className="text-center">
                        {photo.alt && <span className="block">{photo.alt}</span>}
                        <span className="sr-only">Photo </span>{index + 1} / {count}
                        {event.date && <span className="block text-muted">{event.date}</span>}
                    </p>
                    {count > 1 && <button type="button" onClick={() => step(1)} aria-label="Next photo" className="gallery-arrow shrink-0">→</button>}
                </div>
            </div>
        </dialog>,
        document.body,
    );
}

export default function Gallery() {
    const [open, setOpen] = useState<{ event: number; photo: number } | null>(null);

    return (
        <section id="gallery" aria-labelledby="gallery-heading" className="px-[4vw] pb-[14vh] pt-[10vh]">
            <h2 id="gallery-heading" className="mb-5 font-mono text-xs tracking-wider text-muted">GALLERY</h2>
            {events.length === 0
                ? <p className="border-t border-line py-[6vh] font-mono text-sm text-muted">No photos to show.</p>
                : <div className="flex flex-col gap-[8vh]">
                    {events.map((event, index) => (
                        <GalleryCarousel key={index} event={event} onOpen={(photo) => setOpen({ event: index, photo })} />
                    ))}
                </div>}
            {open && <Lightbox eventIndex={open.event} firstPhoto={open.photo} onClose={() => setOpen(null)} />}
        </section>
    );
}
