import { FiSearch } from 'react-icons/fi';
import Link from 'next/link';

interface Props {
  title?: string;
  message?: string;
  actionLabel?: string;
  actionHref?: string;
}

export default function EmptyState({
  title = 'No results found',
  message = 'Try adjusting your search or filters to find what you\'re looking for.',
  actionLabel,
  actionHref,
}: Props) {
  return (
    <div className="text-center py-16 px-4">
      <div className="inline-flex items-center justify-center w-16 h-16 bg-warm-100 rounded-full mb-4">
        <FiSearch size={28} className="text-warm-400" />
      </div>
      <h3 className="text-lg font-display font-semibold text-warm-800 mb-1">{title}</h3>
      <p className="text-sm text-warm-500 max-w-md mx-auto">{message}</p>
      {actionLabel && actionHref && (
        <Link
          href={actionHref}
          className="btn-primary inline-flex mt-4 text-sm"
        >
          {actionLabel}
        </Link>
      )}
    </div>
  );
}
