import { formatRole, toUser } from './user.js'

const STATUS = {
  todo: 'To Do',
  in_progress: 'In Progress',
  completed: 'Done',
}

const PRIORITY = {
  low: 'Low',
  medium: 'Medium',
  high: 'High',
}

export const statusToApi = {
  'To Do': 'todo',
  'In Progress': 'in_progress',
  Done: 'completed',
}

export const priorityToApi = {
  Low: 'low',
  Medium: 'medium',
  High: 'high',
}

export function normalizeTask(task) {
  const assigned = task.assignedTo
  let assignee

  if (assigned && typeof assigned === 'object' && (assigned.email || assigned.firstName)) {
    assignee = toUser(assigned)
  } else if (assigned) {
    const id = assigned._id || assigned
    assignee = id ? { _id: String(id) } : undefined
  }

  return {
    ...task,
    _id: task._id,
    status: STATUS[task.status] ?? task.status,
    priority: PRIORITY[task.priority] ?? task.priority,
    assignee,
    dueDate: task.dueDate ? new Date(task.dueDate).toISOString() : '',
  }
}

export function normalizeProject(project) {
  return {
    ...project,
    _id: project._id,
    ownerId: project.ownerId?._id || project.ownerId,
    memberCount: project.memberCount ?? project.members?.length ?? 0,
    roleInProject: project.roleInProject ?? null,
    members: (project.members || []).map((member) => ({
      ...toUser(member),
      role: formatRole(member.role || 'member'),
    })),
  }
}
