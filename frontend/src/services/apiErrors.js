export function getApiErrorMessage(error) {
  const data = error.response?.data
  const server =
    typeof data === 'string' ? data : data?.message || data?.error

  if (error.response?.status === 401) {
    return server || 'Invalid email or password.'
  }
  if (error.response?.status === 400) {
    return server || 'Check the form and try again.'
  }
  if (error.response?.status === 403) {
    return server || 'You do not have permission for that action.'
  }
  if (error.response?.status === 404) {
    return server || 'That resource was not found.'
  }
  if (error.response?.status >= 500) {
    return server || 'Server error. Try again later.'
  }
  if (error.request && !error.response) {
    return 'Cannot reach the API. Check that the backend is running and CORS is configured.'
  }
  return server || 'Something went wrong.'
}
