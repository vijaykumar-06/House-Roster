import { useState } from 'react'
import { PRIORITIES, LABELS, ISSUE_TYPES } from '../store'
import './TaskModal.css'

function TaskModal({ task, onClose, onUpdate, onDelete, onAddComment, columns }) {
  const [isEditingTitle, setIsEditingTitle] = useState(false)
  const [editTitle, setEditTitle] = useState(task.title)
  const [isEditingDesc, setIsEditingDesc] = useState(false)
  const [editDesc, setEditDesc] = useState(task.description || '')
  const [commentText, setCommentText] = useState('')
  const [showDeleteConfirm, setShowDeleteConfirm] = useState(false)

  const priority = PRIORITIES.find(p => p.id === task.priority)
  const issueType = ISSUE_TYPES.find(t => t.id === task.type)
  const taskLabels = (task.labels || []).map(lid => LABELS.find(l => l.id === lid)).filter(Boolean)

  function handleSaveTitle() {
    if (editTitle.trim()) {
      onUpdate(task.id, { title: editTitle.trim() })
    }
    setIsEditingTitle(false)
  }

  function handleSaveDesc() {
    onUpdate(task.id, { description: editDesc })
    setIsEditingDesc(false)
  }

  function handleAddComment() {
    if (commentText.trim()) {
      onAddComment(task.id, commentText.trim())
      setCommentText('')
    }
  }

  function handleLabelToggle(labelId) {
    const currentLabels = task.labels || []
    const newLabels = currentLabels.includes(labelId)
      ? currentLabels.filter(l => l !== labelId)
      : [...currentLabels, labelId]
    onUpdate(task.id, { labels: newLabels })
  }

  function formatDate(dateStr) {
    const date = new Date(dateStr)
    const now = new Date()
    const diffMs = now - date
    const diffMins = Math.floor(diffMs / 60000)
    const diffHours = Math.floor(diffMs / 3600000)
    const diffDays = Math.floor(diffMs / 86400000)

    if (diffMins < 1) return 'Just now'
    if (diffMins < 60) return `${diffMins}m ago`
    if (diffHours < 24) return `${diffHours}h ago`
    if (diffDays < 7) return `${diffDays}d ago`
    return date.toLocaleDateString()
  }

  return (
    <div className="modal-overlay" onClick={onClose}>
      <div className="modal" onClick={(e) => e.stopPropagation()}>
        <div className="modal-header">
          <div className="modal-header-left">
            {issueType && <span className="modal-type">{issueType.icon}</span>}
            <span className="modal-key">{task.key}</span>
          </div>
          <div className="modal-header-right">
            <button className="modal-delete-btn" onClick={() => setShowDeleteConfirm(true)} title="Delete">
              <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
                <path d="M3 6h18M19 6v14a2 2 0 01-2 2H7a2 2 0 01-2-2V6m3 0V4a2 2 0 012-2h4a2 2 0 012 2v2" />
              </svg>
            </button>
            <button className="modal-close-btn" onClick={onClose}>×</button>
          </div>
        </div>

        {showDeleteConfirm && (
          <div className="delete-confirm">
            <p>Delete this issue? This cannot be undone.</p>
            <div className="delete-confirm-actions">
              <button className="btn-cancel" onClick={() => setShowDeleteConfirm(false)}>Cancel</button>
              <button className="btn-delete" onClick={() => onDelete(task.id)}>Delete</button>
            </div>
          </div>
        )}

        <div className="modal-body">
          <div className="modal-main">
            <div className="modal-title-section">
              {isEditingTitle ? (
                <input
                  className="modal-title-input"
                  value={editTitle}
                  onChange={(e) => setEditTitle(e.target.value)}
                  onBlur={handleSaveTitle}
                  onKeyDown={(e) => { if (e.key === 'Enter') handleSaveTitle(); if (e.key === 'Escape') { setEditTitle(task.title); setIsEditingTitle(false) } }}
                  autoFocus
                />
              ) : (
                <h2
                  className="modal-title"
                  onClick={() => setIsEditingTitle(true)}
                  title="Click to edit"
                >
                  {task.title}
                </h2>
              )}
            </div>

            <div className="modal-description-section">
              <h4>Description</h4>
              {isEditingDesc ? (
                <div className="desc-editor">
                  <textarea
                    value={editDesc}
                    onChange={(e) => setEditDesc(e.target.value)}
                    placeholder="Add a description..."
                    rows={4}
                    autoFocus
                  />
                  <div className="desc-editor-actions">
                    <button className="btn-primary" onClick={handleSaveDesc}>Save</button>
                    <button className="btn-cancel" onClick={() => { setEditDesc(task.description || ''); setIsEditingDesc(false) }}>Cancel</button>
                  </div>
                </div>
              ) : (
                <p
                  className={`modal-description ${!task.description ? 'placeholder' : ''}`}
                  onClick={() => setIsEditingDesc(true)}
                >
                  {task.description || 'Click to add a description...'}
                </p>
              )}
            </div>

            <div className="modal-comments-section">
              <h4>Activity</h4>
              <div className="comment-input">
                <span className="comment-avatar">YO</span>
                <div className="comment-input-body">
                  <textarea
                    value={commentText}
                    onChange={(e) => setCommentText(e.target.value)}
                    placeholder="Add a comment..."
                    rows={2}
                    onKeyDown={(e) => { if (e.key === 'Enter' && (e.metaKey || e.ctrlKey)) handleAddComment() }}
                  />
                  {commentText && (
                    <button className="btn-primary btn-sm" onClick={handleAddComment}>
                      Save
                    </button>
                  )}
                </div>
              </div>
              <div className="comments-list">
                {(task.comments || []).map(comment => (
                  <div key={comment.id} className="comment">
                    <span className="comment-avatar">{comment.author.avatar}</span>
                    <div className="comment-body">
                      <div className="comment-header">
                        <strong>{comment.author.name}</strong>
                        <span className="comment-time">{formatDate(comment.createdAt)}</span>
                      </div>
                      <p>{comment.text}</p>
                    </div>
                  </div>
                ))}
                {(!task.comments || task.comments.length === 0) && (
                  <p className="no-comments">No comments yet</p>
                )}
              </div>
            </div>
          </div>

          <div className="modal-sidebar">
            <div className="sidebar-field">
              <label>Status</label>
              <select
                value={task.status}
                onChange={(e) => onUpdate(task.id, { status: e.target.value })}
              >
                {columns.map(col => (
                  <option key={col.id} value={col.id}>{col.title}</option>
                ))}
              </select>
            </div>

            <div className="sidebar-field">
              <label>Priority</label>
              <select
                value={task.priority}
                onChange={(e) => onUpdate(task.id, { priority: e.target.value })}
              >
                {PRIORITIES.map(p => (
                  <option key={p.id} value={p.id}>{p.icon} {p.label}</option>
                ))}
              </select>
            </div>

            <div className="sidebar-field">
              <label>Type</label>
              <select
                value={task.type}
                onChange={(e) => onUpdate(task.id, { type: e.target.value })}
              >
                {ISSUE_TYPES.map(t => (
                  <option key={t.id} value={t.id}>{t.icon} {t.name}</option>
                ))}
              </select>
            </div>

            <div className="sidebar-field">
              <label>Story Points</label>
              <select
                value={task.storyPoints || 0}
                onChange={(e) => onUpdate(task.id, { storyPoints: parseInt(e.target.value) })}
              >
                {[0, 1, 2, 3, 5, 8, 13, 21].map(v => (
                  <option key={v} value={v}>{v === 0 ? 'None' : v}</option>
                ))}
              </select>
            </div>

            <div className="sidebar-field">
              <label>Assignee</label>
              <div className="assignee-display">
                {task.assignee ? (
                  <div className="assignee-info">
                    <span className="sidebar-avatar">{task.assignee.avatar}</span>
                    <span>{task.assignee.name}</span>
                  </div>
                ) : (
                  <span className="unassigned">Unassigned</span>
                )}
              </div>
            </div>

            <div className="sidebar-field">
              <label>Labels</label>
              <div className="labels-list">
                {LABELS.map(label => (
                  <button
                    key={label.id}
                    className={`label-toggle ${(task.labels || []).includes(label.id) ? 'active' : ''}`}
                    style={{
                      background: (task.labels || []).includes(label.id) ? label.color : 'transparent',
                      color: (task.labels || []).includes(label.id) ? label.textColor : 'var(--text-secondary)',
                      borderColor: (task.labels || []).includes(label.id) ? 'transparent' : 'var(--border-color)',
                    }}
                    onClick={() => handleLabelToggle(label.id)}
                  >
                    {label.name}
                  </button>
                ))}
              </div>
            </div>

            <div className="sidebar-dates">
              <div className="date-row">
                <span>Created</span>
                <span>{formatDate(task.createdAt)}</span>
              </div>
              <div className="date-row">
                <span>Updated</span>
                <span>{formatDate(task.updatedAt)}</span>
              </div>
            </div>
          </div>
        </div>
      </div>
    </div>
  )
}

export default TaskModal
