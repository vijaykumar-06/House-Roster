import { v4 as uuidv4 } from 'uuid'

const STORAGE_KEY = 'taskflow-data'

const DEFAULT_COLUMNS = [
  { id: 'todo', title: 'TO DO', color: '#dfe1e6' },
  { id: 'in-progress', title: 'IN PROGRESS', color: '#0052cc' },
  { id: 'in-review', title: 'IN REVIEW', color: '#ff991f' },
  { id: 'done', title: 'DONE', color: '#36b37e' },
]

const PRIORITIES = [
  { id: 'highest', label: 'Highest', color: '#cd1316', icon: '⬆⬆' },
  { id: 'high', label: 'High', color: '#e97f33', icon: '⬆' },
  { id: 'medium', label: 'Medium', color: '#ffab00', icon: '⬛' },
  { id: 'low', label: 'Low', color: '#2684ff', icon: '⬇' },
  { id: 'lowest', label: 'Lowest', color: '#57d9a3', icon: '⬇⬇' },
]

const LABELS = [
  { id: 'bug', name: 'Bug', color: '#ffebe6', textColor: '#bf2600' },
  { id: 'feature', name: 'Feature', color: '#deebff', textColor: '#0747a6' },
  { id: 'improvement', name: 'Improvement', color: '#e3fcef', textColor: '#006644' },
  { id: 'task', name: 'Task', color: '#eae6ff', textColor: '#403294' },
  { id: 'story', name: 'Story', color: '#e6fcff', textColor: '#008da6' },
  { id: 'urgent', name: 'Urgent', color: '#ffebe6', textColor: '#bf2600' },
]

const ISSUE_TYPES = [
  { id: 'story', name: 'Story', icon: '📗', color: '#36b37e' },
  { id: 'task', name: 'Task', icon: '✅', color: '#4c9aff' },
  { id: 'bug', name: 'Bug', icon: '🐛', color: '#cd1316' },
  { id: 'epic', name: 'Epic', icon: '⚡', color: '#904ee2' },
  { id: 'subtask', name: 'Sub-task', icon: '📎', color: '#4c9aff' },
]

const SAMPLE_TASKS = [
  {
    id: uuidv4(),
    key: 'TF-1',
    title: 'Set up project infrastructure',
    description: 'Initialize the project with proper tooling, linting, and CI/CD pipeline configuration.',
    status: 'done',
    priority: 'high',
    type: 'task',
    labels: ['task'],
    assignee: { name: 'Alex Chen', avatar: 'AC' },
    reporter: { name: 'Sarah Kim', avatar: 'SK' },
    storyPoints: 5,
    createdAt: new Date(Date.now() - 7 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    comments: [
      { id: uuidv4(), author: { name: 'Sarah Kim', avatar: 'SK' }, text: 'Looks great! CI pipeline is running smoothly.', createdAt: new Date(Date.now() - 2 * 86400000).toISOString() }
    ],
  },
  {
    id: uuidv4(),
    key: 'TF-2',
    title: 'Design system components',
    description: 'Create reusable UI component library with buttons, inputs, cards, and modals.',
    status: 'in-review',
    priority: 'high',
    type: 'story',
    labels: ['feature'],
    assignee: { name: 'Jordan Lee', avatar: 'JL' },
    reporter: { name: 'Alex Chen', avatar: 'AC' },
    storyPoints: 8,
    createdAt: new Date(Date.now() - 5 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 1 * 86400000).toISOString(),
    comments: [],
  },
  {
    id: uuidv4(),
    key: 'TF-3',
    title: 'User authentication flow',
    description: 'Implement login, registration, and password reset functionality with OAuth support.',
    status: 'in-progress',
    priority: 'highest',
    type: 'story',
    labels: ['feature', 'urgent'],
    assignee: { name: 'Sarah Kim', avatar: 'SK' },
    reporter: { name: 'Alex Chen', avatar: 'AC' },
    storyPoints: 13,
    createdAt: new Date(Date.now() - 4 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    comments: [
      { id: uuidv4(), author: { name: 'Alex Chen', avatar: 'AC' }, text: 'Please make sure we support Google and GitHub OAuth.', createdAt: new Date(Date.now() - 3 * 86400000).toISOString() }
    ],
  },
  {
    id: uuidv4(),
    key: 'TF-4',
    title: 'Fix navigation menu overflow on mobile',
    description: 'The navigation menu items overflow on screens smaller than 375px.',
    status: 'in-progress',
    priority: 'medium',
    type: 'bug',
    labels: ['bug'],
    assignee: { name: 'Alex Chen', avatar: 'AC' },
    reporter: { name: 'Jordan Lee', avatar: 'JL' },
    storyPoints: 3,
    createdAt: new Date(Date.now() - 3 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    comments: [],
  },
  {
    id: uuidv4(),
    key: 'TF-5',
    title: 'API rate limiting implementation',
    description: 'Add rate limiting middleware to prevent API abuse. Configure per-endpoint limits.',
    status: 'todo',
    priority: 'high',
    type: 'task',
    labels: ['improvement'],
    assignee: null,
    reporter: { name: 'Sarah Kim', avatar: 'SK' },
    storyPoints: 5,
    createdAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 2 * 86400000).toISOString(),
    comments: [],
  },
  {
    id: uuidv4(),
    key: 'TF-6',
    title: 'Dashboard analytics widgets',
    description: 'Build dashboard with charts for sprint velocity, burndown, and team workload.',
    status: 'todo',
    priority: 'medium',
    type: 'epic',
    labels: ['feature'],
    assignee: { name: 'Jordan Lee', avatar: 'JL' },
    reporter: { name: 'Alex Chen', avatar: 'AC' },
    storyPoints: 21,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    comments: [],
  },
  {
    id: uuidv4(),
    key: 'TF-7',
    title: 'Database connection pooling',
    description: 'Optimize database connections with proper pooling configuration.',
    status: 'todo',
    priority: 'low',
    type: 'improvement',
    labels: ['improvement'],
    assignee: null,
    reporter: { name: 'Sarah Kim', avatar: 'SK' },
    storyPoints: 3,
    createdAt: new Date(Date.now() - 86400000).toISOString(),
    updatedAt: new Date(Date.now() - 86400000).toISOString(),
    comments: [],
  },
  {
    id: uuidv4(),
    key: 'TF-8',
    title: 'Email notification system',
    description: 'Set up transactional email service for notifications, invites, and alerts.',
    status: 'todo',
    priority: 'medium',
    type: 'story',
    labels: ['feature'],
    assignee: { name: 'Sarah Kim', avatar: 'SK' },
    reporter: { name: 'Jordan Lee', avatar: 'JL' },
    storyPoints: 8,
    createdAt: new Date().toISOString(),
    updatedAt: new Date().toISOString(),
    comments: [],
  },
]

function loadData() {
  try {
    const saved = localStorage.getItem(STORAGE_KEY)
    if (saved) return JSON.parse(saved)
  } catch {}
  return null
}

function saveData(data) {
  localStorage.setItem(STORAGE_KEY, JSON.stringify(data))
}

function getInitialState() {
  const saved = loadData()
  if (saved) return saved
  return {
    tasks: SAMPLE_TASKS,
    columns: DEFAULT_COLUMNS,
    nextKey: 9,
    projectName: 'TaskFlow',
    projectKey: 'TF',
  }
}

export {
  DEFAULT_COLUMNS,
  PRIORITIES,
  LABELS,
  ISSUE_TYPES,
  getInitialState,
  saveData,
}
