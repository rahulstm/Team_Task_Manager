export const endpoints = {
  auth: {
    signup: '/auth/signup',
    login: '/auth/login',
    profile: '/auth/profile',
  },
  projects: {
    list: '/projects',
    create: '/projects',
    detail: (id) => `/projects/${id}`,
    update: (id) => `/projects/${id}`,
    delete: (id) => `/projects/${id}`,
    members: (id) => `/projects/${id}/members`,
    member: (id, userId) => `/projects/${id}/members/${userId}`,
    statsOverview: '/projects/stats/overview',
    tasks: (id) => `/projects/${id}/tasks`,
  },
  tasks: {
    update: (id) => `/projects/tasks/${id}`,
    delete: (id) => `/projects/tasks/${id}`,
  },
}
