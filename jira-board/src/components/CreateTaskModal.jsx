import { useState } from 'react'
import { PRIORITIES, LABELS, ISSUE_TYPES } from '../store'
import './CreateTaskModal.css'

function CreateTaskModal({ onClose, onCreate, defaultStatus, columns }) {
  const [title, setTitle] = useState('')
  const [description, setDescription] = useState('')
  const [status, setStatus] = useState(defaultStatus)
  const [priority, setPriority] = useState('medium')
  const [type, setType] = useState('task')
  const [labels, setLabels] = useState([])
  const [storyPoints, setStoryPoints] = useState(0)

  function handleSubmit(e) {
    e.preventDefault()
    if (!title.trim()) return
    onCreate({
      title: title.trim(),
      description: description.trim(),
      status,
      priority,
      type,
      labels,
      storyPoints,
    })
  }

  function handleLabelToggle(labelId) {
    setLabels(prev =>
      prev.includes(labelId) ? prev.filter(l => l !== labelId) : [...prev, labelId]
    )
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="create-modal" onClick={(e) => e.stopPropagation()}>
        <div className="create-header">
          <h2>Create Issue</h2>
          <button className="modal-close-btn" onClick={onClose}>×</button>
        </div>
        <form onSubmit={handleSubmit}>
          <div className="create-body">
            <div className="form-row">
              <label>Issue Type</label>
              <select value={type} onChange={(e) => setType(e.target.value)}>
                {ISSUE_TYPES.map(t => (
                  <option key={t.id} value={t.id}>{t.icon} {t.name}</option>
                ))}
              </select>
            </div>

            <div className="form-row">
              <label>Summary <span className="required">*</span></label>
              <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                placeholder="What needs to be done?"
                autoFocus
              />
            </div>

            <div className="form-row">
              <label>Description</label>
              <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                placeholder="Add a description..."
                rows={4}
              />
            </div>

            <div className="form-row-inline">
              <div className="form-row">
                <label>Status</label>
                <select value={status} onChange={(e) => setStatus(e.target.value)}>
                  {columns.map(col => (
                    <option key={col.id} value={col.id}>{col.title}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <label>Priority</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  {PRIORITIES.map(p => (
                    <option key={p.id} value={p.id}>{p.icon} {p.label}</option>
                  ))}
                </select>
              </div>

              <div className="form-row">
                <label>Story Points</label>
                <select value={storyPoints} onChange={(e) => setStoryPoints(parseInt(e.target.value))}>
                  {[0, 1, 2, 3, 5, 8, 13, 21].map(v => (
                    <option key={v} value={v}>{v === 0 ? 'None' : v}</option>
                  ))}
                </select>
              </div>
            </div>

            <div className="form-row">
              <label>Labels</label>
              <div className="create-labels">
                {LABELS.map(label => (
                  <button
                    key={label.id}
                    type="button"
                    className={`label-toggle ${labels.includes(label.id) ? 'active' : ''}`}
                    style={{
                      background: labels.includes(label.id) ? label.color : 'transparent',
                      color: labels.includes(label.id) ? label.textColor : 'var(--text-secondary)',
                      borderColor: labels.includes(label.id) ? 'transparent' : 'var(--border-color)',
                    }}
                    onClick={() => handleLabelToggle(label.id)}
                  >
                    {label.name}
                  </button>
                ))}
              </div>
            </div>
          </div>

          <div className="create-footer">
            <button type="button" className="btn-cancel" onClick={onClose}>Cancel</button>
            <button type="submit" className="btn-primary" disabled={!title.trim()}>
              Create Issue
            </button>
          </div>
        </form>
      </div>
    </div>
  )
}

export default CreateTaskModal
