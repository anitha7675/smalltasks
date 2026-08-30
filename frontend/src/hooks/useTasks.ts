import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as tasks from '../api/tasks'
import * as projectsApi from '../api/projects'
import type { ListTasksParams } from '../api/tasks'
import type { CreateTaskRequest, UpdateTaskRequest, UpdateTaskStatusRequest } from '../types'

const KEY = 'tasks'

export const useTasks = (params?: ListTasksParams) =>
  useQuery({
    queryKey: [KEY, params],
    queryFn: () => tasks.listTasks(params),
  })

export const useTask = (id: number) =>
  useQuery({
    queryKey: [KEY, id],
    queryFn: () => tasks.getTask(id),
    enabled: !!id,
  })

export const useProjectTasks = (projectId: number) =>
  useQuery({
    queryKey: [KEY, 'project', projectId],
    queryFn: () => projectsApi.getProjectTasks(projectId),
    enabled: !!projectId,
  })

export const useCreateTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateTaskRequest) => tasks.createTask(data),
    onSuccess: () => {
      qc.invalidateQueries({ queryKey: [KEY] })
    },
  })
}

export const useUpdateTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateTaskRequest }) => tasks.updateTask(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}

export const useUpdateTaskStatus = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateTaskStatusRequest }) =>
      tasks.updateTaskStatus(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}

export const useDeleteTask = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: tasks.deleteTask,
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}
