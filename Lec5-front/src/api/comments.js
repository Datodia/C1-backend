import api from './client'

export const createComment = (postId, content) =>
  api.post('/comments', { post: postId, content }).then((r) => r.data)
export const deleteComment = (id) => api.delete(`/comments/${id}`).then((r) => r.data)
export const updateComment = (id, content) => api.put(`/comments/${id}`, { content }).then((r) => r.data)
