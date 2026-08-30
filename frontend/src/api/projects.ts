import { api } from './client'
import type { CreateProjectRequest, Page, Project, Task, UpdateProjectRequest } from '../types'

export interface ListProjectsParams {
  status?: Project['status']
  page?: number
  size?: number
  sort?: string
}

export const listProjects = (params?: ListProjectsParams) =>
  api.get<Page<Project>>('/projects', { params }).then((res) => res.data)

export const getProject = (id: number) =>
  api.get<Project>(`/projects/${id}`).then((res) => res.data)

export const createProject = (data: CreateProjectRequest) =>
  api.post<Project>('/projects', data).then((res) => res.data)

export const updateProject = (id: number, data: UpdateProjectRequest) =>
  api.put<Project>(`/projects/${id}`, data).then((res) => res.data)

export const deleteProject = (id: number) =>
  api.delete<void>(`/projects/${id}`).then((res) => res.data)

export const getProjectTasks = (id: number) =>
  api.get<Task[]>(`/projects/${id}/tasks`).then((res) => res.data)
