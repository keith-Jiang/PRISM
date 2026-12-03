'use client';

/* eslint-disable @next/next/no-img-element -- Content-driven figures use their intrinsic dimensions. */

import { useEffect, useRef, useState } from 'react';
import { XMarkIcon } from '@heroicons/react/24/outline';

interface PublicationFigureGalleryProps {
    figures: string[];
    title: string;
}

export default function PublicationFigureGallery({ figures, title }: PublicationFigureGalleryProps) {
    const dialogRef = useRef<HTMLDialogElement>(null);
    const [selectedFigure, setSelectedFigure] = useState<number | null>(null);

    useEffect(() => {
        if (selectedFigure === null) return;

        const dialog = dialogRef.current;
        if (dialog && !dialog.open) dialog.showModal();

        const previousOverflow = document.body.style.overflow;
        document.body.style.overflow = 'hidden';
        return () => {
            document.body.style.overflow = previousOverflow;
        };
    }, [selectedFigure]);

    const closeDialog = () => dialogRef.current?.close();

    return (
        <>
            <div className={figures.length > 1 ? 'grid gap-4 md:grid-cols-2' : 'grid grid-cols-1 gap-4'}>
                {figures.map((figure, index) => (
                    <button
                        type="button"
                        key={`${figure}-${index}`}
                        onClick={() => setSelectedFigure(index)}
                        aria-label={`Enlarge figure ${index + 1} of ${title}`}
                        className="group block w-full cursor-zoom-in overflow-hidden rounded-lg border border-neutral-200 bg-white p-2 focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 dark:border-neutral-700 dark:bg-neutral-900"
                    >
                        <img
                            src={figure}
                            alt={`${title} figure ${index + 1}`}
                            loading="lazy"
                            decoding="async"
                            className="h-auto w-full transition-transform duration-200 group-hover:scale-[1.01]"
                        />
                    </button>
                ))}
            </div>

            <dialog
                ref={dialogRef}
                onClose={() => setSelectedFigure(null)}
                onClick={(event) => {
                    if (event.target === event.currentTarget) closeDialog();
                }}
                aria-label={selectedFigure === null ? title : `${title} figure ${selectedFigure + 1}`}
                className="m-auto max-h-[92vh] w-[min(96vw,1400px)] overflow-auto rounded-xl border-0 bg-white p-0 shadow-2xl backdrop:bg-neutral-950/75 backdrop:backdrop-blur-sm dark:bg-neutral-900"
            >
                {selectedFigure !== null && (
                    <div className="relative">
                        <button
                            type="button"
                            onClick={closeDialog}
                            aria-label="Close enlarged figure"
                            className="absolute right-3 top-3 z-10 rounded-full bg-white/90 p-2 text-neutral-600 shadow-sm transition-colors hover:text-accent focus:outline-none focus-visible:ring-2 focus-visible:ring-accent/50 dark:bg-neutral-800/90 dark:text-neutral-300"
                        >
                            <XMarkIcon className="h-5 w-5" />
                        </button>
                        <img
                            src={figures[selectedFigure]}
                            alt={`${title} enlarged figure ${selectedFigure + 1}`}
                            decoding="async"
                            className="block h-auto w-full"
                        />
                    </div>
                )}
            </dialog>
        </>
    );
}
