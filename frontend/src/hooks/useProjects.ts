import { useQuery, useMutation, useQueryClient } from '@tanstack/react-query'
import * as projects from '../api/projects'
import type { ListProjectsParams } from '../api/projects'
import type { CreateProjectRequest, UpdateProjectRequest } from '../types'

const KEY = 'projects'

export const useProjects = (params?: ListProjectsParams) =>
  useQuery({
    queryKey: [KEY, params],
    queryFn: () => projects.listProjects(params),
  })

export const useProject = (id: number) =>
  useQuery({
    queryKey: [KEY, id],
    queryFn: () => projects.getProject(id),
    enabled: !!id,
  })

export const useCreateProject = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: (data: CreateProjectRequest) => projects.createProject(data),
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}

export const useUpdateProject = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: ({ id, data }: { id: number; data: UpdateProjectRequest }) => projects.updateProject(id, data),
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}

export const useDeleteProject = () => {
  const qc = useQueryClient()
  return useMutation({
    mutationFn: projects.deleteProject,
    onSuccess: () => qc.invalidateQueries({ queryKey: [KEY] }),
  })
}
