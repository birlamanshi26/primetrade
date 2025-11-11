import { useState, useEffect } from 'react'
import Login from './components/Login'
import Register from './components/Register'
import TaskManager from './components/TaskManager'
import './index.css'

function App() {
  const [user, setUser] = useState(null)
  const [activeTab, setActiveTab] = useState('login')

  useEffect(() => {
    // Check if user is logged in on app start
    const token = localStorage.getItem('token')
    const userData = localStorage.getItem('user')
    
    if (token && userData) {
      setUser(JSON.parse(userData))
    }
  }, [])

  const handleLogin = (userData) => {
    setUser(userData)
    localStorage.setItem('token', userData.token)
    localStorage.setItem('user', JSON.stringify(userData))
  }

  const handleLogout = () => {
    setUser(null)
    localStorage.removeItem('token')
    localStorage.removeItem('user')
  }

  if (!user) {
    return (
      <div className="container">
        <div className="auth-container">
          <div className="auth-tabs">
            <button 
              className={`auth-tab ${activeTab === 'login' ? 'active' : ''}`}
              onClick={() => setActiveTab('login')}
            >
              Login
            </button>
            <button 
              className={`auth-tab ${activeTab === 'register' ? 'active' : ''}`}
              onClick={() => setActiveTab('register')}
            >
              Register
            </button>
          </div>
          
          {activeTab === 'login' ? (
            <Login onLogin={handleLogin} />
          ) : (
            <Register onLogin={handleLogin} />
          )}
        </div>
      </div>
    )
  }

  return (
    <div>
      <header className="header">
        <div className="container">
          <nav className="nav">
            <div className="logo">Primetrade Task Manager</div>
            <div>
              <span>Welcome, {user.name} ({user.role})</span>
              <button 
                className="btn btn-danger" 
                onClick={handleLogout}
                style={{ marginLeft: '1rem' }}
              >
                Logout
              </button>
            </div>
          </nav>
        </div>
      </header>
      
      <div className="container">
        <TaskManager user={user} />
      </div>
    </div>
  )
}

export default App