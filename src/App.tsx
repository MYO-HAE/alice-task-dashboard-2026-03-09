import { useState } from 'react'
import './App.css'

interface Task {
  id: string
  title: string
  status: 'Todo' | 'In Progress' | 'Done' | 'Review' | 'No Status'
  priority: 'P0' | 'P1' | 'P2' | 'P3' | null
  project: string
  lastEdited: string
  daysStale: number
}

// Mock data based on actual outcomes.jsonl data
const MOCK_TASKS: Task[] = [
  { id: '1', title: 'Fix Notion API PUT endpoint for marking tasks Done', status: 'Todo', priority: 'P0', project: 'ALICE System', lastEdited: '2026-03-08', daysStale: 2 },
  { id: '2', title: 'Archive stale tasks from February', status: 'Todo', priority: 'P1', project: 'ALICE System', lastEdited: '2026-03-01', daysStale: 8 },
  { id: '3', title: 'Clean up Grants DB - 17 untitled items', status: 'Todo', priority: 'P1', project: 'Ops', lastEdited: '2026-03-05', daysStale: 4 },
  { id: '4', title: 'Clean up Leads DB - missing follow-up data', status: 'Todo', priority: 'P1', project: 'Ops', lastEdited: '2026-03-05', daysStale: 4 },
  { id: '5', title: 'Build nightly build automation dashboard', status: 'In Progress', priority: 'P0', project: 'ALICE System', lastEdited: '2026-03-09', daysStale: 0 },
  { id: '6', title: 'Review Ark Academy pilot program feedback', status: 'Todo', priority: 'P2', project: 'Ark Academy', lastEdited: '2026-03-07', daysStale: 2 },
  { id: '7', title: 'Draft grant application for Oilyburger', status: 'Todo', priority: 'P1', project: 'Oilyburger', lastEdited: '2026-02-28', daysStale: 9 },
  { id: '8', title: 'Set up Woojoosnt client onboarding flow', status: 'Todo', priority: 'P2', project: 'Woojoosnt', lastEdited: '2026-03-06', daysStale: 3 },
  { id: '9', title: 'Configure multi-agent roster in OpenClaw', status: 'Done', priority: 'P0', project: 'ALICE System', lastEdited: '2026-02-03', daysStale: 34 },
  { id: '10', title: 'Create Second Brain Notion structure', status: 'Done', priority: 'P1', project: 'Ops', lastEdited: '2026-02-03', daysStale: 34 },
  { id: '11', title: 'Implement heartbeat summarizer', status: 'Todo', priority: 'P2', project: 'ALICE System', lastEdited: '2026-02-15', daysStale: 22 },
  { id: '12', title: 'Build sales follow-up engine', status: 'Todo', priority: 'P2', project: 'Woojoosnt', lastEdited: '2026-02-20', daysStale: 17 },
]

