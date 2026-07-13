import { useState, useCallback, useEffect } from 'react'
import { v4 as uuidv4 } from 'uuid'
import { getInitialState, saveData, PRIORITIES, LABELS, ISSUE_TYPES } from './store'
import Header from './components/Header'
import Board from './components/Board'
import TaskModal from './components/TaskModal'
import CreateTaskModal from './components/CreateTaskModal'
import './App.css'

function App() {
  const [state, setState] = useState(getInitialState)
  const [selectedTask, setSelectedTask] = useState(null)
  const [showCreateModal, setShowCreateModal] = useState(false)
  const [createInColumn, setCreateInColumn] = useState(null)
  const [searchQuery, setSearchQuery] = useState('')
  const [filterPriority, setFilterPriority] = useState('')
  const [filterType, setFilterType] = useState('')
  const [filterAssignee, setFilterAssignee] = useState('')

  useEffect(() => {
    saveData(state)
  }, [state])

  const moveTask = useCallback((taskId, newStatus) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t =>
        t.id === taskId ? { ...t, status: newStatus, updatedAt: new Date().toISOString() } : t
      ),
    }))
  }, [])

  const createTask = useCallback((task) => {
    setState(prev => {
      const key = `${prev.projectKey}-${prev.nextKey}`
      const newTask = {
        id: uuidv4(),
        key,
        createdAt: new Date().toISOString(),
        updatedAt: new Date().toISOString(),
        comments: [],
        storyPoints: 0,
        labels: [],
        assignee: null,
        reporter: null,
        ...task,
      }
      return {
        ...prev,
        tasks: [...prev.tasks, newTask],
        nextKey: prev.nextKey + 1,
      }
    })
    setShowCreateModal(false)
  }, [])

  const updateTask = useCallback((taskId, updates) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t =>
        t.id === taskId ? { ...t, ...updates, updatedAt: new Date().toISOString() } : t
      ),
    }))
  }, [])

  const deleteTask = useCallback((taskId) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.filter(t => t.id !== taskId),
    }))
    setSelectedTask(null)
  }, [])

  const addComment = useCallback((taskId, text) => {
    setState(prev => ({
      ...prev,
      tasks: prev.tasks.map(t =>
        t.id === taskId
          ? {
              ...t,
              comments: [
                ...t.comments,
                {
                  id: uuidv4(),
                  author: { name: 'You', avatar: 'YO' },
                  text,
                  createdAt: new Date().toISOString(),
                },
              ],
              updatedAt: new Date().toISOString(),
            }
          : t
      ),
    }))
  }, [])

  const handleCreateInColumn = useCallback((columnId) => {
    setCreateInColumn(columnId)
    setShowCreateModal(true)
  }, [])

  const filteredTasks = state.tasks.filter(task => {
    if (searchQuery) {
      const q = searchQuery.toLowerCase()
      const matchesSearch = task.title.toLowerCase().includes(q)
        || task.key.toLowerCase().includes(q)
        || (task.description && task.description.toLowerCase().includes(q))
      if (!matchesSearch) return false
    }
    if (filterPriority && task.priority !== filterPriority) return false
    if (filterType && task.type !== filterType) return false
    if (filterAssignee) {
      if (filterAssignee === 'unassigned' && task.assignee) return false
      if (filterAssignee !== 'unassigned' && (!task.assignee || task.assignee.name !== filterAssignee)) return false
    }
    return true
  })

  const assignees = [...new Set(state.tasks.filter(t => t.assignee).map(t => t.assignee.name))]

  const hasActiveFilters = searchQuery || filterPriority || filterType || filterAssignee

  return (
    <div className="app">
      <Header
        projectName={state.projectName}
        onCreateTask={() => { setCreateInColumn(null); setShowCreateModal(true) }}
        searchQuery={searchQuery}
        onSearchChange={setSearchQuery}
        filterPriority={filterPriority}
        onFilterPriority={setFilterPriority}
        filterType={filterType}
        onFilterType={setFilterType}
        filterAssignee={filterAssignee}
        onFilterAssignee={setFilterAssignee}
        assignees={assignees}
        hasActiveFilters={hasActiveFilters}
        onClearFilters={() => { setSearchQuery(''); setFilterPriority(''); setFilterType(''); setFilterAssignee('') }}
        taskCount={state.tasks.length}
      />
      <Board
        columns={state.columns}
        tasks={filteredTasks}
        onMoveTask={moveTask}
        onSelectTask={setSelectedTask}
        onCreateInColumn={handleCreateInColumn}
      />
      {selectedTask && (
        <TaskModal
          task={selectedTask}
          onClose={() => setSelectedTask(null)}
          onUpdate={updateTask}
          onDelete={deleteTask}
          onAddComment={addComment}
          columns={state.columns}
        />
      )}
      {showCreateModal && (
        <CreateTaskModal
          onClose={() => setShowCreateModal(false)}
          onCreate={createTask}
          defaultStatus={createInColumn || 'todo'}
          columns={state.columns}
        />
      )}
    </div>
  )
}

export default App
