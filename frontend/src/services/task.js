import api from './api.js'
import { endpoints } from './endpoints.js'
import { normalizeTask, priorityToApi, statusToApi } from '../utils/mappers.js'

export async function fetchDashboardOverview() {
  const { data } = await api.get(endpoints.projects.statsOverview)
  return {
    stats: data.stats,
    tasks: (data.tasks || []).map(normalizeTask),
    tasksByUser: data.tasksByUser || [],
  }
}

export async function createTask(projectId, payload) {
  const { data } = await api.post(endpoints.projects.tasks(projectId), {
    title: payload.title,
    description: payload.description,
    dueDate: payload.dueDate || null,
    priority: priorityToApi[payload.priority] || 'medium',
    assignedTo: payload.assigneeId || null,
  })
  return normalizeTask(data.task)
}

export async function updateTask(taskId, payload) {
  const body = {}
  if (payload.status) body.status = statusToApi[payload.status]
  if (payload.priority) body.priority = priorityToApi[payload.priority]
  if (payload.title !== undefined) body.title = payload.title
  if (payload.description !== undefined) body.description = payload.description
  if (payload.dueDate !== undefined) body.dueDate = payload.dueDate || null
  if (payload.assigneeId !== undefined) body.assignedTo = payload.assigneeId || null

  const { data } = await api.put(endpoints.tasks.update(taskId), body)
  return normalizeTask(data.task)
}

export async function deleteTask(taskId) {
  await api.delete(endpoints.tasks.delete(taskId))
}
