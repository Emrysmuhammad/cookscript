import { Component, useEffect, useRef, useState } from 'react'

const STORAGE_KEY = 'week-6-deliverables-v1'
const FILTERS = ['All', 'Open', 'Complete']
const EXAMPLES = [
  { id: 'example-1', title: 'Review JSX, props, and state', week: 6, done: true },
  { id: 'example-2', title: 'Build the React deliverable tracker', week: 6, done: false },
  { id: 'example-3', title: 'Submit GitHub and live demo links', week: 6, done: false },
]

function readDeliverables() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved === null) return EXAMPLES
    const data = JSON.parse(saved)
    if (Array.isArray(data)) {
      return data.filter((item) => (
        item &&
        typeof item.id === 'string' &&
        typeof item.title === 'string' &&
        Number.isInteger(item.week) &&
        typeof item.done === 'boolean'
      ))
    }
  } catch {
    return EXAMPLES
  }
  return EXAMPLES
}

class ProgressSummary extends Component {
  componentDidMount() {
    this.originalTitle = document.title
    this.updateTitle()
  }

  componentDidUpdate(previousProps) {
    if (
      previousProps.completed !== this.props.completed ||
      previousProps.total !== this.props.total
    ) {
      this.updateTitle()
    }
  }

  componentWillUnmount() {
    document.title = this.originalTitle
  }

  updateTitle() {
    const { completed, total } = this.props
    document.title = `Deliverable Tracker · ${completed}/${total} complete`
  }

  render() {
    const { completed, total } = this.props
    return (
      <section className="progress-panel" aria-labelledby="progress-heading">
        <div className="progress-caption">
          <h2 id="progress-heading">Your progress</h2>
          <span aria-live="polite"><strong>{completed}</strong> of {total} complete</span>
        </div>
        <progress aria-labelledby="progress-heading" value={completed} max={total || 1} />
      </section>
    )
  }
}

function DeliverableCard({ item, onToggle, onEdit, onDelete }) {
  return (
    <li className={`task ${item.done ? 'task-done' : ''}`}>
      <label className="task-label">
        <input type="checkbox" checked={item.done} onChange={() => onToggle(item.id)} />
        <span>
          <span className="task-title">{item.title}</span>
          <span className="task-meta">Week {item.week} · {item.done ? 'Complete' : 'Open'}</span>
        </span>
      </label>
      <div className="task-actions">
        <button type="button" className="quiet" onClick={() => onEdit(item)}
          aria-label={`Edit ${item.title}`}>Edit</button>
        <button type="button" className="quiet danger" onClick={() => onDelete(item)}
          aria-label={`Delete ${item.title}`}>Delete</button>
      </div>
    </li>
  )
}

export default function App() {
  const [items, setItems] = useState(readDeliverables)
  const [title, setTitle] = useState('')
  const [week, setWeek] = useState('6')
  const [editingId, setEditingId] = useState(null)
  const [filter, setFilter] = useState('All')
  const [formError, setFormError] = useState('')
  const [storageError, setStorageError] = useState(false)
  const titleInput = useRef(null)

  useEffect(() => {
    try {
      localStorage.setItem(STORAGE_KEY, JSON.stringify(items))
      setStorageError(false)
    } catch {
      setStorageError(true)
    }
  }, [items])

  const completed = items.filter((item) => item.done).length
  const counts = { All: items.length, Open: items.length - completed, Complete: completed }
  const visibleItems = items.filter((item) => filter === 'All' || item.done === (filter === 'Complete'))
  const isEditing = editingId !== null

  function resetForm() {
    setTitle('')
    setWeek('6')
    setEditingId(null)
    setFormError('')
    titleInput.current?.focus()
  }

  function saveDeliverable(event) {
    event.preventDefault()
    const cleanTitle = title.trim()
    const weekNumber = Number(week)

    if (!cleanTitle) {
      setFormError('Enter a deliverable title.')
      titleInput.current?.focus()
      return
    }
    if (!Number.isInteger(weekNumber) || weekNumber < 1 || weekNumber > 52) {
      setFormError('Enter a week from 1 to 52.')
      return
    }

    if (isEditing) {
      setItems((current) => current.map((item) => (
        item.id === editingId ? { ...item, title: cleanTitle, week: weekNumber } : item
      )))
    } else {
      const newItem = { id: crypto.randomUUID(), title: cleanTitle, week: weekNumber, done: false }
      setItems((current) => [newItem, ...current])
      if (filter === 'Complete') setFilter('Open')
    }
    resetForm()
  }

  function toggleDeliverable(id) {
    setItems((current) => current.map((item) => (
      item.id === id ? { ...item, done: !item.done } : item
    )))
  }

  function editDeliverable(item) {
    setEditingId(item.id)
    setTitle(item.title)
    setWeek(String(item.week))
    setFormError('')
    titleInput.current?.focus()
  }

  function deleteDeliverable(item) {
    if (!window.confirm(`Delete "${item.title}"?`)) return
    setItems((current) => current.filter((entry) => entry.id !== item.id))
    if (editingId === item.id) resetForm()
  }

  return (
    <>
      <header className="hero">
        <div className="shell hero-content">
          <p className="eyebrow">Flexisub internship · Week 6</p>
          <h1>Deliverable<br /> tracker</h1>
          <p className="hero-description">Plan your weekly work and keep track of what’s ready to submit.</p>
        </div>
      </header>
      <main className="shell dashboard">
        <ProgressSummary completed={completed} total={items.length} />
        {storageError && <p className="message" role="status">Browser storage is unavailable. Changes may be lost when you refresh.</p>}
        <section className="panel" aria-labelledby="form-heading">
          <h2 id="form-heading">{isEditing ? 'Edit deliverable' : 'Add a deliverable'}</h2>
          <form onSubmit={saveDeliverable}>
            <div className="form-grid">
              <label className="field">
                Deliverable title
                <input id="deliverable-title" ref={titleInput} value={title} maxLength={100}
                  placeholder="e.g. Build a React app" required onChange={(event) => setTitle(event.target.value)} />
              </label>
              <label className="field">
                Week
                <input type="number" value={week} min="1" max="52" required
                  onChange={(event) => setWeek(event.target.value)} />
              </label>
              <button type="submit" className="primary">{isEditing ? 'Save changes' : 'Add deliverable'}</button>
            </div>
            {isEditing && <button type="button" className="quiet cancel" onClick={resetForm}>Cancel editing</button>}
            {formError && <p className="message" role="alert">{formError}</p>}
          </form>
        </section>
        <section className="panel task-panel" aria-labelledby="tasks-heading">
          <div className="section-header">
            <h2 id="tasks-heading">Your deliverables</h2>
            <div className="filters" role="group" aria-label="Filter deliverables">
              {FILTERS.map((name) => (
                <button key={name} type="button" aria-pressed={filter === name} onClick={() => setFilter(name)}>
                  {name} <span>{counts[name]}</span>
                </button>
              ))}
            </div>
          </div>
          {visibleItems.length > 0 ? (
            <ul className="task-list">
              {visibleItems.map((item) => (
                <DeliverableCard key={item.id} item={item} onToggle={toggleDeliverable}
                  onEdit={editDeliverable} onDelete={deleteDeliverable} />
              ))}
            </ul>
          ) : (
            <p className="empty">
              {items.length === 0 ? 'Add a deliverable above to get started.' : `No ${filter.toLowerCase()} deliverables.`}
            </p>
          )}
        </section>
      </main>
      <footer className="shell footer">
        <p>Arab Muhammad · Week 6 React project</p>
        <p>Deliverables are saved in this browser.</p>
      </footer>
    </>
  )
}
