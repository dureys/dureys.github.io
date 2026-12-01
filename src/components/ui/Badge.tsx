import { cn } from '@/lib/utils';

interface BadgeProps {
  children: React.ReactNode;
  variant?: 'default' | 'accent' | 'private' | 'public';
  className?: string;
}

export function Badge({ children, variant = 'default', className }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center border px-2 py-0.5 text-xs',
        variant === 'accent' ? 'border-accent text-accent' : 'border-border-subtle text-text-secondary',
        className
      )}
    >
      {children}
    </span>
  );
}
