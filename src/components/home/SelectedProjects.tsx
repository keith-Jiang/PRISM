'use client';

import { motion } from 'framer-motion';
import Link from 'next/link';
import { CardItem } from '@/types/page';
import { useMessages } from '@/lib/i18n/useMessages';
import GitHubStars from '@/components/ui/GitHubStars';

interface SelectedProjectsProps {
    projects: CardItem[];
    title?: string;
}

export default function SelectedProjects({ projects, title }: SelectedProjectsProps) {
    const messages = useMessages();

    return (
        <motion.section
            initial={{ opacity: 0, y: 20 }}
            animate={{ opacity: 1, y: 0 }}
            transition={{ duration: 0.6, delay: 0.45 }}
        >
            <div className="flex items-center justify-between mb-4">
                <h2 className="text-2xl font-serif font-bold text-primary">{title || messages.home.selectedProjects}</h2>
                <Link href="/projects" prefetch={true} className="text-accent hover:text-accent-dark text-sm font-medium">
                    {messages.home.viewAll} →
                </Link>
            </div>
            <div className="border-t border-neutral-200 dark:border-neutral-800">
                {projects.map((project) => (
                    <article key={project.institution || project.title} className="py-5 border-b border-neutral-200 dark:border-neutral-800">
                        <a
                            href={project.link}
                            target="_blank"
                            rel="noopener noreferrer"
                            className="group block"
                        >
                            <h3 className="font-serif text-lg font-semibold text-primary leading-snug mb-2 group-hover:text-accent transition-colors">
                                {project.institution || project.title}
                            </h3>
                            {project.major && (
                                <p className="text-sm text-neutral-600 dark:text-neutral-400 leading-relaxed mb-2">
                                    {project.major}
                                </p>
                            )}
                            <div className="flex flex-wrap items-center gap-x-3 gap-y-1 text-xs text-neutral-500 font-mono">
                                {project.department && <span>{project.department}</span>}
                                {project.github_repo && (
                                    <GitHubStars repo={project.github_repo} initialStars={project.github_stars} />
                                )}
                                {project.date && <span>· {project.date}</span>}
                            </div>
                        </a>
                    </article>
                ))}
            </div>
        </motion.section>
    );
}
