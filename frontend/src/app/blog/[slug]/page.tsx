'use client';

import { useParams } from 'next/navigation';
import Image from 'next/image';
import { FaWhatsapp, FaFacebook, FaTwitter } from 'react-icons/fa';
import { useBlogPost } from '@/hooks/useBlogPosts';
import Breadcrumb from '@/components/ui/Breadcrumb';
import Badge from '@/components/ui/Badge';
import { formatDate } from '@/lib/utils';

export default function BlogPostPage() {
  const { slug } = useParams<{ slug: string }>();
  const { data: post, isLoading } = useBlogPost(slug);

  if (isLoading) {
    return (
      <div className="max-w-3xl mx-auto px-4 py-8 animate-pulse space-y-4">
        <div className="h-4 bg-warm-200 rounded w-1/3" />
        <div className="aspect-[2/1] bg-warm-200 rounded-2xl" />
        <div className="h-8 bg-warm-200 rounded w-3/4" />
        <div className="h-4 bg-warm-200 rounded w-full" />
        <div className="h-4 bg-warm-200 rounded w-full" />
      </div>
    );
  }

  if (!post) {
    return <div className="max-w-3xl mx-auto px-4 py-16 text-center"><h1 className="text-2xl font-display font-bold text-primary-800">Article not found</h1></div>;
  }

  const url = typeof window !== 'undefined' ? window.location.href : '';

  return (
    <article className="max-w-3xl mx-auto px-4 py-6">
      <Breadcrumb items={[{ label: 'Blog', href: '/blog' }, { label: post.title }]} />

      {post.coverImageUrl && (
        <div className="relative aspect-[2/1] rounded-2xl overflow-hidden bg-warm-100 mb-6">
          <Image src={post.coverImageUrl} alt={post.title} fill className="object-cover" sizes="(max-width: 768px) 100vw, 768px" priority />
        </div>
      )}

      <Badge text={post.category} color="bg-secondary-100 text-secondary-700" className="mb-3" />
      <h1 className="text-2xl md:text-3xl font-display font-bold text-primary-800 mb-2">{post.title}</h1>
      <div className="flex items-center gap-3 text-sm text-warm-500 mb-8">
        <span>By {post.authorName}</span>
        <span>&middot;</span>
        <span>{formatDate(post.publishedAt || post.createdAt)}</span>
      </div>

      <div className="prose max-w-none mb-8 whitespace-pre-line leading-relaxed text-warm-700">
        {post.content}
      </div>

      {post.tags && (
        <div className="flex flex-wrap gap-2 mb-6">
          {post.tags.split(',').map((tag) => (
            <span key={tag.trim()} className="px-3 py-1 bg-warm-100 text-warm-600 text-sm rounded-full">
              #{tag.trim()}
            </span>
          ))}
        </div>
      )}

      {/* Share */}
      <div className="border-t border-warm-200 pt-6">
        <p className="font-semibold text-primary-800 mb-3">Share this article</p>
        <div className="flex items-center gap-2">
          <a href={`https://wa.me/?text=${encodeURIComponent(post.title + ' ' + url)}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-green-500 hover:bg-green-600 text-white text-sm rounded-lg flex items-center gap-1.5 transition-colors">
            <FaWhatsapp size={16} /> WhatsApp
          </a>
          <a href={`https://www.facebook.com/sharer/sharer.php?u=${encodeURIComponent(url)}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-blue-600 hover:bg-blue-700 text-white text-sm rounded-lg flex items-center gap-1.5 transition-colors">
            <FaFacebook size={16} /> Facebook
          </a>
          <a href={`https://twitter.com/intent/tweet?url=${encodeURIComponent(url)}&text=${encodeURIComponent(post.title)}`} target="_blank" rel="noopener noreferrer" className="px-4 py-2 bg-sky-500 hover:bg-sky-600 text-white text-sm rounded-lg flex items-center gap-1.5 transition-colors">
            <FaTwitter size={16} /> Twitter
          </a>
        </div>
      </div>
    </article>
  );
}
