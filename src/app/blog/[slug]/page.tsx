import Image from 'next/image';
import Link from 'next/link';
import { notFound } from 'next/navigation';

import PageShell from '@/components/pages/PageShell';
import { getPostBySlug, getPostImage, formatPostDate } from '@/lib/posts';
import { radiusClass } from '@/lib/style';
import { getButtonClass } from '@/lib/uiStyles';

export const revalidate = 300;

export default async function BlogPostPage({ params }: { params: { slug: string } }) {
  const post = await getPostBySlug(params.slug);
  if (!post) notFound();

  return (
    <PageShell>
      <article>
        <section className="section bg-[var(--soft)]">
          <div className="container max-w-4xl">
            <Link href="/blog" className={getButtonClass({ tone: 'secondary' })}>
              ← Wróć do bloga
            </Link>
            {post.created_at && <p className="mt-8 text-sm font-bold opacity-55">{formatPostDate(post.created_at)}</p>}
            <h1 className="mt-3 text-5xl font-black tracking-[-.05em] md:text-6xl">
              {post.title}
            </h1>
            {post.excerpt && <p className="mt-5 text-xl leading-8 opacity-75">{post.excerpt}</p>}
          </div>
        </section>

        <section className="section bg-white">
          <div className="container max-w-4xl">
            <div className={`${radiusClass()} card overflow-hidden`}>
              <div className="relative aspect-[16/9] bg-[var(--secondary)]">
                <Image
                  src={getPostImage(post)}
                  alt={post.title}
                  fill
                  priority
                  className="object-cover"
                  sizes="(min-width: 1024px) 900px, 100vw"
                />
              </div>
              <div className="prose-lite p-7 md:p-10">
                {(post.content ?? '').split('\n').filter(Boolean).map((paragraph, index) => (
                  <p key={index} className="mb-5 leading-8 opacity-80">
                    {paragraph}
                  </p>
                ))}
              </div>
            </div>
          </div>
        </section>
      </article>
    </PageShell>
  );
}
