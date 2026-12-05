import api from './client'

export const getPosts = () => api.get('/posts').then((r) => r.data)
// multipart so photos can ride along; axios sets the boundary header itself
export const createPost = ({ title, desc, images = [] }) => {
  const fd = new FormData()
  fd.append('title', title)
  fd.append('desc', desc)
  for (const file of images) fd.append('images', file)
  return api.post('/posts', fd).then((r) => r.data)
}
export const reactToPost = (id, type) =>
  api.post(`/posts/${id}/reactions`, { type }).then((r) => r.data.data)
export const updatePost = (id, body) => api.put(`/posts/${id}`, body).then((r) => r.data)
export const deletePost = (id) => api.delete(`/posts/${id}`).then((r) => r.data)
