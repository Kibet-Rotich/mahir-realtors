'use client';

import { useEffect, useRef, useState } from 'react';

interface StatItem {
  icon: React.ReactNode;
  value: number;
  suffix?: string;
  label: string;
}

interface Props {
  stats: StatItem[];
}

export default function StatsCounter({ stats }: Props) {
  const ref = useRef<HTMLDivElement>(null);
  const [visible, setVisible] = useState(false);
  const [counts, setCounts] = useState<number[]>(stats.map(() => 0));

  useEffect(() => {
    const observer = new IntersectionObserver(
      ([entry]) => { if (entry.isIntersecting) setVisible(true); },
      { threshold: 0.3 }
    );
    if (ref.current) observer.observe(ref.current);
    return () => observer.disconnect();
  }, []);

  useEffect(() => {
    if (!visible) return;
    const duration = 2000;
    const steps = 60;
    const interval = duration / steps;
    let step = 0;

    const timer = setInterval(() => {
      step++;
      const progress = step / steps;
      const eased = 1 - Math.pow(1 - progress, 3);
      setCounts(stats.map((s) => Math.round(s.value * eased)));
      if (step >= steps) clearInterval(timer);
    }, interval);

    return () => clearInterval(timer);
  }, [visible, stats]);

  return (
    <div ref={ref} className="grid grid-cols-2 md:grid-cols-4 gap-6">
      {stats.map((stat, i) => (
        <div key={stat.label} className="text-center">
          <div className="inline-flex items-center justify-center w-14 h-14 bg-primary-50 text-secondary-500 rounded-xl mb-3">
            {stat.icon}
          </div>
          <p className="text-3xl font-bold text-primary-700 font-display">
            {counts[i].toLocaleString()}{stat.suffix || ''}
          </p>
          <p className="text-sm text-warm-600 mt-1">{stat.label}</p>
        </div>
      ))}
    </div>
  );
}
