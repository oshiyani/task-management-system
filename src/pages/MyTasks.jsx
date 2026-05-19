import React, { useState, useEffect } from 'react';
import { LayoutList, Filter, ChevronDown, CheckCircle2, Clock, PlayCircle, Search, Pencil, Trash2 } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import EmptyState from '../components/EmptyState';

const MyTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [filterStatus, setFilterStatus] = useState('All');
  const [isFilterOpen, setIsFilterOpen] = useState(false);

  useEffect(() => {
    // Fetch tasks from local storage
    const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    // In a real app, filter by logged-in user ID
    // For now, if we have a current user, filter by name
    const userStr = localStorage.getItem('currentUser');
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        const userTasks = allTasks.filter(t => t.userId === user.id || (!t.userId && t.employeeName === user.name));
        setTasks(userTasks);
      } catch (e) {
        setTasks(allTasks);
      }
    } else {
      setTasks(allTasks);
    }
  }, []);

  const handleDelete = (id) => {
    if (window.confirm("Are you sure you want to delete this task? This action cannot be undone.")) {
      const existingTasks = JSON.parse(localStorage.getItem('tasks')) || [];
      const updatedTasks = existingTasks.filter(task => task.id !== id);
      
      localStorage.setItem('tasks', JSON.stringify(updatedTasks));
      
      // Update local state to reflect UI changes immediately
      setTasks(prevTasks => prevTasks.filter(t => t.id !== id));
      toast.success('Task deleted successfully!');
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 size={14} /> Complete
          </span>
        );
      case 'in progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <PlayCircle size={14} /> In Progress
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-3 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock size={14} /> Planned
          </span>
        );
    }
  };

  const getPriorityBadge = (priority) => {
    switch (priority?.toLowerCase()) {
      case 'high':
        return <span className="text-rose-400 font-medium text-xs border border-rose-500/30 bg-rose-500/10 px-2 py-0.5 rounded">High</span>;
      case 'medium':
        return <span className="text-amber-400 font-medium text-xs border border-amber-500/30 bg-amber-500/10 px-2 py-0.5 rounded">Medium</span>;
      default:
        return <span className="text-emerald-400 font-medium text-xs border border-emerald-500/30 bg-emerald-500/10 px-2 py-0.5 rounded">Low</span>;
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric', year: 'numeric' });
  };

  // Filter and Search Logic
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = 
      (task.title && task.title.toLowerCase().includes(searchTerm.toLowerCase())) ||
      (task.description && task.description.toLowerCase().includes(searchTerm.toLowerCase()));
      
    const matchesFilter = filterStatus === 'All' || task.status?.toLowerCase() === filterStatus.toLowerCase();
    
    return matchesSearch && matchesFilter;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4">
        <div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">My Tasks</h1>
          <p className="text-indigo-200/80">View and track your task history.</p>
        </div>
        
        <div className="flex flex-col sm:flex-row gap-3 w-full md:w-auto">
          {/* Search Input */}
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-indigo-300/50" />
            </div>
            <input 
              type="text" 
              placeholder="Search tasks..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-indigo-300/40 focus:outline-none focus:ring-2 focus:ring-indigo-500/50 focus:border-transparent transition-all backdrop-blur-sm text-sm"
            />
          </div>

          {/* Filter Dropdown */}
          <div className="relative">
            <button 
              onClick={() => setIsFilterOpen(!isFilterOpen)}
              className="w-full sm:w-auto flex items-center justify-between gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-indigo-200 hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              <div className="flex items-center gap-2">
                <Filter size={16} /> 
                <span>{filterStatus === 'All' ? 'Filter Status' : filterStatus}</span>
              </div>
              <ChevronDown size={14} className={`transition-transform ${isFilterOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isFilterOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsFilterOpen(false)}></div>
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-slate-800 border border-white/10 rounded-xl shadow-xl z-20 overflow-hidden backdrop-blur-xl"
                  >
                    {['All', 'Planned', 'In Progress', 'Complete'].map(status => (
                      <button
                        key={status}
                        onClick={() => {
                          setFilterStatus(status);
                          setIsFilterOpen(false);
                        }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          filterStatus === status 
                            ? 'bg-indigo-500/20 text-indigo-300' 
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {status}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] shadow-2xl overflow-hidden relative">
        {/* Subtle glow */}
        <div className="absolute top-0 right-1/4 w-96 h-96 bg-indigo-500/5 rounded-full mix-blend-screen filter blur-[80px] pointer-events-none"></div>

        {tasks.length === 0 ? (
          <EmptyState 
            icon={LayoutList}
            title="No Tasks Found"
            message="Create your first task to see it appear here on your board."
            theme="indigo"
          />
        ) : filteredTasks.length === 0 ? (
          <EmptyState 
            icon={Search}
            title="No matching tasks available"
            message="We couldn't find any tasks matching your current search or filters."
            theme="indigo"
            actionButton={
              <button 
                onClick={() => { setSearchTerm(''); setFilterStatus('All'); }}
                className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-white transition-all shadow-lg backdrop-blur-sm"
              >
                Clear Filters
              </button>
            }
          />
        ) : (
          <div className="overflow-x-auto custom-scrollbar relative z-10">
            <table className="w-full text-left border-collapse">
              <thead>
                <tr className="border-b border-white/10 text-sm font-medium text-indigo-200/80 bg-white/[0.02]">
                  <th className="px-6 py-5 whitespace-nowrap">Task Title</th>
                  <th className="px-6 py-5 whitespace-nowrap">Priority</th>
                  <th className="px-6 py-5 whitespace-nowrap">Description</th>
                  <th className="px-6 py-5 whitespace-nowrap">Due Date</th>
                  <th className="px-6 py-5 whitespace-nowrap text-center">Status</th>
                  <th className="px-6 py-5 whitespace-nowrap text-right">Actions</th>
                </tr>
              </thead>
              <tbody className="divide-y divide-white/5">
                {filteredTasks.map((task, index) => (
                  <motion.tr 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    transition={{ delay: index * 0.05 }}
                    key={task.id || index} 
                    className="hover:bg-white/[0.03] transition-colors group"
                  >
                    <td className="px-6 py-5 whitespace-nowrap">
                      <p className="font-semibold text-slate-200">{task.title}</p>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      {getPriorityBadge(task.priority)}
                    </td>
                    <td className="px-6 py-5">
                      <p className="text-sm text-indigo-200/80 max-w-xs truncate group-hover:whitespace-normal group-hover:break-words transition-all duration-300">
                        {task.description}
                      </p>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap">
                      <span className="text-sm font-medium text-slate-300">{formatDate(task.dueDate)}</span>
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-center">
                      {getStatusBadge(task.status)}
                    </td>
                    <td className="px-6 py-5 whitespace-nowrap text-right">
                      <div className="flex items-center justify-end gap-2 opacity-0 group-hover:opacity-100 transition-opacity">
                        <Link to={`/employee/edit-task/${task.id}`}>
                          <button className="p-1.5 text-indigo-300/70 hover:text-indigo-200 hover:bg-white/10 rounded-lg transition-colors" title="Edit Task">
                            <Pencil size={16} />
                          </button>
                        </Link>
                        <button 
                          onClick={() => handleDelete(task.id)}
                          className="p-1.5 text-rose-400/70 hover:text-rose-400 hover:bg-rose-500/10 rounded-lg transition-colors" 
                          title="Delete Task"
                        >
                          <Trash2 size={16} />
                        </button>
                      </div>
                    </td>
                  </motion.tr>
                ))}
              </tbody>
            </table>
          </div>
        )}
      </div>
    </motion.div>
  );
};

export default MyTasks;
