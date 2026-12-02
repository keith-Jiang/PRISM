'use client';

import { useEffect, useState } from 'react';
import { StarIcon } from '@heroicons/react/24/outline';

const starFormatter = new Intl.NumberFormat('en', {
    notation: 'compact',
    maximumFractionDigits: 1,
});

export default function GitHubStars({ repo, initialStars }: { repo: string; initialStars?: number }) {
    const [stars, setStars] = useState<number | null>(initialStars ?? null);

    useEffect(() => {
        const controller = new AbortController();

        async function loadStars() {
            try {
                const response = await fetch(`https://api.github.com/repos/${repo}`, {
                    signal: controller.signal,
                    headers: { Accept: 'application/vnd.github+json' },
                });
                if (!response.ok) return;

                const data = await response.json() as { stargazers_count?: number };
                if (typeof data.stargazers_count === 'number' && !controller.signal.aborted) {
                    setStars(data.stargazers_count);
                }
            } catch {
                return;
            }
        }

        void loadStars();
        return () => controller.abort();
    }, [repo]);

    if (stars === null) return null;

    return (
        <span
            className="inline-flex items-center gap-1 text-xs font-mono text-neutral-500"
            aria-label={`${stars} GitHub stars`}
        >
            <StarIcon className="h-4 w-4 text-accent" />
            {starFormatter.format(stars)}
        </span>
    );
}
