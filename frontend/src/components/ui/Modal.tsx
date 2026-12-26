'use client';

import { useEffect } from 'react';
import { FiX } from 'react-icons/fi';

interface Props {
  isOpen: boolean;
  onClose: () => void;
  title?: string;
  children: React.ReactNode;
}

export default function Modal({ isOpen, onClose, title, children }: Props) {
  useEffect(() => {
    if (isOpen) {
      document.body.style.overflow = 'hidden';
    } else {
      document.body.style.overflow = '';
    }
    return () => { document.body.style.overflow = ''; };
  }, [isOpen]);

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center p-4">
      <div className="absolute inset-0 bg-black/50" onClick={onClose} />
      <div className="relative bg-white rounded-2xl shadow-xl max-w-lg w-full max-h-[90vh] overflow-y-auto animate-fade-in">
        {title && (
          <div className="flex items-center justify-between px-5 py-4 border-b border-warm-200">
            <h3 className="font-display font-semibold text-primary-700">{title}</h3>
            <button onClick={onClose} className="p-1 text-warm-400 hover:text-warm-600 transition-colors">
              <FiX size={20} />
            </button>
          </div>
        )}
        {!title && (
          <button onClick={onClose} className="absolute top-3 right-3 p-1 text-warm-400 hover:text-warm-600 transition-colors">
            <FiX size={20} />
          </button>
        )}
        <div className="p-5">{children}</div>
      </div>
    </div>
  );
}
