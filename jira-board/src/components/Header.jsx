import { useState } from 'react'
import { PRIORITIES, ISSUE_TYPES } from '../store'
import './Header.css'

function Header({
  projectName,
  onCreateTask,
  searchQuery,
  onSearchChange,
  filterPriority,
  onFilterPriority,
  filterType,
  onFilterType,
  filterAssignee,
  onFilterAssignee,
  assignees,
  hasActiveFilters,
  onClearFilters,
  taskCount,
}) {
  const [showFilters, setShowFilters] = useState(false)

  return (
    <header className="header">
      <div className="header-top">
        <div className="header-left">
          <div className="logo">
            <span className="logo-icon">📋</span>
            <h1>{projectName}</h1>
          </div>
          <span className="task-count">{taskCount} issues</span>
        </div>
        <div className="header-right">
          <button className="btn-create" onClick={onCreateTask}>
            <span>+</span> Create
          </button>
        </div>
      </div>
      <div className="header-controls">
        <div className="search-bar">
          <svg className="search-icon" viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <circle cx="11" cy="11" r="8" />
            <path d="M21 21l-4.35-4.35" />
          </svg>
          <input
            type="text"
            placeholder="Search issues..."
            value={searchQuery}
            onChange={(e) => onSearchChange(e.target.value)}
          />
          {searchQuery && (
            <button className="search-clear" onClick={() => onSearchChange('')}>
              ×
            </button>
          )}
        </div>
        <button
          className={`btn-filter ${showFilters ? 'active' : ''}`}
          onClick={() => setShowFilters(!showFilters)}
        >
          <svg viewBox="0 0 24 24" width="16" height="16" fill="none" stroke="currentColor" strokeWidth="2">
            <path d="M22 3H2l8 9.46V19l4 2v-8.54L22 3z" />
          </svg>
          Filter
          {hasActiveFilters && <span className="filter-badge" />}
        </button>
        {hasActiveFilters && (
          <button className="btn-clear-filters" onClick={onClearFilters}>
            Clear filters
          </button>
        )}
      </div>
      {showFilters && (
        <div className="filters-row">
          <div className="filter-group">
            <label>Priority</label>
            <select value={filterPriority} onChange={(e) => onFilterPriority(e.target.value)}>
              <option value="">All</option>
              {PRIORITIES.map(p => (
                <option key={p.id} value={p.id}>{p.icon} {p.label}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Type</label>
            <select value={filterType} onChange={(e) => onFilterType(e.target.value)}>
              <option value="">All</option>
              {ISSUE_TYPES.map(t => (
                <option key={t.id} value={t.id}>{t.icon} {t.name}</option>
              ))}
            </select>
          </div>
          <div className="filter-group">
            <label>Assignee</label>
            <select value={filterAssignee} onChange={(e) => onFilterAssignee(e.target.value)}>
              <option value="">All</option>
              <option value="unassigned">Unassigned</option>
              {assignees.map(a => (
                <option key={a} value={a}>{a}</option>
              ))}
            </select>
          </div>
        </div>
      )}
    </header>
  )
}

export default Header
