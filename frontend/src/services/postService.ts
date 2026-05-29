import { api } from './api'
import type { Post, CreatePostData } from '../types'

export const postService = {
  getFeed: () => api.get<Post[]>('/posts/feed'),

  getPosts: (userId: string) =>
    api.get<Post[]>(`/posts/user/${userId}`),

  createPost: (data: CreatePostData) =>
    api.post<Post>('/posts', data),

  likePost: (postId: string, type: string) =>
    api.post(`/posts/${postId}/like`, { type }),

  commentOnPost: (postId: string, text: string) =>
    api.post(`/posts/${postId}/comment`, { text }),
}
