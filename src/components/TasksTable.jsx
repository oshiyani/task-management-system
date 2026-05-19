import React, { useState, useEffect } from 'react';
import { motion, AnimatePresence } from 'framer-motion';
import { FileText, CheckCircle, Clock, Eye, Check, PlayCircle, Play, Type } from 'lucide-react';
import { Link } from 'react-router-dom';
import toast from 'react-hot-toast';
import EmptyState from './EmptyState';

const TasksTable = ({ tasks = [], emptyMessage = "No tasks found", emptyStateProps, onActionClick, onStatusUpdate, showActions = true, editableStatus = false }) => {
  const [localTasks, setLocalTasks] = useState(tasks);

  useEffect(() => {
    setLocalTasks(tasks);
  }, [tasks]);

  const handleStatusChange = (task, newStatus) => {
    const updatedTasks = localTasks.map(t => 
      t.id === task.id ? { ...t, status: newStatus } : t
    );
    setLocalTasks(updatedTasks);
    
    toast.success(`Status updated to ${newStatus}`);

    if (onStatusUpdate) {
      onStatusUpdate(task.id, newStatus, task);
    }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle size={12} /> Complete
          </span>
        );
      case 'in progress':
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <PlayCircle size={12} /> In Progress
          </span>
        );
      case 'planned':
      default:
        return (
          <span className="inline-flex items-center gap-1 px-2.5 py-1 rounded-full text-xs font-medium bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock size={12} /> Planned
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
    return new Intl.DateTimeFormat('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    }).format(date);
  };

  if (!localTasks || localTasks.length === 0) {
    return (
      <div className="border-2 border-dashed border-white/10 hover:border-purple-500/30 transition-colors rounded-2xl bg-white/[0.02]">
        <EmptyState 
          icon={emptyStateProps?.icon || FileText} 
          title={emptyStateProps?.title || emptyMessage} 
          message={emptyStateProps?.message || "When new tasks are submitted, they will appear here."} 
          actionButton={emptyStateProps?.actionButton}
          theme="purple" 
        />
      </div>
    );
  }

  return (
    <div className="overflow-x-auto rounded-2xl border border-white/10 bg-white/[0.02] backdrop-blur-xl">
      <table className="w-full text-left border-collapse">
        <thead>
          <tr className="border-b border-white/10 bg-white/[0.05]">
            <th className="py-4 px-6 text-sm font-semibold text-purple-200">Created By</th>
            <th className="py-4 px-6 text-sm font-semibold text-purple-200">Task Title</th>
            <th className="py-4 px-6 text-sm font-semibold text-purple-200">Priority</th>
            <th className="py-4 px-6 text-sm font-semibold text-purple-200">Due Date</th>
            <th className="py-4 px-6 text-sm font-semibold text-purple-200">Status</th>
            {showActions && <th className="py-4 px-6 text-sm font-semibold text-purple-200 text-right">Actions</th>}
          </tr>
        </thead>
        <tbody>
          <AnimatePresence>
          {localTasks.map((task, index) => (
            <motion.tr 
              exit={{ opacity: 0, x: -20 }}
              initial={{ opacity: 0, y: 10 }}
              animate={{ opacity: 1, y: 0 }}
              transition={{ delay: index * 0.05 }}
              key={task.id} 
              className="border-b border-white/5 hover:bg-white/[0.05] transition-colors group"
            >
              <td className="py-4 px-6">
                <div className="flex items-center gap-3">
                  <div className="w-8 h-8 rounded-full bg-gradient-to-br from-purple-500 to-indigo-600 flex items-center justify-center text-white font-bold text-xs shadow-md">
                    {(task.employeeName || task.userName)?.charAt(0).toUpperCase() || '?'}
                  </div>
                  <div>
                    <p className="text-sm font-medium text-white">{task.employeeName || task.userName}</p>
                    {task.userEmail && <p className="text-xs text-indigo-300/70">{task.userEmail}</p>}
                  </div>
                </div>
              </td>
              <td className="py-4 px-6">
                <div className="flex items-center gap-2">
                  <div className="p-1.5 rounded-lg bg-purple-500/10 text-purple-400">
                    <Type size={16} />
                  </div>
                  <span className="text-sm text-indigo-100">{task.title || 'Untitled Task'}</span>
                </div>
              </td>
              <td className="py-4 px-6">
                {getPriorityBadge(task.priority)}
              </td>
              <td className="py-4 px-6">
                <span className="text-sm text-indigo-200">{formatDate(task.dueDate)}</span>
              </td>
              <td className="py-4 px-6">
                {editableStatus ? (
                  <div className="relative w-36">
                    <select
                      value={task.status}
                      onChange={(e) => handleStatusChange(task, e.target.value)}
                      className="w-full appearance-none bg-white/5 border border-purple-500/30 text-purple-200 text-xs font-semibold py-1.5 pl-3 pr-8 rounded-full focus:outline-none focus:ring-1 focus:ring-purple-500 backdrop-blur-md cursor-pointer transition-colors hover:bg-white/10"
                    >
                      <option value="Planned" className="bg-slate-800">Planned</option>
                      <option value="In Progress" className="bg-slate-800">In Progress</option>
                      <option value="Complete" className="bg-slate-800">Complete</option>
                    </select>
                    <div className="absolute inset-y-0 right-0 flex items-center pr-2 pointer-events-none text-purple-300">
                      <svg className="w-3 h-3" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                    </div>
                  </div>
                ) : (
                  getStatusBadge(task.status)
                )}
              </td>
              {showActions && (
                <td className="py-4 px-6 text-right">
                  <div className="flex items-center justify-end gap-2">
                    {!editableStatus && task.status?.toLowerCase() === 'planned' && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleStatusChange(task, 'In Progress')}
                        className="p-1.5 bg-blue-500/10 hover:bg-blue-500/20 text-blue-400 rounded-lg transition-colors border border-transparent hover:border-blue-500/30"
                        title="Start Task"
                      >
                        <Play size={16} />
                      </motion.button>
                    )}
                    {!editableStatus && (task.status?.toLowerCase() === 'planned' || task.status?.toLowerCase() === 'in progress') && (
                      <motion.button
                        whileHover={{ scale: 1.1 }}
                        whileTap={{ scale: 0.9 }}
                        onClick={() => handleStatusChange(task, 'Complete')}
                        className="p-1.5 bg-emerald-500/10 hover:bg-emerald-500/20 text-emerald-400 rounded-lg transition-colors border border-transparent hover:border-emerald-500/30"
                        title="Complete Task"
                      >
                        <Check size={16} />
                      </motion.button>
                    )}
                    <motion.button
                      whileHover={{ scale: 1.1 }}
                      whileTap={{ scale: 0.9 }}
                      onClick={() => onActionClick && onActionClick(task)}
                      className="p-1.5 bg-white/5 hover:bg-purple-500/20 text-purple-300 rounded-lg transition-colors border border-transparent hover:border-purple-500/30"
                      title="View Details"
                    >
                      <Eye size={16} />
                    </motion.button>
                  </div>
                </td>
              )}
            </motion.tr>
          ))}
          </AnimatePresence>
        </tbody>
      </table>
    </div>
  );
};

export default TasksTable;
