import api from './api.js'
import { endpoints } from './endpoints.js'
import { toUser } from '../utils/user.js'

function parseAuth(data) {
  return {
    token: data.token,
    user: toUser(data.user),
  }
}

export async function login(email, password) {
  const { data } = await api.post(endpoints.auth.login, { email, password })
  return parseAuth(data)
}

export async function signup(name, email, password) {
  const trimmed = name.trim()
  const space = trimmed.indexOf(' ')
  const firstName = space === -1 ? trimmed : trimmed.slice(0, space)
  const lastName = space === -1 ? '' : trimmed.slice(space + 1).trim()

  const { data } = await api.post(endpoints.auth.signup, {
    firstName,
    lastName,
    email,
    password,
  })
  return parseAuth(data)
}

export async function getProfile() {
  const { data } = await api.get(endpoints.auth.profile)
  return toUser(data.user)
}
