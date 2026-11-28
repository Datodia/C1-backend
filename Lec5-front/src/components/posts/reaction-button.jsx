import { useState } from 'react'
import { cn } from '@/lib/utils'

// Pill toggle. The icon springs once each time the reaction is switched on.
export function ReactionButton({ icon: Icon, label, count, active, tone = 'primary', onClick, disabled }) {
  const [popKey, setPopKey] = useState(0)

  const handleClick = () => {
    if (!active) setPopKey((k) => k + 1)
    onClick()
  }

  return (
    <button
      type="button"
      onClick={handleClick}
      disabled={disabled}
      aria-pressed={active}
      aria-label={`${label} (${count})`}
      className={cn(
        'inline-flex h-9 items-center gap-1.5 rounded-full px-3.5 text-sm font-semibold transition-[background-color,color,transform] duration-200 active:scale-95 disabled:cursor-wait',
        active
          ? tone === 'primary'
            ? 'bg-primary text-primary-foreground'
            : 'bg-foreground text-background'
          : tone === 'primary'
            ? 'bg-secondary text-secondary-foreground hover:bg-accent hover:text-accent-foreground'
            : 'bg-secondary text-secondary-foreground hover:bg-foreground/10 hover:text-foreground'
      )}
    >
      <span key={popKey} className={cn('inline-flex', popKey > 0 && active && 'animate-reaction-pop')}>
        <Icon className={cn('size-4', active && 'fill-current')} />
      </span>
      <span className="relative inline-flex min-w-[1ch] justify-center overflow-hidden tabular-nums">
        <span key={count} className="animate-count-tick font-heading font-extrabold">{count}</span>
      </span>
    </button>
  )
}
