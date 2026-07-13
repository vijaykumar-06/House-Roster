import { useState, useRef } from 'react'
import TaskCard from './TaskCard'
import './Board.css'

function Board({ columns, tasks, onMoveTask, onSelectTask, onCreateInColumn }) {
  const [draggedTask, setDraggedTask] = useState(null)
  const [dragOverColumn, setDragOverColumn] = useState(null)
  const dragCounter = useRef({})

  function handleDragStart(e, task) {
    setDraggedTask(task)
    e.dataTransfer.effectAllowed = 'move'
    e.dataTransfer.setData('text/plain', task.id)
    e.currentTarget.classList.add('dragging')
  }

  function handleDragEnd(e) {
    e.currentTarget.classList.remove('dragging')
    setDraggedTask(null)
    setDragOverColumn(null)
    dragCounter.current = {}
  }

  function handleDragEnter(e, columnId) {
    e.preventDefault()
    dragCounter.current[columnId] = (dragCounter.current[columnId] || 0) + 1
    setDragOverColumn(columnId)
  }

  function handleDragLeave(e, columnId) {
    dragCounter.current[columnId] = (dragCounter.current[columnId] || 0) - 1
    if (dragCounter.current[columnId] <= 0) {
      dragCounter.current[columnId] = 0
      if (dragOverColumn === columnId) {
        setDragOverColumn(null)
      }
    }
  }

  function handleDragOver(e) {
    e.preventDefault()
    e.dataTransfer.dropEffect = 'move'
  }

  function handleDrop(e, columnId) {
    e.preventDefault()
    dragCounter.current = {}
    setDragOverColumn(null)
    if (draggedTask && draggedTask.status !== columnId) {
      onMoveTask(draggedTask.id, columnId)
    }
    setDraggedTask(null)
  }

  return (
    <div className="board">
      {columns.map(column => {
        const columnTasks = tasks.filter(t => t.status === column.id)
        const isOver = dragOverColumn === column.id

        return (
          <div
            key={column.id}
            className={`column ${isOver ? 'drag-over' : ''}`}
            onDragEnter={(e) => handleDragEnter(e, column.id)}
            onDragLeave={(e) => handleDragLeave(e, column.id)}
            onDragOver={handleDragOver}
            onDrop={(e) => handleDrop(e, column.id)}
          >
            <div className="column-header">
              <div className="column-header-left">
                <span className="column-indicator" style={{ background: column.color }} />
                <h3 className="column-title">{column.title}</h3>
                <span className="column-count">{columnTasks.length}</span>
              </div>
              <button
                className="column-add-btn"
                onClick={() => onCreateInColumn(column.id)}
                title="Create issue"
              >
                +
              </button>
            </div>
            <div className="column-body">
              {columnTasks.map(task => (
                <TaskCard
                  key={task.id}
                  task={task}
                  onSelect={onSelectTask}
                  onDragStart={handleDragStart}
                  onDragEnd={handleDragEnd}
                />
              ))}
              {columnTasks.length === 0 && (
                <div className="column-empty">
                  {draggedTask ? 'Drop here' : 'No issues'}
                </div>
              )}
            </div>
          </div>
        )
      })}
    </div>
  )
}

export default Board
