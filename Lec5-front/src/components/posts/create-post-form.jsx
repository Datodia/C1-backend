import { useEffect, useRef, useState } from 'react'
import { ImagePlus, X } from 'lucide-react'
import { toast } from 'sonner'
import { parseApiError } from '@/api/client'
import { createPost } from '@/api/posts'
import { UserAvatar } from '@/components/brand'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'
import { firstName } from '@/lib/format'
import { cn } from '@/lib/utils'

const DESC_MAX = 1000
const MAX_IMAGES = 4
const MAX_SIZE = 2 * 1024 * 1024
const ACCEPT = ['image/jpeg', 'image/png', 'image/webp', 'image/gif']

export function CreatePostForm({ onCreated, titleRef }) {
  const { user } = useAuth()
  const [form, setForm] = useState({ title: '', desc: '' })
  const [errors, setErrors] = useState({})
  const [submitting, setSubmitting] = useState(false)
  const [images, setImages] = useState([]) // [{ file, preview }]
  const fileInputRef = useRef(null)

  // free object URLs when previews change / unmount
  const imagesRef = useRef(images)
  useEffect(() => { imagesRef.current = images }, [images])
  useEffect(() => () => imagesRef.current.forEach((i) => URL.revokeObjectURL(i.preview)), [])

  const onPickImages = (e) => {
    const picked = Array.from(e.target.files ?? [])
    e.target.value = ''
    const room = MAX_IMAGES - images.length
    const valid = []
    for (const file of picked) {
      if (!ACCEPT.includes(file.type)) { toast.error(`${file.name}: only jpg, png, webp, gif`); continue }
      if (file.size > MAX_SIZE) { toast.error(`${file.name}: max 2MB`); continue }
      valid.push(file)
    }
    if (valid.length > room) toast.error(`Up to ${MAX_IMAGES} photos per post`)
    const next = valid.slice(0, Math.max(room, 0)).map((file) => ({ file, preview: URL.createObjectURL(file) }))
    if (next.length) {
      setImages((list) => [...list, ...next])
      if (errors.images) setErrors((er) => ({ ...er, images: undefined }))
    }
  }

  const removeImage = (idx) => {
    setImages((list) => {
      URL.revokeObjectURL(list[idx].preview)
      return list.filter((_, i) => i !== idx)
    })
  }

  const onChange = (e) => {
    const { name, value } = e.target
    setForm((f) => ({ ...f, [name]: value }))
    if (errors[name]) setErrors((er) => ({ ...er, [name]: undefined }))
  }

  const canPost = form.title.trim() && form.desc.trim() && !submitting

  const onSubmit = async (e) => {
    e.preventDefault()
    if (!canPost) return
    setSubmitting(true)
    setErrors({})
    try {
      const post = await createPost({ ...form, images: images.map((i) => i.file) })
      onCreated(post)
      setForm({ title: '', desc: '' })
      images.forEach((i) => URL.revokeObjectURL(i.preview))
      setImages([])
      toast.success('Posted to the feed')
    } catch (err) {
      const { message, fieldErrors } = parseApiError(err)
      setErrors(fieldErrors)
      if (!Object.keys(fieldErrors).length) toast.error(message)
    } finally {
      setSubmitting(false)
    }
  }

  return (
    <form
      onSubmit={onSubmit}
      aria-label="Create a post"
      className="rounded-2xl border bg-card shadow-sheet transition-shadow focus-within:shadow-lift"
    >
      <div className="flex gap-3 p-4 pb-2 sm:p-5 sm:pb-2">
        <UserAvatar name={user?.fullName} seed={user?._id} size="lg" className="hidden sm:flex" />
        <div className="grid min-w-0 flex-1 gap-1">
          <input
            ref={titleRef}
            name="title"
            value={form.title}
            onChange={onChange}
            maxLength={100}
            placeholder={`What's on your mind, ${firstName(user?.fullName ?? '')}?`}
            aria-label="Post title"
            aria-invalid={Boolean(errors.title)}
            className="w-full bg-transparent py-1 font-heading text-[1.5rem] leading-tight font-extrabold tracking-[-0.02em] outline-none placeholder:text-muted-foreground focus-visible:outline-none sm:text-[1.75rem]"
          />
          {errors.title && <p className="text-[13px] font-medium text-destructive">{errors.title}</p>}
          <textarea
            name="desc"
            value={form.desc}
            onChange={onChange}
            maxLength={DESC_MAX}
            rows={2}
            placeholder="Add some details…"
            aria-label="Post text"
            aria-invalid={Boolean(errors.desc)}
            className="field-sizing-content max-h-72 min-h-14 w-full resize-none bg-transparent py-1 text-[15px] leading-relaxed outline-none placeholder:text-muted-foreground focus-visible:outline-none"
          />
          {errors.desc && <p className="text-[13px] font-medium text-destructive">{errors.desc}</p>}
          {images.length > 0 && (
            <ul className="mt-2 grid grid-cols-2 gap-2 sm:grid-cols-4" aria-label="Selected photos">
              {images.map((img, idx) => (
                <li key={img.preview} className="group relative aspect-square overflow-hidden rounded-xl border bg-secondary">
                  <img src={img.preview} alt={`Selected photo ${idx + 1}`} className="size-full object-cover" />
                  <button
                    type="button"
                    onClick={() => removeImage(idx)}
                    disabled={submitting}
                    aria-label={`Remove photo ${idx + 1}`}
                    className="absolute top-1.5 right-1.5 inline-flex size-7 items-center justify-center rounded-full bg-black/60 text-white transition-colors hover:bg-black/80"
                  >
                    <X className="size-4" />
                  </button>
                </li>
              ))}
            </ul>
          )}
          {errors.images && <p className="text-[13px] font-medium text-destructive">{errors.images}</p>}
        </div>
      </div>
      <div className="flex items-center justify-between gap-3 border-t px-4 py-3 sm:px-5">
        <div className="flex items-center gap-2">
        <input
          ref={fileInputRef}
          type="file"
          accept={ACCEPT.join(',')}
          multiple
          hidden
          onChange={onPickImages}
        />
        <button
          type="button"
          onClick={() => fileInputRef.current?.click()}
          disabled={submitting || images.length >= MAX_IMAGES}
          aria-label="Add photos"
          title={images.length >= MAX_IMAGES ? `Up to ${MAX_IMAGES} photos` : 'Add photos'}
          className="inline-flex h-9 items-center gap-1.5 rounded-full px-3 text-sm font-semibold text-muted-foreground transition-colors hover:bg-secondary hover:text-foreground disabled:pointer-events-none disabled:opacity-50"
        >
          <ImagePlus className="size-4" />
          <span className="hidden sm:inline">Photo</span>
          {images.length > 0 && <span className="tabular-nums">{images.length}/{MAX_IMAGES}</span>}
        </button>
        <span
          className={cn(
            'text-xs tabular-nums text-muted-foreground transition-opacity',
            form.desc.length === 0 && 'opacity-0',
            form.desc.length > DESC_MAX * 0.9 && 'text-destructive'
          )}
        >
          {form.desc.length}/{DESC_MAX}
        </span>
        </div>
        <Button type="submit" disabled={!canPost} className="h-9 rounded-full px-5 font-semibold disabled:bg-secondary disabled:text-muted-foreground disabled:opacity-100">
          {submitting ? (images.length ? 'Uploading…' : 'Posting…') : 'Post'}
        </Button>
      </div>
    </form>
  )
}
