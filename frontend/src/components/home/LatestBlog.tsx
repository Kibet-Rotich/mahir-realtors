'use client';

import Link from 'next/link';
import { useBlogPosts } from '@/hooks/useBlogPosts';
import BlogCard from '@/components/ui/BlogCard';

export default function LatestBlog() {
  const { data } = useBlogPosts({ page: 1, pageSize: 3 });

  if (!data?.items?.length) return null;

  return (
    <section className="py-16 bg-gray-50">
      <div className="max-w-7xl mx-auto px-4">
        <div className="flex items-center justify-between mb-8">
          <div>
            <h2 className="text-2xl md:text-3xl font-bold text-gray-900">Market Insights &amp; Tips</h2>
            <p className="text-gray-500 mt-1">Stay informed about Kenya&apos;s property market</p>
          </div>
          <Link
            href="/blog"
            className="hidden sm:inline-flex items-center px-5 py-2 border border-primary-600 text-primary-600 hover:bg-primary-600 hover:text-white text-sm font-medium rounded-lg transition-colors"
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
            className="inline-flex items-center px-6 py-2.5 bg-primary-600 hover:bg-primary-700 text-white font-medium rounded-lg transition-colors"
          >
            Read More Articles
          </Link>
        </div>
      </div>
    </section>
  );
}
