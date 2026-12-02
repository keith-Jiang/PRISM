import type { BlogPost } from '@/types/page';

export function getBlogYears(posts: BlogPost[]): string[] {
    return Array.from(new Set(posts.map((post) => post.date.slice(0, 4)))).sort((a, b) => b.localeCompare(a));
}

export function filterBlogPosts(posts: BlogPost[], query: string, activeYear: string, activeTag: string): BlogPost[] {
    const keyword = query.trim().toLowerCase();

    return posts.filter((post) => {
        const matchesYear = activeYear === 'all' || post.date.slice(0, 4) === activeYear;
        const matchesTag = activeTag === 'all' || post.tags?.includes(activeTag);
        const haystack = [post.title, post.description, post.author, ...(post.tags || [])].join(' ').toLowerCase();
        return matchesYear && matchesTag && (!keyword || haystack.includes(keyword));
    });
}
