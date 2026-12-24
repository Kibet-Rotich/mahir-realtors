import Link from 'next/link';
import { FiChevronRight } from 'react-icons/fi';

interface BreadcrumbItem {
  label: string;
  href?: string;
}

interface Props {
  items: BreadcrumbItem[];
}

export default function Breadcrumb({ items }: Props) {
  return (
    <nav className="flex items-center flex-wrap gap-1 text-sm text-warm-500 mb-4">
      <Link href="/" className="hover:text-primary-600 transition-colors">Home</Link>
      {items.map((item, i) => (
        <span key={i} className="flex items-center gap-1">
          <FiChevronRight size={14} className="text-warm-400" />
          {item.href ? (
            <Link href={item.href} className="hover:text-primary-600 transition-colors">{item.label}</Link>
          ) : (
            <span className="text-warm-800 font-medium">{item.label}</span>
          )}
        </span>
      ))}
    </nav>
  );
}
