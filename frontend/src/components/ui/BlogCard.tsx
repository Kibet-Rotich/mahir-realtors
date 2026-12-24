import Link from 'next/link';
import Image from 'next/image';
import { formatDate, truncateText } from '@/lib/utils';
import type { BlogPost } from '@/lib/types';

interface Props {
  post: BlogPost;
}

export default function BlogCard({ post }: Props) {
  return (
    <Link href={`/blog/${post.slug}`} className="group block">
      <div className="card overflow-hidden hover:shadow-card-hover transition-shadow">
        <div className="relative aspect-[16/9] bg-warm-100">
          <Image
            src={post.coverImageUrl || '/images/placeholder-property.svg'}
            alt={post.title}
            fill
            className="object-cover group-hover:scale-105 transition-transform duration-500"
            sizes="(max-width: 768px) 100vw, 33vw"
          />
          <span className="absolute top-3 left-3 px-2.5 py-1 bg-secondary-100 text-secondary-700 text-xs font-medium rounded-full">
            {post.category}
          </span>
        </div>
        <div className="p-4">
          <p className="text-xs text-warm-500 mb-1">{formatDate(post.publishedAt || post.createdAt)}</p>
          <h3 className="font-display font-semibold text-primary-800 group-hover:text-primary-600 transition-colors line-clamp-2 mb-2">
            {post.title}
          </h3>
          <p className="text-sm text-warm-600 line-clamp-2">
            {truncateText(post.excerpt || post.content, 120)}
          </p>
          <span className="inline-block mt-3 text-sm font-medium text-secondary-600 group-hover:text-secondary-700">
            Read More →
          </span>
        </div>
      </div>
    </Link>
  );
}
