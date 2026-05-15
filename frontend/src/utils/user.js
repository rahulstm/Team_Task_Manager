export function formatRole(role) {
  return role === 'admin' ? 'Admin' : 'Member'
}

export function toUser(raw) {
  if (!raw) return null
  const firstName = raw.firstName || ''
  const lastName = raw.lastName || ''
  return {
    _id: raw._id || raw.id,
    firstName,
    lastName,
    name: `${firstName} ${lastName}`.trim() || raw.email,
    email: raw.email,
    role: formatRole(raw.role || 'member'),
  }
}
