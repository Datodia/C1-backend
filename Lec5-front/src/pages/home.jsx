import { useEffect, useRef, useState } from 'react'
import { LogOut, PenLine, RotateCw } from 'lucide-react'
import { parseApiError } from '@/api/client'
import { getPosts } from '@/api/posts'
import { UserAvatar, Wordmark } from '@/components/brand'
import { CreatePostForm } from '@/components/posts/create-post-form'
import { PostCard } from '@/components/posts/post-card'
import { Button } from '@/components/ui/button'
import { useAuth } from '@/context/auth-context'

function PostSkeleton() {
  return (
    <div aria-hidden className="rounded-2xl border bg-card p-5 shadow-sheet">
      <div className="flex items-center gap-3">
        <div className="size-10 animate-pulse rounded-full bg-muted" />
        <div className="grid gap-2">
          <div className="h-3 w-28 animate-pulse rounded-full bg-muted" />
          <div className="h-2.5 w-16 animate-pulse rounded-full bg-muted" />
        </div>
      </div>
      <div className="mt-5 h-4 w-1/2 animate-pulse rounded-full bg-muted" />
      <div className="mt-3 h-3 w-full animate-pulse rounded-full bg-muted" />
      <div className="mt-2 h-3 w-4/5 animate-pulse rounded-full bg-muted" />
      <div className="mt-5 flex gap-2">
        <div className="h-9 w-16 animate-pulse rounded-full bg-muted" />
        <div className="h-9 w-16 animate-pulse rounded-full bg-muted" />
      </div>
    </div>
  )
}

export default function HomePage() {
  const { user, signOut } = useAuth()
  const [posts, setPosts] = useState([])
  const [newIds, setNewIds] = useState(() => new Set())
  const [loading, setLoading] = useState(true)
  const [error, setError] = useState(null)
  const titleRef = useRef(null)

  const fetchPosts = () =>
    getPosts()
      .then(setPosts)
      .catch((err) => setError(parseApiError(err).message))
      .finally(() => setLoading(false))

  const retry = () => {
    setLoading(true)
    setError(null)
    fetchPosts()
  }

  useEffect(() => {
    fetchPosts()
  }, [])

  const onCreated = (post) => {
    setNewIds((s) => new Set(s).add(post._id))
    setPosts((p) => [post, ...p])
  }

  const onDeleted = (id) => setPosts((p) => p.filter((x) => x._id !== id))

  return (
    <div className="min-h-svh">
      <header className="sticky top-0 z-20 border-b bg-background/85 backdrop-blur-md">
        <div className="mx-auto flex h-16 max-w-[680px] items-center justify-between gap-3 px-4">
          <Wordmark />
          <div className="flex items-center gap-1.5">
            <div className="hidden items-center gap-2 rounded-full py-1 pr-3 pl-1 sm:flex">
              <UserAvatar name={user?.fullName} seed={user?._id} size="sm" />
              <span className="max-w-40 truncate text-sm font-semibold">{user?.fullName}</span>
            </div>
            <Button variant="ghost" onClick={signOut} className="h-9 rounded-full px-3 text-muted-foreground">
              <LogOut /> <span>Sign out</span>
            </Button>
          </div>
        </div>
      </header>

      <main className="mx-auto grid max-w-[680px] gap-4 px-4 pt-6 pb-24">
        <h1 className="sr-only">Feed</h1>
        <CreatePostForm onCreated={onCreated} titleRef={titleRef} />

        <div className="mt-4 flex items-baseline justify-between px-1">
          <h2 className="text-xl font-extrabold tracking-[-0.02em]">Latest posts</h2>
          {!loading && !error && (
            <span className="text-[13px] tabular-nums text-muted-foreground">
              {posts.length} {posts.length === 1 ? 'post' : 'posts'}
            </span>
          )}
        </div>

        {loading && (
          <div className="grid gap-4" aria-busy="true" aria-label="Loading posts">
            <PostSkeleton />
            <PostSkeleton />
          </div>
        )}

        {error && (
          <div role="alert" className="grid justify-items-center gap-3 rounded-2xl border border-dashed bg-card px-6 py-12 text-center">
            <p className="font-heading text-lg font-bold">Couldn't load the feed</p>
            <p className="text-sm text-muted-foreground">{error}. Check that the API is running, then try again.</p>
            <Button variant="outline" onClick={retry} className="mt-1 rounded-full">
              <RotateCw /> Try again
            </Button>
          </div>
        )}

        {!loading && !error && posts.length === 0 && (
          <div className="grid justify-items-center gap-3 rounded-2xl border border-dashed bg-card px-6 py-14 text-center">
            <p className="font-heading text-xl font-bold">The feed is empty</p>
            <p className="max-w-xs text-sm text-muted-foreground">Nobody has posted yet. Start the conversation.</p>
            <Button onClick={() => titleRef.current?.focus()} className="mt-1 h-9 rounded-full px-4 font-semibold">
              <PenLine /> Write the first post
            </Button>
          </div>
        )}

        {posts.map((post) => (
          <PostCard key={post._id} post={post} currentUserId={user?._id} isNew={newIds.has(post._id)} onDeleted={onDeleted} />
        ))}
      </main>
    </div>
  )
}
