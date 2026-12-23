interface Props {
  text: string;
  color?: string;
  className?: string;
}

export default function Badge({ text, color = 'bg-gray-100 text-gray-700', className = '' }: Props) {
  return (
    <span className={`inline-flex items-center px-2.5 py-0.5 text-xs font-medium rounded-full ${color} ${className}`}>
      {text}
    </span>
  );
}