function App() {
  const [tasks, setTasks] = useState<Task[]>(MOCK_TASKS)
  const [filter, setFilter] = useState<'all' | 'stale' | 'p0p1'>('all')
  const [completedCount, setCompletedCount] = useState(0)

  const toggleTaskStatus = (id: string) => {
    setTasks(prev => prev.map(task => {
      if (task.id === id) {
        const newStatus = task.status === 'Done' ? 'Todo' : 'Done'
        if (newStatus === 'Done' && task.status !== 'Done') {
          setCompletedCount(c => c + 1)
        } else if (newStatus === 'Todo' && task.status === 'Done') {
          setCompletedCount(c => c - 1)
        }
        return { ...task, status: newStatus }
      }
      return task
    }))
  }

  const filteredTasks = tasks.filter(task => {
    if (filter === 'stale') return task.daysStale > 7 && task.status !== 'Done'
    if (filter === 'p0p1') return (task.priority === 'P0' || task.priority === 'P1') && task.status !== 'Done'
    return true
  })

  const stats = {
    total: tasks.length,
    done: tasks.filter(t => t.status === 'Done').length,
    todo: tasks.filter(t => t.status === 'Todo').length,
    inProgress: tasks.filter(t => t.status === 'In Progress').length,
    stale: tasks.filter(t => t.daysStale > 7 && t.status !== 'Done').length,
    p0p1Open: tasks.filter(t => (t.priority === 'P0' || t.priority === 'P1') && t.status !== 'Done').length
  }

  const getPriorityColor = (p: string | null) => {
    switch (p) {
      case 'P0': return 'bg-red-500 text-white'
      case 'P1': return 'bg-orange-500 text-white'
      case 'P2': return 'bg-yellow-500 text-black'
      case 'P3': return 'bg-gray-400 text-white'
      default: return 'bg-gray-300 text-black'
    }
  }

  const getStatusColor = (s: string) => {
    switch (s) {
      case 'Done': return 'text-green-600'
      case 'In Progress': return 'text-blue-600'
      case 'Review': return 'text-purple-600'
      default: return 'text-gray-600'
    }
  }

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-900 via-slate-800 to-slate-900 text-white p-6">
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-8">
          <h1 className="text-4xl font-bold mb-2 bg-gradient-to-r from-blue-400 to-purple-500 bg-clip-text text-transparent">
            Task Command Center
          </h1>
          <p className="text-slate-400">Visualize, prioritize, and execute. Built for David's workflow.</p>
        </div>

        {/* Stats Grid */}
        <div className="grid grid-cols-2 md:grid-cols-3 lg:grid-cols-6 gap-4 mb-8">
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="text-3xl font-bold text-white">{stats.total}</div>
            <div className="text-sm text-slate-400">Total Tasks</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="text-3xl font-bold text-green-400">{stats.done}</div>
            <div className="text-sm text-slate-400">Completed</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="text-3xl font-bold text-yellow-400">{stats.todo}</div>
            <div className="text-sm text-slate-400">To Do</div>
          </div>
          <div className="bg-slate-800/50 backdrop-blur rounded-xl p-4 border border-slate-700">
            <div className="text-3xl font-bold text-blue-400">{stats.inProgress}</div>
            <div className="text-sm text-slate-400">In Progress</div>
          </div>
          <div className="bg-red-900/30 backdrop-blur rounded-xl p-4 border border-red-700/50">
            <div className="text-3xl font-bold text-red-400">{stats.stale}</div>
            <div className="text-sm text-red-300">Stale (&gt;7d)</div>
          </div>
          <div className="bg-orange-900/30 backdrop-blur rounded-xl p-4 border border-orange-700/50">
            <div className="text-3xl font-bold text-orange-400">{stats.p0p1Open}</div>
            <div className="text-sm text-orange-300">P0/P1 Open</div>
          </div>
        </div>

        {/* Filters */}
        <div className="flex gap-3 mb-6">
          <button
            onClick={() => setFilter('all')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'all' 
                ? 'bg-blue-600 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            All Tasks
          </button>
          <button
            onClick={() => setFilter('p0p1')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'p0p1' 
                ? 'bg-orange-600 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            P0/P1 Priority
          </button>
          <button
            onClick={() => setFilter('stale')}
            className={`px-4 py-2 rounded-lg font-medium transition-all ${
              filter === 'stale' 
                ? 'bg-red-600 text-white' 
                : 'bg-slate-700 text-slate-300 hover:bg-slate-600'
            }`}
          >
            Stale Tasks
          </button>
        </div>

        {/* Quick Actions */}
        {completedCount > 0 && (
          <div className="mb-6 p-4 bg-green-900/30 border border-green-700/50 rounded-xl flex items-center justify-between">
            <span className="text-green-300">
              {completedCount} task{completedCount > 1 ? 's' : ''} marked as done!
            </span>
            <button 
              onClick={() => { setCompletedCount(0); alert('Tasks would be synced to Notion here') }}
              className="px-4 py-2 bg-green-600 hover:bg-green-500 rounded-lg font-medium transition-colors"
            >
              Sync to Notion
            </button>
          </div>
        )}

        {/* Task List */}
        <div className="bg-slate-800/30 backdrop-blur rounded-xl border border-slate-700 overflow-hidden">
          <div className="grid grid-cols-12 gap-4 p-4 bg-slate-800/80 text-slate-400 text-sm font-medium border-b border-slate-700">
            <div className="col-span-1">Done</div>
            <div className="col-span-5">Task</div>
            <div className="col-span-2">Project</div>
            <div className="col-span-1">Priority</div>
            <div className="col-span-2">Status</div>
            <div className="col-span-1">Age</div>
          </div>
          
          <div className="divide-y divide-slate-700/50">
            {filteredTasks.map(task => (
              <div 
                key={task.id} 
                className={`grid grid-cols-12 gap-4 p-4 items-center transition-all hover:bg-slate-700/30 ${
                  task.status === 'Done' ? 'opacity-50' : ''
                } ${task.daysStale > 7 && task.status !== 'Done' ? 'bg-red-900/10' : ''}`}
              >
                <div className="col-span-1">
                  <button
                    onClick={() => toggleTaskStatus(task.id)}
                    className={`w-6 h-6 rounded border-2 flex items-center justify-center transition-all ${
                      task.status === 'Done' 
                        ? 'bg-green-500 border-green-500' 
                        : 'border-slate-500 hover:border-green-400'
                    }`}
                  >
                    {task.status === 'Done' && (
                      <svg className="w-4 h-4 text-white" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                        <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={3} d="M5 13l4 4L19 7" />
                      </svg>
                    )}
                  </button>
                </div>
                <div className={`col-span-5 font-medium ${task.status === 'Done' ? 'line-through text-slate-500' : 'text-white'}`}>
                  {task.title}
                </div>
                <div className="col-span-2 text-slate-400 text-sm">{task.project}</div>
                <div className="col-span-1">
                  {task.priority && (
                    <span className={`inline-block px-2 py-1 rounded text-xs font-bold ${getPriorityColor(task.priority)}`}>
                      {task.priority}
                    </span>
                  )}
                </div>
                <div className={`col-span-2 text-sm font-medium ${getStatusColor(task.status)}`}>
                  {task.status}
                </div>
                <div className="col-span-1 text-slate-400 text-sm">
                  {task.daysStale > 0 ? (
                    <span className={task.daysStale > 7 ? 'text-red-400 font-medium' : ''}>
                      {task.daysStale}d
                    </span>
                  ) : (
                    'Today'
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>

        {filteredTasks.length === 0 && (
          <div className="text-center py-12 text-slate-500">
            No tasks match the current filter.
          </div>
        )}

        {/* Footer */}
        <div className="mt-8 text-center text-slate-500 text-sm">
          <p>Built by Alice | Nightly Build 2026-03-09</p>
          <p className="mt-1">Next: Connect to live Notion API for real-time sync</p>
        </div>
      </div>
    </div>
  )
}

export default App
