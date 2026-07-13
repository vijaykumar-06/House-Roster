import { PRIORITIES, LABELS, ISSUE_TYPES } from '../store'
import './TaskCard.css'

function TaskCard({ task, onSelect, onDragStart, onDragEnd }) {
  const priority = PRIORITIES.find(p => p.id === task.priority)
  const issueType = ISSUE_TYPES.find(t => t.id === task.type)
  const taskLabels = (task.labels || []).map(lid => LABELS.find(l => l.id === lid)).filter(Boolean)

  return (
    <div
      className="task-card"
      draggable
      onDragStart={(e) => onDragStart(e, task)}
      onDragEnd={onDragEnd}
      onClick={() => onSelect(task)}
    >
      {taskLabels.length > 0 && (
        <div className="task-labels">
          {taskLabels.map(label => (
            <span
              key={label.id}
              className="task-label"
              style={{ background: label.color, color: label.textColor }}
            >
              {label.name}
            </span>
          ))}
        </div>
      )}
      <p className="task-title">{task.title}</p>
      <div className="task-meta">
        <div className="task-meta-left">
          {issueType && (
            <span className="task-type" title={issueType.name}>
              {issueType.icon}
            </span>
          )}
          <span className="task-key">{task.key}</span>
        </div>
        <div className="task-meta-right">
          {priority && (
            <span
              className="task-priority"
              style={{ color: priority.color }}
              title={priority.label}
            >
              {priority.icon}
            </span>
          )}
          {task.storyPoints > 0 && (
            <span className="task-points">{task.storyPoints}</span>
          )}
          {task.assignee && (
            <span className="task-avatar" title={task.assignee.name}>
              {task.assignee.avatar}
            </span>
          )}
        </div>
      </div>
    </div>
  )
}

export default TaskCard
