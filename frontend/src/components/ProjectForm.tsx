import { useForm } from 'react-hook-form'
import { zodResolver } from '@hookform/resolvers/zod'
import { z } from 'zod'
import { X } from 'lucide-react'
import type { CreateProjectRequest, Project, UpdateProjectRequest } from '../types'

const schema = z.object({
  name: z.string().min(1, 'Name is required'),
  description: z.string().default(''),
  status: z.enum(['ACTIVE', 'ARCHIVED']),
})

type FormData = z.infer<typeof schema>

interface ProjectFormProps {
  project?: Project | null
  onSubmit: (data: CreateProjectRequest | UpdateProjectRequest) => void
  onClose: () => void
}

export default function ProjectForm({ project, onSubmit, onClose }: ProjectFormProps) {
  const {
    register,
    handleSubmit,
    formState: { errors },
  } = useForm<FormData>({
    resolver: zodResolver(schema),
    defaultValues: {
      name: project?.name || '',
      description: project?.description || '',
      status: project?.status || 'ACTIVE',
    },
  })

  return (
    <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/50 p-4">
      <div className="bg-white rounded-lg shadow-lg w-full max-w-md p-6">
        <div className="flex items-start justify-between mb-4">
          <h3 className="text-lg font-medium">{project ? 'Edit Project' : 'New Project'}</h3>
          <button onClick={onClose} className="text-gray-400 hover:text-gray-600">
            <X className="w-4 h-4" />
          </button>
        </div>
        <form onSubmit={handleSubmit(onSubmit)} className="space-y-4">
          <div>
            <label className="block text-sm font-medium text-gray-700">Name</label>
            <input
              {...register('name')}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
              data-testid="project-name-input"
            />
            {errors.name && <p className="text-sm text-red-600 mt-1">{errors.name.message}</p>}
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Description</label>
            <textarea
              {...register('description')}
              rows={3}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            />
          </div>
          <div>
            <label className="block text-sm font-medium text-gray-700">Status</label>
            <select
              {...register('status')}
              className="mt-1 w-full rounded border border-gray-300 px-3 py-2"
            >
              <option value="ACTIVE">Active</option>
              <option value="ARCHIVED">Archived</option>
            </select>
          </div>
          <div className="flex justify-end gap-2">
            <button type="button" onClick={onClose} className="px-4 py-2 rounded border text-sm">
              Cancel
            </button>
            <button type="submit" className="px-4 py-2 rounded bg-indigo-600 text-white text-sm">
              Save
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}
