'use client';

import { useState } from 'react';
import { useBlogPosts } from '@/hooks/useBlogPosts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import BlogCard from '@/components/ui/BlogCard';
import Pagination from '@/components/ui/Pagination';
import EmptyState from '@/components/ui/EmptyState';
import { BLOG_CATEGORIES } from '@/lib/constants';

export default function BlogPage() {
  const [category, setCategory] = useState<string | undefined>();
  const [page, setPage] = useState(1);
  const { data, isLoading } = useBlogPosts({ category, page, pageSize: 9 });

  return (
    <div className="max-w-7xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Blog' }]} />
      <div className="mb-8">
        <h1 className="font-display text-2xl md:text-3xl font-bold text-primary-800">Market Insights &amp; Tips</h1>
        <p className="text-warm-500 mt-1">Stay informed about Kenya&apos;s property market</p>
        <div className="divider-gold mt-3" />
      </div>

      {/* Category filter */}
      <div className="flex flex-wrap gap-2 mb-8">
        <button
          onClick={() => { setCategory(undefined); setPage(1); }}
          className={`px-4 py-1.5 text-sm font-medium rounded-full border transition-colors ${
            !category ? 'bg-primary-600 text-white border-primary-600' : 'border-warm-300 text-warm-600 hover:border-primary-600'
          }`}
        >
          All
        </button>
        {BLOG_CATEGORIES.map((cat) => (
          <button
            key={cat}
            onClick={() => { setCategory(cat); setPage(1); }}
            className={`px-4 py-1.5 text-sm font-medium rounded-full border transition-colors ${
              category === cat ? 'bg-primary-600 text-white border-primary-600' : 'border-warm-300 text-warm-600 hover:border-primary-600'
            }`}
          >
            {cat}
          </button>
        ))}
      </div>

      {isLoading ? (
        <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
          {Array.from({ length: 6 }).map((_, i) => (
            <div key={i} className="card overflow-hidden animate-pulse">
              <div className="aspect-[16/9] bg-warm-200" />
              <div className="p-4 space-y-3">
                <div className="h-3 bg-warm-200 rounded w-1/4" />
                <div className="h-5 bg-warm-200 rounded w-3/4" />
                <div className="h-4 bg-warm-200 rounded w-full" />
              </div>
            </div>
          ))}
        </div>
      ) : data && data.items.length > 0 ? (
        <>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
            {data.items.map((post) => <BlogCard key={post.id} post={post} />)}
          </div>
          <Pagination page={page} totalPages={data.totalPages} totalCount={data.totalCount} onPageChange={setPage} />
        </>
      ) : (
        <EmptyState title="No articles yet" message="Check back soon for market insights and tips." />
      )}
    </div>
  );
}
