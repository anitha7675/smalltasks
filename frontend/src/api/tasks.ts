import { api } from './client'
import type { CreateTaskRequest, Page, Task, UpdateTaskRequest, UpdateTaskStatusRequest } from '../types'

export interface ListTasksParams {
  projectId?: number
  status?: Task['status']
  priority?: Task['priority']
  q?: string
  page?: number
  size?: number
  sort?: string
}

export const listTasks = (params?: ListTasksParams) =>
  api.get<Page<Task>>('/tasks', { params }).then((res) => res.data)

export const getTask = (id: number) =>
  api.get<Task>(`/tasks/${id}`).then((res) => res.data)

export const createTask = (data: CreateTaskRequest) =>
  api.post<Task>('/tasks', data).then((res) => res.data)

export const updateTask = (id: number, data: UpdateTaskRequest) =>
  api.put<Task>(`/tasks/${id}`, data).then((res) => res.data)

export const updateTaskStatus = (id: number, data: UpdateTaskStatusRequest) =>
  api.patch<Task>(`/tasks/${id}/status`, data).then((res) => res.data)

export const deleteTask = (id: number) =>
  api.delete<void>(`/tasks/${id}`).then((res) => res.data)
