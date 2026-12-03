import type { Publication } from '@/types/publication';

function getDateValue(publication: Publication): number {
    const month = Number.parseInt(publication.month || '1', 10) || 1;
    return publication.year * 12 + month;
}

export function comparePublications(a: Publication, b: Publication): number {
    const orderDifference = (a.sortOrder ?? Number.MAX_SAFE_INTEGER) - (b.sortOrder ?? Number.MAX_SAFE_INTEGER);
    if (orderDifference !== 0) return orderDifference;

    return getDateValue(b) - getDateValue(a);
}
