import { useRef, useState } from 'react'
import { MessageCircle, ThumbsDown, ThumbsUp } from 'lucide-react'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { reactToPost } from '@/api/posts'
import { UserAvatar } from '@/components/brand'
import { CommentThread } from '@/components/posts/comment-thread'
import { ReactionButton } from '@/components/posts/reaction-button'
import { fullDate, timeAgo } from '@/lib/format'
import { cn } from '@/lib/utils'

const toIds = (list = []) => list.map((x) => (typeof x === 'string' ? x : x._id))

export function PostCard({ post, currentUserId, isNew = false }) {
  const [likes, setLikes] = useState(() => toIds(post.likes))
  const [dislikes, setDislikes] = useState(() => toIds(post.dislikes))
  const [pending, setPending] = useState(false)
  const [comments, setComments] = useState(() => (post.comments ?? []).filter((c) => typeof c === 'object'))
  const [open, setOpen] = useState(false)
  const commentInputRef = useRef(null)

  const myReaction = likes.includes(currentUserId)
    ? 'like'
    : dislikes.includes(currentUserId)
      ? 'dislike'
      : null

  const react = async (type) => {
    if (pending) return
    const prev = { likes, dislikes }
    const without = (arr) => arr.filter((id) => id !== currentUserId)

    // optimistic: same reaction toggles off, the other one switches
    if (myReaction === type && type === 'like') {
      setLikes(without(likes))
    } else if (myReaction === type) {
      setDislikes(without(dislikes))
    } else if (type === 'like') {
      setLikes([...without(likes), currentUserId])
      setDislikes(without(dislikes))
    } else {
      setDislikes([...without(dislikes), currentUserId])
      setLikes(without(likes))
    }

    setPending(true)
    try {
      const data = await reactToPost(post._id, type)
      setLikes(toIds(data.likes))
      setDislikes(toIds(data.dislikes))
    } catch (err) {
      setLikes(prev.likes)
      setDislikes(prev.dislikes)
      toast.error(parseApiError(err).message)
    } finally {
      setPending(false)
    }
  }

  const toggleComments = () => {
    const next = !open
    setOpen(next)
    if (next) setTimeout(() => commentInputRef.current?.focus({ preventScroll: true }), 60)
  }

  const authorName = post.author?.fullName ?? 'Unknown'
  const commentLabel = comments.length === 1 ? '1 comment' : `${comments.length} comments`

  return (
    <article
      className={cn(
        'overflow-hidden rounded-2xl border bg-card shadow-sheet',
        isNew && 'animate-rise-in'
      )}
      aria-labelledby={`post-${post._id}-title`}
    >
      <div className="p-4 sm:p-5">
        <header className="flex items-center gap-3">
          <UserAvatar name={authorName} size="lg" seed={post.author?._id} />
          <div className="min-w-0">
            <p className="truncate text-[15px] font-semibold">
              {authorName}
              {post.author?._id === currentUserId && (
                <span className="ml-1.5 font-normal text-muted-foreground">· you</span>
              )}
            </p>
            <time dateTime={post.createdAt} title={fullDate(post.createdAt)} className="text-[13px] text-muted-foreground">
              {timeAgo(post.createdAt)}
            </time>
          </div>
        </header>

        <h3 id={`post-${post._id}-title`} className="mt-4 text-[1.375rem] leading-tight font-extrabold tracking-[-0.02em] break-words sm:text-2xl">
          {post.title}
        </h3>
        <p className="mt-1.5 max-w-[65ch] text-[15px] leading-relaxed break-words whitespace-pre-wrap text-foreground/80">
          {post.desc}
        </p>

        {post.images?.length > 0 && (
          <div
            className={cn(
              'mt-4 grid gap-1.5 overflow-hidden rounded-xl',
              post.images.length > 1 && 'grid-cols-2'
            )}
          >
            {post.images.map((img, idx) => (
              <a
                key={img.publicId ?? img.url}
                href={img.url}
                target="_blank"
                rel="noreferrer"
                className={cn(
                  'block overflow-hidden bg-secondary',
                  post.images.length === 3 && idx === 0 && 'row-span-2'
                )}
              >
                <img
                  src={img.url}
                  alt={`${post.title} — photo ${idx + 1}`}
                  loading="lazy"
                  className={cn(
                    'size-full object-cover transition-transform duration-300 hover:scale-[1.02]',
                    post.images.length === 1 ? 'max-h-[28rem]' : 'aspect-square'
                  )}
                />
              </a>
            ))}
          </div>
        )}

        <div className="mt-4 flex items-center gap-2">
          <ReactionButton
            icon={ThumbsUp} label="Like" count={likes.length}
            active={myReaction === 'like'} onClick={() => react('like')} disabled={pending}
          />
          <ReactionButton
            icon={ThumbsDown} label="Dislike" count={dislikes.length} tone="ink"
            active={myReaction === 'dislike'} onClick={() => react('dislike')} disabled={pending}
          />
          <button
            type="button"
            onClick={toggleComments}
            aria-expanded={open}
            className={cn(
              'ml-auto inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold transition-colors',
              open ? 'bg-accent text-accent-foreground' : 'text-muted-foreground hover:bg-secondary hover:text-foreground'
            )}
          >
            <MessageCircle className={'size-4'} />
            <span className="tabular-nums">{comments.length === 0 ? 'Comment' : commentLabel}</span>
          </button>
        </div>
      </div>

      <CommentThread
        postId={post._id}
        comments={comments}
        onChange={setComments}
        open={open}
        inputRef={commentInputRef}
      />
    </article>
  )
}
