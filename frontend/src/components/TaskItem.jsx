import { useState } from 'react'
import { updateTask, deleteTask } from '../services/tasks'

const TaskItem = ({ task, onTaskUpdated, onTaskDeleted, user }) => {
  const [isEditing, setIsEditing] = useState(false)
  const [editForm, setEditForm] = useState({
    title: task.title,
    description: task.description || '',
    status: task.status,
    priority: task.priority,
    dueDate: task.dueDate ? task.dueDate.split('T')[0] : ''
  })
  const [loading, setLoading] = useState(false)
  const [error, setError] = useState('')

  const handleUpdate = async (e) => {
    e.preventDefault()
    setLoading(true)
    setError('')

    try {
      const response = await updateTask(task._id, editForm)
      if (response.success) {
        setIsEditing(false)
        onTaskUpdated()
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to update task')
    } finally {
      setLoading(false)
    }
  }

  const handleDelete = async () => {
    if (!window.confirm('Are you sure you want to delete this task?')) {
      return
    }

    setLoading(true)
    try {
      const response = await deleteTask(task._id)
      if (response.success) {
        onTaskDeleted()
      }
    } catch (error) {
      setError(error.response?.data?.message || 'Failed to delete task')
    } finally {
      setLoading(false)
    }
  }

  const getPriorityClass = (priority) => {
    switch (priority) {
      case 'high': return 'priority-high'
      case 'medium': return 'priority-medium'
      case 'low': return 'priority-low'
      default: return 'priority-medium'
    }
  }

  const getStatusClass = (status) => {
    switch (status) {
      case 'completed': return 'status-completed'
      case 'in progress': return 'status-in-progress'
      default: return ''
    }
  }

  if (isEditing) {
    return (
      <div className="card">
        {error && <div className="alert alert-error">{error}</div>}
        
        <form onSubmit={handleUpdate}>
          <div className="form-group">
            <input
              type="text"
              value={editForm.title}
              onChange={(e) => setEditForm({...editForm, title: e.target.value})}
              required
            />
          </div>

          <div className="form-group">
            <textarea
              value={editForm.description}
              onChange={(e) => setEditForm({...editForm, description: e.target.value})}
              placeholder="Description"
              rows="3"
            />
          </div>

          <div style={{ display: 'grid', gridTemplateColumns: '1fr 1fr', gap: '1rem', marginBottom: '1rem' }}>
            <div className="form-group">
              <label>Status</label>
              <select 
                value={editForm.status}
                onChange={(e) => setEditForm({...editForm, status: e.target.value})}
              >
                <option value="pending">Pending</option>
                <option value="in progress">In Progress</option>
                <option value="completed">Completed</option>
              </select>
            </div>

            <div className="form-group">
              <label>Priority</label>
              <select 
                value={editForm.priority}
                onChange={(e) => setEditForm({...editForm, priority: e.target.value})}
              >
                <option value="low">Low</option>
                <option value="medium">Medium</option>
                <option value="high">High</option>
              </select>
            </div>
          </div>

          <div className="form-group">
            <label>Due Date</label>
            <input
              type="date"
              value={editForm.dueDate}
              onChange={(e) => setEditForm({...editForm, dueDate: e.target.value})}
            />
          </div>

          <div style={{ display: 'flex', gap: '0.5rem' }}>
            <button type="submit" className="btn btn-success" disabled={loading}>
              {loading ? 'Updating...' : 'Update'}
            </button>
            <button 
              type="button" 
              className="btn" 
              onClick={() => setIsEditing(false)}
              disabled={loading}
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    )
  }

  return (
    <div className={`card task-item ${task.status === 'completed' ? 'completed' : ''} ${task.priority === 'high' ? 'high-priority' : ''}`}>
      {error && <div className="alert alert-error">{error}</div>}
      
      <div className="task-header">
        <div className="task-title">{task.title}</div>
        <span className={`task-priority ${getPriorityClass(task.priority)}`}>
          {task.priority.toUpperCase()}
        </span>
      </div>

      {task.description && (
        <p style={{ marginBottom: '0.5rem', color: '#6b7280' }}>
          {task.description}
        </p>
      )}

      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1rem' }}>
        <span className={`task-status ${getStatusClass(task.status)}`}>
          {task.status.replace('_', ' ').toUpperCase()}
        </span>
        
        {task.dueDate && (
          <span style={{ fontSize: '0.9rem', color: '#6b7280' }}>
            Due: {new Date(task.dueDate).toLocaleDateString()}
          </span>
        )}
      </div>

      {user.role === 'admin' && task.createdBy && task.createdBy.name && (
        <div style={{ fontSize: '0.8rem', color: '#9ca3af', marginBottom: '0.5rem' }}>
          Created by: {task.createdBy.name}
        </div>
      )}

      <div style={{ display: 'flex', gap: '0.5rem' }}>
        <button 
          className="btn btn-primary"
          onClick={() => setIsEditing(true)}
          disabled={loading}
        >
          Edit
        </button>
        <button 
          className="btn btn-danger"
          onClick={handleDelete}
          disabled={loading}
        >
          {loading ? 'Deleting...' : 'Delete'}
        </button>
      </div>
    </div>
  )
}

export default TaskItem