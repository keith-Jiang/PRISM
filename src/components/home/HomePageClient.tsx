'use client';

import Profile from '@/components/home/Profile';
import About from '@/components/home/About';
import SelectedPublications from '@/components/home/SelectedPublications';
import News, { NewsItem } from '@/components/home/News';
import BlogsPreview from '@/components/home/BlogsPreview';
import SelectedProjects from '@/components/home/SelectedProjects';
import type { SiteConfig } from '@/lib/config';
import { Publication } from '@/types/publication';
import { BlogPost, CardItem } from '@/types/page';
import { useLocaleStore } from '@/lib/stores/localeStore';

interface SectionConfig {
  id: string;
  type: 'markdown' | 'publications' | 'projects' | 'list' | 'notes';
  title?: string;
  source?: string;
  filter?: string;
  limit?: number;
  content?: string;
  publications?: Publication[];
  projects?: CardItem[];
  items?: NewsItem[];
  posts?: BlogPost[];
}

export interface HomePageLocaleData {
  author: SiteConfig['author'];
  social: SiteConfig['social'];
  features: SiteConfig['features'];
  researchInterests?: string[];
  sections: SectionConfig[];
}

interface HomePageClientProps {
  dataByLocale: Record<string, HomePageLocaleData>;
  defaultLocale: string;
}

export default function HomePageClient({ dataByLocale, defaultLocale }: HomePageClientProps) {
  const locale = useLocaleStore((state) => state.locale);
  const fallback = dataByLocale[defaultLocale] || Object.values(dataByLocale)[0];
  const data = dataByLocale[locale] || fallback;

  if (!data) {
    return null;
  }

  return (
    <div className="max-w-6xl mx-auto px-4 sm:px-6 lg:px-8 py-8 bg-background min-h-screen">
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-12">
        <div className="lg:col-span-1">
          <Profile
            author={data.author}
            social={data.social}
            features={data.features}
            researchInterests={data.researchInterests}
          />
        </div>

        <div className="lg:col-span-2 space-y-8">
          <section id="about" className="scroll-mt-24 space-y-8">
            {data.sections.map((section) => {
              switch (section.type) {
                case 'markdown':
                  return (
                    <About
                      key={section.id}
                      content={section.content || ''}
                      title={section.title}
                    />
                  );
                case 'publications':
                  return (
                    <SelectedPublications
                      key={section.id}
                      publications={section.publications || []}
                      title={section.title}
                    />
                  );
                case 'projects':
                  return (
                    <SelectedProjects
                      key={section.id}
                      projects={section.projects || []}
                      title={section.title}
                    />
                  );
                case 'notes':
                  return (
                    <BlogsPreview
                      key={section.id}
                      posts={section.posts || []}
                      title={section.title}
                    />
                  );
                case 'list':
                  return (
                    <News
                      key={section.id}
                      items={section.items || []}
                      title={section.title}
                    />
                  );
                default:
                  return null;
              }
            })}
          </section>
        </div>
      </div>
    </div>
  );
}
