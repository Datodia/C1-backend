import { useRef, useState } from 'react'
import { MessageCircle, Pencil, ThumbsDown, ThumbsUp, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { deletePost, reactToPost, updatePost } from '@/api/posts'
import { Button } from '@/components/ui/button'
import { UserAvatar } from '@/components/brand'
import { CommentThread } from '@/components/posts/comment-thread'
import { ReactionButton } from '@/components/posts/reaction-button'
import { fullDate, timeAgo } from '@/lib/format'
import { cn } from '@/lib/utils'

const toIds = (list = []) => list.map((x) => (typeof x === 'string' ? x : x._id))

const iconBtn =
  'grid size-8 place-items-center rounded-full text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:opacity-50'

export function PostCard({ post, currentUserId, isNew = false, onDeleted }) {
  const [title, setTitle] = useState(post.title)
  const [desc, setDesc] = useState(post.desc)
  const [editing, setEditing] = useState(false)
  const [draft, setDraft] = useState({ title: post.title, desc: post.desc })
  const [editErrors, setEditErrors] = useState({})
  const [saving, setSaving] = useState(false)
  const [confirmDelete, setConfirmDelete] = useState(false)
  const [deleting, setDeleting] = useState(false)
  const isMine = post.author?._id === currentUserId

  const startEdit = () => {
    setDraft({ title, desc })
    setEditErrors({})
    setConfirmDelete(false)
    setEditing(true)
  }

  const saveEdit = async (e) => {
    e.preventDefault()
    if (saving) return
    setSaving(true)
    setEditErrors({})
    try {
      const updated = await updatePost(post._id, { title: draft.title, desc: draft.desc })
      setTitle(updated.title)
      setDesc(updated.desc)
      setEditing(false)
      toast.success('Post updated')
    } catch (err) {
      const { message, fieldErrors } = parseApiError(err)
      setEditErrors(fieldErrors)
      if (!Object.keys(fieldErrors).length) toast.error(message)
    } finally {
      setSaving(false)
    }
  }

  const removePost = async () => {
    setDeleting(true)
    try {
      await deletePost(post._id)
      toast.success('Post deleted')
      onDeleted?.(post._id)
    } catch (err) {
      toast.error(parseApiError(err).message)
      setDeleting(false)
      setConfirmDelete(false)
    }
  }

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
          {isMine && !editing && (
            <div className="ml-auto flex items-center gap-0.5">
              <button type="button" onClick={startEdit} aria-label="Edit post" title="Edit" className={iconBtn}>
                <Pencil className="size-4" />
              </button>
              <button
                type="button"
                onClick={() => setConfirmDelete(true)}
                aria-label="Delete post"
                title="Delete"
                className={cn(iconBtn, 'hover:bg-destructive/10 hover:text-destructive')}
              >
                <Trash2 className="size-4" />
              </button>
            </div>
          )}
        </header>

        {confirmDelete && (
          <div
            role="alertdialog"
            aria-label="Confirm delete"
            className="mt-3 flex flex-wrap items-center justify-between gap-2 rounded-xl border border-destructive/30 bg-destructive/5 px-3.5 py-2.5"
          >
            <p className="text-sm font-medium">Delete this post? Comments and photos go too.</p>
            <div className="flex gap-2">
              <Button variant="ghost" size="sm" onClick={() => setConfirmDelete(false)} disabled={deleting} className="rounded-full">
                Cancel
              </Button>
              <Button variant="destructive" size="sm" onClick={removePost} disabled={deleting} className="rounded-full">
                {deleting ? 'Deleting…' : 'Delete'}
              </Button>
            </div>
          </div>
        )}

        {editing ? (
          <form onSubmit={saveEdit} className="mt-4 grid gap-2" aria-label="Edit post">
            <input
              value={draft.title}
              onChange={(e) => setDraft((d) => ({ ...d, title: e.target.value }))}
              maxLength={100}
              aria-label="Post title"
              aria-invalid={Boolean(editErrors.title)}
              autoFocus
              className="w-full rounded-lg border bg-transparent px-3 py-2 text-[1.25rem] leading-tight font-extrabold tracking-[-0.02em] outline-none focus:border-primary/50 focus:ring-3 focus:ring-primary/15"
            />
            {editErrors.title && <p className="text-[13px] font-medium text-destructive">{editErrors.title}</p>}
            <textarea
              value={draft.desc}
              onChange={(e) => setDraft((d) => ({ ...d, desc: e.target.value }))}
              maxLength={1000}
              rows={3}
              aria-label="Post text"
              aria-invalid={Boolean(editErrors.desc)}
              className="field-sizing-content max-h-72 min-h-20 w-full resize-none rounded-lg border bg-transparent px-3 py-2 text-[15px] leading-relaxed outline-none focus:border-primary/50 focus:ring-3 focus:ring-primary/15"
            />
            {editErrors.desc && <p className="text-[13px] font-medium text-destructive">{editErrors.desc}</p>}
            <div className="flex justify-end gap-2">
              <Button type="button" variant="ghost" size="sm" onClick={() => setEditing(false)} disabled={saving} className="rounded-full">
                Cancel
              </Button>
              <Button
                type="submit"
                size="sm"
                disabled={saving || !draft.title.trim() || !draft.desc.trim()}
                className="rounded-full px-4 font-semibold"
              >
                {saving ? 'Saving…' : 'Save'}
              </Button>
            </div>
          </form>
        ) : (
          <>
            <h3 id={`post-${post._id}-title`} className="mt-4 text-[1.375rem] leading-tight font-extrabold tracking-[-0.02em] break-words sm:text-2xl">
              {title}
            </h3>
            <p className="mt-1.5 max-w-[65ch] text-[15px] leading-relaxed break-words whitespace-pre-wrap text-foreground/80">
              {desc}
            </p>
          </>
        )}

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
                  alt={`${title} — photo ${idx + 1}`}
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
