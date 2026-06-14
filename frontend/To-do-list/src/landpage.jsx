import { useState } from 'react'
import './App.css'

const API_URL = import.meta.env.VITE_API_URL || 'http://localhost:8000'

const initialCreateForm = {
  username: '',
  email: '',
  password: '',
}

const initialUpdateForm = {
  username: '',
  email: '',
  password: '',
}

function LandPage({ onLogout }) {
  const [createForm, setCreateForm] = useState(initialCreateForm)
  const [updateForm, setUpdateForm] = useState(initialUpdateForm)
  const [deleteUsername, setDeleteUsername] = useState('')
  const [notice, setNotice] = useState({ type: '', text: '' })
  const [loadingAction, setLoadingAction] = useState('')
  const [activeAction, setActiveAction] = useState('create')
  const hasUpdateValue =
    updateForm.email.trim().length > 0 || updateForm.password.trim().length > 0

  const showNotice = (type, text) => {
    setNotice({ type, text })
  }

  const readResponse = async (response) => {
    const data = await response.json().catch(() => ({}))

    if (!response.ok) {
      throw new Error(data.detail || 'Request failed')
    }

    return data
  }

  const handleCreateChange = (event) => {
    const { name, value } = event.target

    setCreateForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))
  }

  const handleUpdateChange = (event) => {
    const { name, value } = event.target

    setUpdateForm((currentForm) => ({
      ...currentForm,
      [name]: value,
    }))
  }

  const handleCreateUser = async (event) => {
    event.preventDefault()
    setLoadingAction('create')
    showNotice('', '')

    try {
      const response = await fetch(`${API_URL}/users/`, {
        method: 'POST',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(createForm),
      })
      const data = await readResponse(response)

      showNotice(
        'success',
        data.user_id ? `${data.message}. User ID: ${data.user_id}` : data.message,
      )
      setCreateForm(initialCreateForm)
    } catch (error) {
      showNotice('error', error.message || 'Unable to create user')
    } finally {
      setLoadingAction('')
    }
  }

  const handleUpdateUser = async (event) => {
    event.preventDefault()
    setLoadingAction('update')
    showNotice('', '')

    const payload = {
      username: updateForm.username.trim(),
    }

    if (updateForm.email.trim()) {
      payload.email = updateForm.email.trim()
    }

    if (updateForm.password.trim()) {
      payload.password = updateForm.password.trim()
    }

    if (!payload.email && !payload.password) {
      showNotice('error', 'Enter a new email or password to edit this user')
      setLoadingAction('')
      return
    }

    try {
      const response = await fetch(`${API_URL}/users/update`, {
        method: 'PUT',
        headers: {
          'Content-Type': 'application/json',
        },
        body: JSON.stringify(payload),
      })
      const data = await readResponse(response)

      showNotice('success', data.message)
      setUpdateForm(initialUpdateForm)
    } catch (error) {
      showNotice('error', error.message || 'Unable to update user')
    } finally {
      setLoadingAction('')
    }
  }

  const handleDeleteUser = async (event) => {
    event.preventDefault()
    setLoadingAction('delete')
    showNotice('', '')
    const username = deleteUsername.trim()

    try {
      const response = await fetch(
        `${API_URL}/users/delete/${encodeURIComponent(username)}`,
        {
          method: 'DELETE',
        },
      )
      const data = await readResponse(response)

      showNotice('success', data.message)
      setDeleteUsername('')
    } catch (error) {
      showNotice('error', error.message || 'Unable to delete user')
    } finally {
      setLoadingAction('')
    }
  }

  return (
    <main className="users-page">
      <header className="users-header">
        <div>
          <p className="eyebrow">To-do List</p>
          <h1>User account manager</h1>
        </div>
        <button className="secondary-button" type="button" onClick={onLogout}>
          Logout
        </button>
      </header>

      {notice.text && (
        <p className={`status ${notice.type}`} role="status">
          {notice.text}
        </p>
      )}

      <div className="action-tabs" aria-label="Choose user action">
        <button
          className={activeAction === 'create' ? 'tab-button active' : 'tab-button'}
          type="button"
          onClick={() => setActiveAction('create')}
        >
          Create
        </button>
        <button
          className={activeAction === 'edit' ? 'tab-button active' : 'tab-button'}
          type="button"
          onClick={() => setActiveAction('edit')}
        >
          Edit
        </button>
        <button
          className={activeAction === 'delete' ? 'tab-button active danger-tab' : 'tab-button danger-tab'}
          type="button"
          onClick={() => setActiveAction('delete')}
        >
          Delete
        </button>
      </div>

      <section className="user-actions" aria-label="User actions">
        {activeAction === 'create' && (
        <form className="action-panel" onSubmit={handleCreateUser}>
          <h2>Create user</h2>

          <label>
            Username
            <input
              name="username"
              type="text"
              value={createForm.username}
              onChange={handleCreateChange}
              autoComplete="username"
              required
            />
          </label>

          <label>
            Email
            <input
              name="email"
              type="email"
              value={createForm.email}
              onChange={handleCreateChange}
              autoComplete="email"
              required
            />
          </label>

          <label>
            Password
            <input
              name="password"
              type="password"
              value={createForm.password}
              onChange={handleCreateChange}
              autoComplete="new-password"
              required
            />
          </label>

          <button type="submit" disabled={loadingAction === 'create'}>
            {loadingAction === 'create' ? 'Creating...' : 'Create user'}
          </button>
        </form>
        )}

        {activeAction === 'edit' && (
        <form className="action-panel" onSubmit={handleUpdateUser}>
          <h2>Edit user</h2>

          <label>
            Username
            <input
              name="username"
              type="text"
              value={updateForm.username}
              onChange={handleUpdateChange}
              autoComplete="username"
              required
            />
          </label>

          <label>
            New email
            <input
              name="email"
              type="email"
              value={updateForm.email}
              onChange={handleUpdateChange}
              autoComplete="email"
            />
          </label>

          <label>
            New password
            <input
              name="password"
              type="password"
              value={updateForm.password}
              onChange={handleUpdateChange}
              autoComplete="new-password"
            />
          </label>

          <button
            type="submit"
            disabled={loadingAction === 'update' || !hasUpdateValue}
          >
            {loadingAction === 'update' ? 'Editing...' : 'Edit user'}
          </button>
        </form>
        )}

        {activeAction === 'delete' && (
        <form className="action-panel danger-panel" onSubmit={handleDeleteUser}>
          <h2>Delete user</h2>

          <label>
            Username
            <input
              type="text"
              value={deleteUsername}
              onChange={(event) => setDeleteUsername(event.target.value)}
              autoComplete="username"
              required
            />
          </label>

          <button
            className="danger-button"
            type="submit"
            disabled={loadingAction === 'delete'}
          >
            {loadingAction === 'delete' ? 'Deleting...' : 'Delete user'}
          </button>
        </form>
        )}
      </section>
    </main>
  )
}

export default LandPage
