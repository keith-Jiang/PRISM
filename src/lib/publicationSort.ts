import type { Publication } from '@/types/publication';

const venueRanks: Array<[number, RegExp]> = [
    [6, /\bICLR\b|International Conference on Learning Representations/i],
    [5, /\b(?:NeurIPS|NIPS)\b|Neural Information Processing Systems/i],
    [4, /\bICML\b|International Conference on Machine Learning/i],
    [3, /\bACL\b|Association for Computational Linguistics/i],
    [2, /\bAAAI\b|Association for the Advancement of Artificial Intelligence/i],
];

function getVenueRank(publication: Publication): number {
    const venue = publication.conference || publication.journal || '';
    const matchedRank = venueRanks.find(([, pattern]) => pattern.test(venue));
    if (matchedRank) return matchedRank[0];
    if (!venue || /\barXiv\b/i.test(venue)) return 0;
    return 1;
}

function getDateValue(publication: Publication): number {
    const month = Number.parseInt(publication.month || '1', 10) || 1;
    return publication.year * 12 + month;
}

export function comparePublications(a: Publication, b: Publication): number {
    const citationDifference = (b.citations ?? 0) - (a.citations ?? 0);
    if (citationDifference !== 0) return citationDifference;

    const venueDifference = getVenueRank(b) - getVenueRank(a);
    if (venueDifference !== 0) return venueDifference;

    return getDateValue(b) - getDateValue(a);
}
