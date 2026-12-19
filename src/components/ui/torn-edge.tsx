import { cn } from '@/lib/cn';

export function TornEdge({
  side,
  className
}: {
  side: 'top' | 'bottom';
  className?: string;
}) {
  return (
    <svg
      viewBox="0 0 1200 24"
      preserveAspectRatio="none"
      fill="currentColor"
      aria-hidden="true"
      className={cn(
        'pointer-events-none absolute inset-x-0 block h-5 w-full lg:h-6',
        side === 'top' ? 'bottom-full' : 'top-full rotate-180',
        className
      )}
    >
      <path d="M0 24V12L28 6L58 14L77 4L112 4L141 12L160 12L184 4L204 10L235 4L260 4L295 10L314 16L350 4L375 14L413 12L432 12L468 10L487 6L506 12L528 8L559 6L594 4L630 8L665 16L704 6L725 12L761 14L785 8L806 12L846 4L882 4L919 6L952 14L987 10L1029 8L1061 12L1093 8L1120 6L1143 14L1185 6L1200 10V24Z" />
    </svg>
  );
}
