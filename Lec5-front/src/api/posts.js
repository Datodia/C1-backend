import api from './client'

export const getPosts = () => api.get('/posts').then((r) => r.data)
export const createPost = (body) => api.post('/posts', body).then((r) => r.data)
export const reactToPost = (id, type) =>
  api.post(`/posts/${id}/reactions`, { type }).then((r) => r.data.data)
