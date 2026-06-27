import React, { useState, useEffect } from 'react';
import { 
  CheckCircle2, 
  Circle, 
  Trash2, 
  Plus, 
  Search, 
  Calendar, 
  Tag, 
  AlertCircle, 
  Filter, 
  Clock, 
  ListTodo,
  Check
} from 'lucide-react';

const CATEGORIES = ['Work', 'Personal', 'Shopping', 'Health', 'Finance', 'Others'];
const PRIORITIES = [
  { level: 'High', color: '#ff4d4f' },
  { level: 'Medium', color: '#ffa940' },
  { level: 'Low', color: '#52c41a' }
];

export default function App() {
  // --- States ---
  const [todos, setTodos] = useState(() => {
    const saved = localStorage.getItem('taskflow_todos');
    if (saved) {
      try {
        return JSON.parse(saved);
      } catch (e) {
        return [];
      }
    }
    return [
      {
        id: '1',
        text: 'Review project architecture guidelines',
        completed: false,
        category: 'Work',
        priority: 'High',
        dueDate: new Date(Date.now() + 86400000).toISOString().split('T')[0], // Tomorrow
        createdAt: new Date().toISOString()
      },
      {
        id: '2',
        text: 'Buy groceries for the week',
        completed: true,
        category: 'Shopping',
        priority: 'Medium',
        dueDate: new Date().toISOString().split('T')[0], // Today
        createdAt: new Date(Date.now() - 86400000).toISOString()
      },
      {
        id: '3',
        text: 'Morning cardiovascular workout',
        completed: false,
        category: 'Health',
        priority: 'Low',
        dueDate: '',
        createdAt: new Date(Date.now() - 172800000).toISOString()
      }
    ];
  });

  const [text, setText] = useState('');
  const [category, setCategory] = useState('Work');
  const [priority, setPriority] = useState('Medium');
  const [dueDate, setDueDate] = useState('');
  
  // Filter and Search States
  const [search, setSearch] = useState('');
  const [filterStatus, setFilterStatus] = useState('All'); // All, Active, Completed
  const [filterCategory, setFilterCategory] = useState('All'); // All, Work, Personal, etc.
  const [sortBy, setSortBy] = useState('dueDate'); // dueDate, priority, createdAt

  // --- Effects ---
  useEffect(() => {
    localStorage.setItem('taskflow_todos', JSON.stringify(todos));
  }, [todos]);

  // --- Actions ---
  const handleAddTodo = (e) => {
    e.preventDefault();
    if (!text.trim()) return;

    const newTodo = {
      id: Date.now().toString(),
      text: text.trim(),
      completed: false,
      category,
      priority,
      dueDate,
      createdAt: new Date().toISOString()
    };

    setTodos([newTodo, ...todos]);
    setText('');
    setDueDate('');
  };

  const handleToggleTodo = (id) => {
    setTodos(
      todos.map((todo) =>
        todo.id === id ? { ...todo, completed: !todo.completed } : todo
      )
    );
  };

  const handleDeleteTodo = (id) => {
    setTodos(todos.filter((todo) => todo.id !== id));
  };

  const handleClearCompleted = () => {
    setTodos(todos.filter((todo) => !todo.completed));
  };

  // --- Calculations & Filters ---
  const filteredTodos = todos
    .filter((todo) => {
      // Search filter
      const matchesSearch = todo.text.toLowerCase().includes(search.toLowerCase());
      
      // Status filter
      let matchesStatus = true;
      if (filterStatus === 'Active') matchesStatus = !todo.completed;
      if (filterStatus === 'Completed') matchesStatus = todo.completed;

      // Category filter
      let matchesCategory = true;
      if (filterCategory !== 'All') matchesCategory = todo.category === filterCategory;

      return matchesSearch && matchesStatus && matchesCategory;
    })
    .sort((a, b) => {
      if (sortBy === 'dueDate') {
        if (!a.dueDate) return 1;
        if (!b.dueDate) return -1;
        return new Date(a.dueDate) - new Date(b.dueDate);
      }
      if (sortBy === 'priority') {
        const priorityWeight = { High: 3, Medium: 2, Low: 1 };
        return priorityWeight[b.priority] - priorityWeight[a.priority];
      }
      if (sortBy === 'createdAt') {
        return new Date(b.createdAt) - new Date(a.createdAt);
      }
      return 0;
    });

  const totalCount = todos.length;
  const completedCount = todos.filter((t) => t.completed).length;
  const activeCount = totalCount - completedCount;
  const completionPercentage = totalCount > 0 ? Math.round((completedCount / totalCount) * 100) : 0;

  // Check if a date is overdue
  const isOverdue = (dateStr, completed) => {
    if (!dateStr || completed) return false;
    const today = new Date();
    today.setHours(0, 0, 0, 0);
    const date = new Date(dateStr);
    date.setHours(0, 0, 0, 0);
    return date < today;
  };

  return (
    <div className="app-container">
      {/* Sidebar / Stats Card */}
      <header className="app-header">
        <div className="brand">
          <div className="brand-icon">
            <ListTodo size={28} color="#6366f1" />
          </div>
          <h1>Taskflow</h1>
        </div>
        <p className="subtitle">Organize your thoughts, elevate your productivity.</p>
        
        {/* Statistics Dashboard */}
        <div className="stats-dashboard">
          <div className="stats-header">
            <span>Overall Progress</span>
            <span className="stats-percent">{completionPercentage}%</span>
          </div>
          <div className="progress-bar-container">
            <div 
              className="progress-bar-fill" 
              style={{ width: `${completionPercentage}%` }}
            ></div>
          </div>
          
          <div className="stats-grid">
            <div className="stat-card">
              <span className="stat-num">{totalCount}</span>
              <span className="stat-label">Total</span>
            </div>
            <div className="stat-card">
              <span className="stat-num text-active">{activeCount}</span>
              <span className="stat-label">Pending</span>
            </div>
            <div className="stat-card">
              <span className="stat-num text-completed">{completedCount}</span>
              <span className="stat-label">Completed</span>
            </div>
          </div>
        </div>
      </header>

      {/* Main Content Area */}
      <main className="main-content">
        {/* Add Todo Form */}
        <section className="card form-section">
          <h2>Create New Task</h2>
          <form onSubmit={handleAddTodo}>
            <div className="input-group">
              <input
                type="text"
                placeholder="What needs to be done?"
                value={text}
                onChange={(e) => setText(e.target.value)}
                maxLength={100}
                required
              />
            </div>

            <div className="form-meta-grid">
              {/* Category */}
              <div className="form-control">
                <label><Tag size={14} /> Category</label>
                <select value={category} onChange={(e) => setCategory(e.target.value)}>
                  {CATEGORIES.map((cat) => (
                    <option key={cat} value={cat}>{cat}</option>
                  ))}
                </select>
              </div>

              {/* Priority */}
              <div className="form-control">
                <label><AlertCircle size={14} /> Priority</label>
                <select value={priority} onChange={(e) => setPriority(e.target.value)}>
                  {PRIORITIES.map((pri) => (
                    <option key={pri.level} value={pri.level}>{pri.level}</option>
                  ))}
                </select>
              </div>

              {/* Due Date */}
              <div className="form-control">
                <label><Calendar size={14} /> Due Date</label>
                <input
                  type="date"
                  value={dueDate}
                  onChange={(e) => setDueDate(e.target.value)}
                />
              </div>
            </div>

            <button type="submit" className="btn btn-primary btn-add">
              <Plus size={18} /> Add Task
            </button>
          </form>
        </section>

        {/* Filters and Controls */}
        <section className="controls-section card">
          <div className="search-bar">
            <Search size={18} className="search-icon" />
            <input
              type="text"
              placeholder="Search tasks..."
              value={search}
              onChange={(e) => setSearch(e.target.value)}
            />
          </div>

          <div className="filter-row">
            {/* Status Filter */}
            <div className="filter-group">
              <span className="filter-label"><Filter size={14} /> Status:</span>
              <div className="filter-options">
                {['All', 'Active', 'Completed'].map((status) => (
                  <button
                    key={status}
                    className={`filter-btn ${filterStatus === status ? 'active' : ''}`}
                    onClick={() => setFilterStatus(status)}
                  >
                    {status}
                  </button>
                ))}
              </div>
            </div>

            {/* Category Filter */}
            <div className="filter-group">
              <span className="filter-label"><Tag size={14} /> Category:</span>
              <select value={filterCategory} onChange={(e) => setFilterCategory(e.target.value)}>
                <option value="All">All Categories</option>
                {CATEGORIES.map((cat) => (
                  <option key={cat} value={cat}>{cat}</option>
                ))}
              </select>
            </div>

            {/* Sort Order */}
            <div className="filter-group">
              <span className="filter-label"><Clock size={14} /> Sort By:</span>
              <select value={sortBy} onChange={(e) => setSortBy(e.target.value)}>
                <option value="dueDate">Due Date</option>
                <option value="priority">Priority</option>
                <option value="createdAt">Date Created</option>
              </select>
            </div>
          </div>
        </section>

        {/* Todo List */}
        <section className="todo-list-container">
          <div className="list-header">
            <h3>Tasks ({filteredTodos.length})</h3>
            {completedCount > 0 && (
              <button onClick={handleClearCompleted} className="btn-clear">
                Clear Completed ({completedCount})
              </button>
            )}
          </div>

          {filteredTodos.length === 0 ? (
            <div className="empty-state card">
              <div className="empty-icon">✓</div>
              <p>No tasks found.</p>
              <span className="empty-sub">Enjoy your free time or add a new task!</span>
            </div>
          ) : (
            <div className="todo-list">
              {filteredTodos.map((todo) => {
                const overdue = isOverdue(todo.dueDate, todo.completed);
                return (
                  <div 
                    key={todo.id} 
                    className={`todo-item card ${todo.completed ? 'completed' : ''} ${overdue ? 'overdue' : ''}`}
                  >
                    <button 
                      className={`checkbox ${todo.completed ? 'checked' : ''}`}
                      onClick={() => handleToggleTodo(todo.id)}
                      aria-label="Toggle Complete"
                    >
                      {todo.completed && <Check size={14} color="#ffffff" />}
                    </button>

                    <div className="todo-body">
                      <p className="todo-text">{todo.text}</p>
                      
                      <div className="todo-meta">
                        {/* Category Badge */}
                        <span className="badge category-badge">
                          {todo.category}
                        </span>

                        {/* Priority Badge */}
                        <span 
                          className={`badge priority-badge priority-${todo.priority.toLowerCase()}`}
                        >
                          {todo.priority}
                        </span>

                        {/* Due Date Badge */}
                        {todo.dueDate && (
                          <span className={`badge date-badge ${overdue ? 'date-overdue' : ''}`}>
                            <Calendar size={12} style={{ marginRight: '4px' }} />
                            {todo.dueDate}
                            {overdue && ' (Overdue)'}
                          </span>
                        )}
                      </div>
                    </div>

                    <button 
                      className="btn-delete"
                      onClick={() => handleDeleteTodo(todo.id)}
                      aria-label="Delete Task"
                    >
                      <Trash2 size={16} />
                    </button>
                  </div>
                );
              })}
            </div>
          )}
        </section>
      </main>
    </div>
  );
}
