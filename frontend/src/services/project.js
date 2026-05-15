import api from './api.js'
import { endpoints } from './endpoints.js'
import { normalizeProject, normalizeTask } from '../utils/mappers.js'

export async function fetchProjects() {
  const { data } = await api.get(endpoints.projects.list)
  return data.projects.map(normalizeProject)
}

export async function fetchProject(projectId) {
  const { data } = await api.get(endpoints.projects.detail(projectId))
  return normalizeProject(data.project)
}

export async function createProject(payload) {
  const { data } = await api.post(endpoints.projects.create, payload)
  return normalizeProject(data.project)
}

export async function updateProject(projectId, payload) {
  const { data } = await api.put(endpoints.projects.update(projectId), payload)
  return normalizeProject(data.project)
}

export async function deleteProject(projectId) {
  await api.delete(endpoints.projects.delete(projectId))
}

export async function addProjectMember(projectId, body) {
  await api.post(endpoints.projects.members(projectId), body)
  return fetchProject(projectId)
}

export async function removeProjectMember(projectId, userId) {
  await api.delete(endpoints.projects.member(projectId, userId))
  return fetchProject(projectId)
}

export async function fetchProjectTasks(projectId) {
  const { data } = await api.get(endpoints.projects.tasks(projectId))
  return data.tasks.map(normalizeTask)
}
