import { cn } from '@/lib/utils'

interface BadgeProps extends React.HTMLAttributes<HTMLSpanElement> {
  variant?: 'default' | 'secondary' | 'outline'
}

export function Badge({ className, variant = 'default', ...props }: BadgeProps) {
  return (
    <span
      className={cn(
        'inline-flex items-center rounded-full px-2 py-0.5 text-xs font-medium',
        variant === 'default' && 'bg-blue-100 text-blue-800 dark:bg-blue-900 dark:text-blue-200',
        variant === 'secondary' && 'bg-gray-100 text-gray-700 dark:bg-gray-700 dark:text-gray-300',
        variant === 'outline' && 'border border-gray-300 dark:border-gray-600',
        className,
      )}
      {...props}
    />
  )
}
