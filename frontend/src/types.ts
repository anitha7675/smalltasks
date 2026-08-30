export type ProjectStatus = 'ACTIVE' | 'ARCHIVED'
export type TaskStatus = 'TODO' | 'IN_PROGRESS' | 'DONE'
export type TaskPriority = 'LOW' | 'MEDIUM' | 'HIGH'

export interface Project {
  id: number
  name: string
  description?: string
  status: ProjectStatus
  taskCount: number
  createdAt: string
  updatedAt: string
}

export interface Task {
  id: number
  title: string
  description?: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: string | null
  projectId: number
  projectName: string
  createdAt: string
  updatedAt: string
}

export interface Page<T> {
  content: T[]
  totalElements: number
  totalPages: number
  number: number
  size: number
  first: boolean
  last: boolean
}

export interface CreateProjectRequest {
  name: string
  description?: string
  status?: ProjectStatus
}

export interface UpdateProjectRequest {
  name: string
  description: string
  status: ProjectStatus
}

export interface CreateTaskRequest {
  title: string
  description?: string
  status?: TaskStatus
  priority?: TaskPriority
  dueDate?: string | null
  projectId: number
}

export interface UpdateTaskRequest {
  title: string
  description: string
  status: TaskStatus
  priority: TaskPriority
  dueDate?: string | null
  projectId: number
}

export interface UpdateTaskStatusRequest {
  status: TaskStatus
}
