import TaskItem from './TaskItem'

const TaskList = ({ tasks, onTaskUpdated, onTaskDeleted, user }) => {
  if (tasks.length === 0) {
    return (
      <div className="card">
        <p style={{ textAlign: 'center', color: '#6b7280' }}>
          No tasks found. Create your first task to get started!
        </p>
      </div>
    )
  }

  return (
    <div className="task-list">
      {tasks.map(task => (
        <TaskItem 
          key={task._id} 
          task={task}
          onTaskUpdated={onTaskUpdated}
          onTaskDeleted={onTaskDeleted}
          user={user}
        />
      ))}
    </div>
  )
}

export default TaskList