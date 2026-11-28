import { MessageCircle, ThumbsDown, ThumbsUp } from 'lucide-react'
import { UserAvatar, Wordmark } from '@/components/brand'

// Illustrative sample post (not real data), typeset in the feed's own components' style.
function SamplePost() {
  return (
    <figure aria-hidden className="mt-12 w-full max-w-sm rotate-[-2deg] rounded-2xl bg-card p-5 text-card-foreground shadow-lift select-none">
      <div className="flex items-center gap-2.5">
        <UserAvatar name="Ana K." size="lg" />
        <div className="leading-tight">
          <p className="text-sm font-semibold">Ana K.</p>
          <p className="text-xs text-muted-foreground">2 min. ago</p>
        </div>
      </div>
      <p className="mt-3.5 font-heading text-xl leading-tight font-extrabold tracking-[-0.02em] text-balance">
        Express 5 catches async errors for you
      </p>
      <p className="mt-1.5 text-sm text-foreground/80">No more try/catch in every route handler.</p>
      <div className="mt-4 flex items-center gap-2 text-sm font-semibold">
        <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-primary px-3 text-primary-foreground">
          <ThumbsUp className="size-3.5 fill-current" /> <span className="font-heading font-extrabold">24</span>
        </span>
        <span className="inline-flex h-8 items-center gap-1.5 rounded-full bg-secondary px-3 text-secondary-foreground">
          <ThumbsDown className="size-3.5" /> <span className="font-heading font-extrabold">2</span>
        </span>
        <span className="ml-auto inline-flex items-center gap-1.5 text-muted-foreground">
          <MessageCircle className="size-3.5" /> 8 comments
        </span>
      </div>
      <figcaption className="sr-only">Example post</figcaption>
    </figure>
  )
}

export function AuthLayout({ title, description, children, footer }) {
  return (
    <div className="grid min-h-svh lg:grid-cols-[minmax(0,5fr)_minmax(0,6fr)]">
      <aside className="hidden bg-primary text-primary-foreground lg:flex lg:flex-col lg:justify-between lg:p-12">
        <Wordmark inverted className="text-xl" />
        <div>
          <p className="max-w-md font-heading text-5xl leading-[1.02] font-extrabold tracking-[-0.03em] xl:text-6xl">
            Say it.<br />See who agrees.
          </p>
          <p className="mt-5 max-w-sm text-base text-primary-foreground">
            Post to the feed, react with a like or dislike, and keep the conversation going in the comments.
          </p>
          <SamplePost />
        </div>
        <span className="text-sm text-primary-foreground">A Lec5 course project</span>
      </aside>

      <main className="flex flex-col">
        <div className="bg-primary px-5 pt-6 pb-8 text-primary-foreground sm:px-10 lg:hidden">
          <Wordmark inverted />
          <p className="mt-6 font-heading text-[2rem] leading-[1.05] font-extrabold tracking-[-0.03em]">
            Say it. See who agrees.
          </p>
        </div>
        <div className="flex flex-1 items-start justify-center px-5 py-10 sm:px-10 lg:items-center">
          <div className="w-full max-w-[400px]">
            <h1 className="text-[2rem] leading-tight font-extrabold tracking-[-0.025em]">{title}</h1>
            <p className="mt-2 text-[15px] text-muted-foreground">{description}</p>
            <div className="mt-8">{children}</div>
            {footer && <p className="mt-8 text-center text-sm text-muted-foreground">{footer}</p>}
          </div>
        </div>
      </main>
    </div>
  )
}
