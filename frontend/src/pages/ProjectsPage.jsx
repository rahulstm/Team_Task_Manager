import { useEffect, useState } from 'react'
import { Link } from 'react-router-dom'
import { createProject, fetchProjects } from '../services/project.js'

export default function ProjectsPage() {
  const [projects, setProjects] = useState([])
  const [name, setName] = useState('')
  const [description, setDescription] = useState('')
  const [error, setError] = useState(null)
  const [saving, setSaving] = useState(false)

  useEffect(() => {
    let cancelled = false
    async function load() {
      try {
        const list = await fetchProjects()
        if (!cancelled) setProjects(list)
      } catch {
        if (!cancelled) setError('Could not load projects. Is the backend running on port 5000?')
      }
    }
    load()
    return () => {
      cancelled = true
    }
  }, [])

  const handleCreate = async (event) => {
    event.preventDefault()
    setError(null)
    setSaving(true)
    try {
      const created = await createProject({ name, description: description || '' })
      setProjects((current) => [created, ...current])
      setName('')
      setDescription('')
    } catch {
      setError('Could not create the project. Try again.')
    } finally {
      setSaving(false)
    }
  }

  return (
    <section className="page-shell projects-page">
      <div className="page-heading">
        <div>
          <h1>Projects</h1>
          <p>Create a project to become its admin, invite members by email, and track tasks together.</p>
        </div>
      </div>

      {error ? <div className="form-error">{error}</div> : null}

      <div className="section-card project-form-card">
        <h2>New project</h2>
        <form onSubmit={handleCreate}>
          <label>
            Name
            <input value={name} onChange={(e) => setName(e.target.value)} required />
          </label>
          <label>
            Description <span className="optional">optional</span>
            <textarea value={description} onChange={(e) => setDescription(e.target.value)} rows={3} />
          </label>
          <button type="submit" className="button" disabled={saving}>
            {saving ? 'Creating…' : 'Create project'}
          </button>
        </form>
      </div>

      <div className="section-card">
        <h2>Your projects</h2>
        {projects.length === 0 ? (
          <p className="muted">No projects yet. Create one above to get started.</p>
        ) : (
          <div className="project-grid">
            {projects.map((project) => (
              <Link key={project._id} to={`/projects/${project._id}`} className="project-card">
                <strong>{project.name}</strong>
                {project.description ? <p>{project.description}</p> : null}
                <span>
                  {project.memberCount ?? project.members?.length ?? 0} members ·{' '}
                  {project.status === 'completed' ? 'Completed' : 'Active'}
                </span>
              </Link>
            ))}
          </div>
        )}
      </div>
    </section>
  )
}
