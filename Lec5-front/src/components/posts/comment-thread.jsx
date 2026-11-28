import { useState } from 'react'
import { ArrowUp, Trash2 } from 'lucide-react'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { createComment, deleteComment } from '@/api/comments'
import { UserAvatar } from '@/components/brand'
import { useAuth } from '@/context/auth-context'
import { fullDate, timeAgo } from '@/lib/format'
import { cn } from '@/lib/utils'

const MAX = 500

export function CommentThread({ postId, comments, onChange, open, inputRef }) {
  const { user } = useAuth()
  const [text, setText] = useState('')
  const [sending, setSending] = useState(false)
  const [error, setError] = useState(null)

  const submit = async (e) => {
    e.preventDefault()
    const content = text.trim()
    if (!content || sending) return
    setSending(true)
    setError(null)
    try {
      const comment = await createComment(postId, content)
      onChange([...comments, comment])
      setText('')
    } catch (err) {
      const { message, fieldErrors } = parseApiError(err)
      setError(fieldErrors.content ?? message)
    } finally {
      setSending(false)
    }
  }

  const remove = async (id) => {
    const prev = comments
    onChange(comments.filter((c) => c._id !== id))
    try {
      await deleteComment(id)
    } catch (err) {
      onChange(prev)
      toast.error(parseApiError(err).message)
    }
  }

  return (
    <div
      className={cn(
        'grid transition-[grid-template-rows] duration-300 ease-[var(--ease-out-expo)]',
        open ? 'grid-rows-[1fr]' : 'grid-rows-[0fr]'
      )}
      inert={!open}
    >
      <div className="overflow-hidden">
        <div className="grid gap-3 border-t bg-muted/60 px-4 py-4 sm:px-5">
          {comments.length > 0 && (
            <ul className="grid gap-3" aria-label="Comments">
              {comments.map((c) => {
                const mine = (c.author?._id ?? c.author) === user?._id
                return (
                  <li key={c._id} className="group flex gap-2.5">
                    <UserAvatar name={c.author?.fullName} seed={c.author?._id} size="sm" className="mt-1" />
                    <div className="min-w-0 flex-1">
                      <div className="inline-block max-w-full rounded-2xl rounded-tl-md bg-card px-3.5 py-2 shadow-sheet">
                        <p className="text-[13px] font-semibold">
                          {c.author?.fullName ?? 'Unknown'}
                          {mine && <span className="ml-1.5 font-normal text-muted-foreground">· you</span>}
                        </p>
                        <p className="text-sm leading-relaxed break-words whitespace-pre-wrap">{c.content}</p>
                      </div>
                      <div className="mt-1 flex items-center gap-3 pl-3.5 text-xs text-muted-foreground">
                        <time dateTime={c.createdAt} title={fullDate(c.createdAt)}>{timeAgo(c.createdAt)}</time>
                        {mine && (
                          <button
                            type="button"
                            onClick={() => remove(c._id)}
                            className="inline-flex items-center gap-1 rounded font-medium transition-colors hover:text-destructive sm:opacity-0 sm:group-hover:opacity-100 sm:focus-visible:opacity-100"
                          >
                            <Trash2 className="size-3" /> Delete
                          </button>
                        )}
                      </div>
                    </div>
                  </li>
                )
              })}
            </ul>
          )}

          <form onSubmit={submit} className="flex items-start gap-2.5">
            <UserAvatar name={user?.fullName} seed={user?._id} size="sm" className="mt-2" />
            <div className="min-w-0 flex-1">
              <div
                className={cn(
                  'flex items-end gap-1 rounded-[20px] border bg-card py-1 pr-1 pl-3.5 transition-[border-color,box-shadow] focus-within:border-primary/50 focus-within:ring-3 focus-within:ring-primary/15',
                  error && 'border-destructive/60'
                )}
              >
                <textarea
                  ref={inputRef}
                  value={text}
                  onChange={(e) => {
                    setText(e.target.value)
                    if (error) setError(null)
                  }}
                  onKeyDown={(e) => {
                    if (e.key === 'Enter' && !e.shiftKey) submit(e)
                  }}
                  rows={1}
                  maxLength={MAX}
                  placeholder="Write a comment…"
                  aria-label="Write a comment"
                  aria-invalid={Boolean(error)}
                  className="field-sizing-content max-h-40 min-h-8 flex-1 resize-none bg-transparent py-1.5 text-sm outline-none placeholder:text-muted-foreground focus-visible:outline-none"
                />
                <button
                  type="submit"
                  disabled={!text.trim() || sending}
                  aria-label="Send comment"
                  className="grid size-8 shrink-0 place-items-center rounded-full bg-primary text-primary-foreground transition-[opacity,transform] active:scale-90 disabled:bg-muted-foreground/25 disabled:text-background"
                >
                  <ArrowUp className="size-4" strokeWidth={2.5} />
                </button>
              </div>
              {error && <p className="mt-1 pl-3.5 text-xs font-medium text-destructive">{error}</p>}
            </div>
          </form>
        </div>
      </div>
    </div>
  )
}
