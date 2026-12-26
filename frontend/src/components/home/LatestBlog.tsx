'use client';

import Link from 'next/link';
import { useBlogPosts } from '@/hooks/useBlogPosts';
import BlogCard from '@/components/ui/BlogCard';

export default function LatestBlog() {
  const { data } = useBlogPosts({ page: 1, pageSize: 3 });

  if (!data?.items?.length) return null;

  return (
    <section className="py-16 bg-warm-gradient">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Market Insights &amp; Tips</h2>
            <p className="text-warm-600 mt-1">Stay informed about Kenya&apos;s property market</p>
            <div className="divider-gold mt-3" />
          </div>
          <Link
            href="/blog"
            className="hidden sm:inline-flex btn-secondary text-sm"
          >
            Read More Articles
          </Link>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
          {data.items.map((post) => (
            <BlogCard key={post.id} post={post} />
          ))}
        </div>

        <div className="text-center mt-8 sm:hidden">
          <Link
            href="/blog"
            className="btn-primary inline-flex"
          >
            Read More Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
