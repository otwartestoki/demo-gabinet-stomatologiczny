import Image from 'next/image';
import Link from 'next/link';

import PageShell from '@/components/pages/PageShell';
import { site } from '@/config/site';
import { getPostHref, getPostImage, getPosts, formatPostDate } from '@/lib/posts';
import { radiusClass } from '@/lib/style';
import { getButtonClass } from '@/lib/uiStyles';

export const revalidate = 300;

export default async function BlogPage() {
  const config = (site.blog ?? {}) as any;
  const posts = await getPosts();

  return (
    <PageShell>
      <section className="section bg-[var(--soft)]">
        <div className="container">
          <p className="text-sm font-black uppercase tracking-[.2em]" style={{ color: site.colors.primary }}>
            Blog
          </p>
          <h1 className="mt-3 text-5xl font-black tracking-[-.05em] md:text-6xl">
            {config.pageTitle ?? 'Blog'}
          </h1>
          <p className="mt-5 max-w-3xl text-lg leading-8 opacity-75">
            {config.pageDescription ?? 'Wszystkie opublikowane wpisy.'}
          </p>
        </div>
      </section>

      <section className="section bg-white">
        <div className="container">
          {posts.length === 0 ? (
            <div className={`${radiusClass()} card p-7`}>
              <h2 className="text-3xl font-black">{config.emptyTitle ?? 'Brak wpisów'}</h2>
              <p className="mt-3 leading-7 opacity-70">
                {config.emptyDescription ?? 'Dodaj wpisy w Supabase i ustaw poprawny site_slug.'}
              </p>
            </div>
          ) : (
            <div className="grid gap-6 md:grid-cols-3">
              {posts.map((post) => (
                <article key={post.id} className={`${radiusClass()} card h-full overflow-hidden`}>
                  {config.showImages !== false && (
                    <div className="relative aspect-[16/10] bg-[var(--secondary)]">
                      <Image
                        src={getPostImage(post)}
                        alt={post.title}
                        fill
                        className="object-cover"
                        sizes="(min-width: 768px) 33vw, 100vw"
                      />
                    </div>
                  )}
                  <div className="p-6">
                    {post.created_at && <p className="text-sm font-bold opacity-55">{formatPostDate(post.created_at)}</p>}
                    <h2 className="mt-2 text-2xl font-black leading-tight">{post.title}</h2>
                    {post.excerpt && <p className="mt-3 leading-7 opacity-70">{post.excerpt}</p>}
                    <Link href={getPostHref(post)} className={getButtonClass({ tone: 'primary', className: 'mt-5' })}>
                      Czytaj wpis
                    </Link>
                  </div>
                </article>
              ))}
            </div>
          )}
        </div>
      </section>
    </PageShell>
  );
}
