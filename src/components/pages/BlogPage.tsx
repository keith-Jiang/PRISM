'use client';

import { useMemo, useState } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import Link from 'next/link';
import { CalendarIcon, FunnelIcon, MagnifyingGlassIcon, TagIcon, XMarkIcon } from '@heroicons/react/24/outline';
import { BlogPageConfig } from '@/types/page';
import { useLocaleStore } from '@/lib/stores/localeStore';
import { filterBlogPosts, getBlogYears } from '@/lib/blogFilters';
import { cn } from '@/lib/utils';

export default function BlogPage({ config }: { config: BlogPageConfig }) {
    const locale = useLocaleStore((state) => state.locale);
    const isChinese = locale === 'zh';
    const [query, setQuery] = useState('');
    const [activeYear, setActiveYear] = useState('all');
    const [activeTag, setActiveTag] = useState('all');
    const [showFilters, setShowFilters] = useState(false);
    const posts = useMemo(() => [...config.posts].sort((a, b) => b.date.localeCompare(a.date)), [config.posts]);
    const years = useMemo(() => getBlogYears(posts), [posts]);
    const tags = useMemo(() => Array.from(new Set(posts.flatMap((post) => post.tags || []))).sort(), [posts]);

    const filteredPosts = useMemo(
        () => filterBlogPosts(posts, query, activeYear, activeTag),
        [posts, query, activeYear, activeTag]
    );

    return (
        <motion.div initial={{ opacity: 0, y: 16 }} animate={{ opacity: 1, y: 0 }} transition={{ duration: 0.45 }}>
            <header className="mb-8">
                <h1 className="text-4xl sm:text-5xl font-serif font-bold text-primary mb-4 tracking-tight">
                    {config.title}
                </h1>
                {config.description && (
                    <p className="text-lg text-neutral-600 dark:text-neutral-400 max-w-2xl leading-relaxed">
                        {config.description}
                    </p>
                )}
            </header>

            <div className="mb-7 space-y-4">
                <div className="flex flex-col sm:flex-row gap-4">
                    <div className="relative flex-grow">
                        <MagnifyingGlassIcon className="absolute left-4 top-1/2 -translate-y-1/2 h-5 w-5 text-neutral-400" />
                        <input
                            type="text"
                            value={query}
                            onChange={(event) => setQuery(event.target.value)}
                            placeholder={isChinese ? '搜索博客...' : 'Search blogs...'}
                            aria-label={isChinese ? '搜索博客' : 'Search blogs'}
                            className="w-full rounded-xl border border-neutral-200 dark:border-neutral-800 bg-white dark:bg-neutral-900 py-3 pl-12 pr-11 text-sm text-primary outline-none focus:border-accent focus:ring-2 focus:ring-accent/10 transition-all"
                        />
                        {query && (
                            <button
                                type="button"
                                onClick={() => setQuery('')}
                                aria-label={isChinese ? '清空搜索' : 'Clear search'}
                                className="absolute right-3 top-1/2 -translate-y-1/2 p-1 text-neutral-400 hover:text-primary"
                            >
                                <XMarkIcon className="h-4 w-4" />
                            </button>
                        )}
                    </div>
                    <button
                        type="button"
                        onClick={() => setShowFilters(!showFilters)}
                        aria-expanded={showFilters}
                        aria-controls="blog-filters"
                        className={cn(
                            "flex items-center justify-center px-4 py-3 rounded-xl border text-sm transition-colors",
                            showFilters
                                ? "bg-accent text-white border-accent"
                                : "bg-white dark:bg-neutral-900 border-neutral-200 dark:border-neutral-800 text-neutral-600 hover:border-accent hover:text-accent"
                        )}
                    >
                        <FunnelIcon className="h-5 w-5 mr-2" />
                        {isChinese ? '筛选' : 'Filters'}
                    </button>
                </div>

                <AnimatePresence initial={false}>
                    {showFilters && (
                        <motion.div
                            id="blog-filters"
                            initial={{ opacity: 0, height: 0 }}
                            animate={{ opacity: 1, height: 'auto' }}
                            exit={{ opacity: 0, height: 0 }}
                            className="overflow-hidden"
                        >
                            <div className="flex flex-wrap gap-6 py-1">
                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center">
                                        <CalendarIcon className="h-4 w-4 mr-1" /> {isChinese ? '年份' : 'Year'}
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setActiveYear('all')}
                                            className={cn(
                                                "rounded-full px-3 py-1.5 text-xs font-mono transition-colors",
                                                activeYear === 'all'
                                                    ? "bg-accent text-white"
                                                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-primary"
                                            )}
                                        >
                                            {isChinese ? '全部' : 'All'}
                                        </button>
                                        {years.map((year) => (
                                            <button
                                                type="button"
                                                key={year}
                                                onClick={() => setActiveYear(year)}
                                                className={cn(
                                                    "rounded-full px-3 py-1.5 text-xs font-mono transition-colors",
                                                    activeYear === year
                                                        ? "bg-accent text-white"
                                                        : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-primary"
                                                )}
                                            >
                                                {year}
                                            </button>
                                        ))}
                                    </div>
                                </div>

                                <div className="space-y-2">
                                    <label className="text-sm font-medium text-neutral-700 dark:text-neutral-300 flex items-center">
                                        <TagIcon className="h-4 w-4 mr-1" /> {isChinese ? '标签' : 'Tags'}
                                    </label>
                                    <div className="flex flex-wrap gap-2">
                                        <button
                                            type="button"
                                            onClick={() => setActiveTag('all')}
                                            className={cn(
                                                "rounded-full px-3 py-1.5 text-xs font-mono transition-colors",
                                                activeTag === 'all'
                                                    ? "bg-accent text-white"
                                                    : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-primary"
                                            )}
                                        >
                                            {isChinese ? '全部' : 'All'}
                                        </button>
                                        {tags.map((tag) => (
                                            <button
                                                type="button"
                                                key={tag}
                                                onClick={() => setActiveTag(tag)}
                                                className={cn(
                                                    "rounded-full px-3 py-1.5 text-xs font-mono transition-colors",
                                                    activeTag === tag
                                                        ? "bg-accent text-white"
                                                        : "bg-neutral-100 dark:bg-neutral-800 text-neutral-600 dark:text-neutral-400 hover:text-primary"
                                                )}
                                            >
                                                {tag}
                                            </button>
                                        ))}
                                    </div>
                                </div>
                            </div>
                        </motion.div>
                    )}
                </AnimatePresence>
            </div>

            <div>
                <p className="pb-3 text-xs font-mono text-neutral-500">
                    {isChinese ? `${filteredPosts.length} 篇博客` : `${filteredPosts.length} ${filteredPosts.length === 1 ? 'post' : 'posts'}`}
                    {activeYear !== 'all' && ` · ${activeYear}`}
                    {activeTag !== 'all' && ` · ${activeTag}`}
                </p>
                <div className="border-t border-neutral-200 dark:border-neutral-800">
                    {filteredPosts.map((post, index) => (
                        <Link
                            key={post.id}
                            href={`/blogs/${post.id}`}
                            className="group grid grid-cols-[2rem_minmax(0,1fr)] sm:grid-cols-[3rem_minmax(0,1fr)] gap-3 sm:gap-5 py-7 border-b border-neutral-200 dark:border-neutral-800"
                        >
                            <span className="font-mono text-xs text-neutral-400 pt-2">
                                {String(index + 1).padStart(2, '0')}
                            </span>
                            <div>
                                <h2 className="text-xl sm:text-2xl font-serif font-semibold text-primary leading-snug group-hover:text-accent transition-colors mb-3">
                                    {post.title}
                                </h2>
                                {post.description && (
                                    <p className="text-sm sm:text-base text-neutral-600 dark:text-neutral-400 leading-relaxed mb-4 max-w-2xl">
                                        {post.description}
                                    </p>
                                )}
                            </div>
                        </Link>
                    ))}
                </div>

                {filteredPosts.length === 0 && (
                    <div className="py-12 text-center">
                        <p className="text-neutral-500 mb-3">{isChinese ? '没有找到匹配的博客。' : 'No matching posts found.'}</p>
                        <button
                            type="button"
                            onClick={() => { setQuery(''); setActiveYear('all'); setActiveTag('all'); }}
                            className="text-sm text-accent hover:underline"
                        >
                            {isChinese ? '清除筛选' : 'Clear filters'}
                        </button>
                    </div>
                )}
            </div>
        </motion.div>
    );
}
