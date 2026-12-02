import type { Publication } from '@/types/publication';

export function parsePublicationTagList(value?: string): string[] {
    return value?.split(',').map((tag) => tag.trim()).filter(Boolean) || [];
}

export function getPublicationTags(publications: Publication[]): string[] {
    return Array.from(new Set(publications.flatMap((pub) => pub.tags))).sort();
}

export function filterPublications(
    publications: Publication[],
    searchQuery: string,
    selectedYear: number | 'all',
    selectedType: string | 'all',
    selectedTag: string | 'all'
): Publication[] {
    const keyword = searchQuery.trim().toLowerCase();

    return publications.filter((pub) => {
        const searchableValues = [
            pub.title,
            ...pub.authors.map((author) => author.name),
            pub.journal,
            pub.conference,
            ...pub.tags,
        ];
        const matchesSearch = !keyword || searchableValues.some((value) => value?.toLowerCase().includes(keyword));
        const matchesYear = selectedYear === 'all' || pub.year === selectedYear;
        const matchesType = selectedType === 'all' || pub.type === selectedType;
        const matchesTag = selectedTag === 'all' || pub.tags.includes(selectedTag);

        return matchesSearch && matchesYear && matchesType && matchesTag;
    });
}
