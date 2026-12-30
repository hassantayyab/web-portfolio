'use client';

import { BENTO_SPANS } from '@/lib/constants';
import { cn } from '@/lib/utils';
import { memo, ReactNode } from 'react';

interface BentoGridProps {
  children: ReactNode;
  className?: string;
}

export const BentoGrid = memo(function BentoGrid({ children, className }: BentoGridProps) {
  return (
    <div
      className={cn(
        'grid gap-4 w-full',
        'grid-cols-1 md:grid-cols-2 lg:grid-cols-12',
        'auto-rows-auto lg:grid-rows-[repeat(4,1fr)]',
        className,
      )}
    >
      {children}
    </div>
  );
});

type ColSpan = (typeof BENTO_SPANS.COL)[number];
type RowSpan = (typeof BENTO_SPANS.ROW)[number];

interface BentoCellProps {
  children: ReactNode;
  className?: string;
  colSpan?: ColSpan;
  rowSpan?: RowSpan;
}

export const BentoCell = memo(function BentoCell({
  children,
  className,
  colSpan = 1,
  rowSpan = 1,
}: BentoCellProps) {
  const colSpanClasses: Record<number, string> = {
    1: 'lg:col-span-1',
    2: 'lg:col-span-2',
    3: 'lg:col-span-3',
    4: 'lg:col-span-4',
    5: 'lg:col-span-5',
    6: 'lg:col-span-6',
    7: 'lg:col-span-7',
    8: 'lg:col-span-8',
    9: 'lg:col-span-9',
    10: 'lg:col-span-10',
    11: 'lg:col-span-11',
    12: 'lg:col-span-12',
  };

  const rowSpanClasses: Record<number, string> = {
    1: 'lg:row-span-1',
    2: 'lg:row-span-2',
    3: 'lg:row-span-3',
    4: 'lg:row-span-4',
  };

  return (
    <div
      className={cn(
        'bento-cell group overflow-hidden',
        colSpanClasses[colSpan],
        rowSpanClasses[rowSpan],
        className,
      )}
    >
      {children}
    </div>
  );
});
