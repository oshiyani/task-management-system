import React, { useState, useEffect } from 'react';
import { ClipboardList, Search, Filter, ChevronDown } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import TasksTable from '../components/TasksTable';

const AdminTasks = () => {
  const [tasks, setTasks] = useState([]);
  const [searchTerm, setSearchTerm] = useState('');
  const [statusFilter, setStatusFilter] = useState('All');
  const [priorityFilter, setPriorityFilter] = useState('All');
  
  const [isStatusOpen, setIsStatusOpen] = useState(false);
  const [isPriorityOpen, setIsPriorityOpen] = useState(false);

  useEffect(() => {
    const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    // Sort descending by created date
    const sortedTasks = [...allTasks].sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    setTasks(sortedTasks);
  }, []);

  // Filter Logic
  const filteredTasks = tasks.filter(task => {
    const matchesSearch = task.title?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          task.userName?.toLowerCase().includes(searchTerm.toLowerCase()) || 
                          task.employeeName?.toLowerCase().includes(searchTerm.toLowerCase());
    
    const matchesStatus = statusFilter === 'All' || task.status?.toLowerCase() === statusFilter.toLowerCase();
    const matchesPriority = priorityFilter === 'All' || task.priority?.toLowerCase() === priorityFilter.toLowerCase();
    
    return matchesSearch && matchesStatus && matchesPriority;
  });

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col xl:flex-row justify-between items-start xl:items-center gap-4 mb-2">
        <div>
          <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/10 backdrop-blur-md text-xs font-semibold text-purple-300">
            <ClipboardList size={14} />
            <span>All Tasks</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Company Tasks</h1>
          <p className="text-indigo-200/80">View all tasks created by employees across the organization.</p>
        </div>

        {/* Filters Section */}
        <div className="flex flex-col sm:flex-row gap-3 w-full xl:w-auto">
          {/* Search */}
          <div className="relative w-full sm:w-64">
            <div className="absolute inset-y-0 left-0 pl-3 flex items-center pointer-events-none">
              <Search className="h-4 w-4 text-purple-300/50" />
            </div>
            <input 
              type="text" 
              placeholder="Search tasks or employees..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
              className="w-full pl-10 pr-4 py-2.5 rounded-xl bg-white/5 border border-white/10 text-white placeholder-purple-300/40 focus:outline-none focus:ring-2 focus:ring-purple-500/50 focus:border-transparent transition-all backdrop-blur-sm text-sm"
            />
          </div>

          {/* Status Filter */}
          <div className="relative">
            <button 
              onClick={() => { setIsStatusOpen(!isStatusOpen); setIsPriorityOpen(false); }}
              className="w-full sm:w-40 flex items-center justify-between gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-purple-200 hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 truncate">
                <Filter size={16} /> 
                <span className="truncate">{statusFilter === 'All' ? 'Status' : statusFilter}</span>
              </div>
              <ChevronDown size={14} className={`transition-transform flex-shrink-0 ${isStatusOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isStatusOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsStatusOpen(false)}></div>
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-slate-800 border border-white/10 rounded-xl shadow-xl z-20 overflow-hidden backdrop-blur-xl"
                  >
                    {['All', 'Planned', 'In Progress', 'Complete'].map(status => (
                      <button
                        key={status}
                        onClick={() => { setStatusFilter(status); setIsStatusOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          statusFilter === status 
                            ? 'bg-purple-500/20 text-purple-300' 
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

          {/* Priority Filter */}
          <div className="relative">
            <button 
              onClick={() => { setIsPriorityOpen(!isPriorityOpen); setIsStatusOpen(false); }}
              className="w-full sm:w-40 flex items-center justify-between gap-2 px-4 py-2.5 bg-white/5 border border-white/10 rounded-xl text-sm font-medium text-purple-200 hover:bg-white/10 transition-colors backdrop-blur-sm"
            >
              <div className="flex items-center gap-2 truncate">
                <Filter size={16} /> 
                <span className="truncate">{priorityFilter === 'All' ? 'Priority' : priorityFilter}</span>
              </div>
              <ChevronDown size={14} className={`transition-transform flex-shrink-0 ${isPriorityOpen ? 'rotate-180' : ''}`} />
            </button>
            
            <AnimatePresence>
              {isPriorityOpen && (
                <>
                  <div className="fixed inset-0 z-10" onClick={() => setIsPriorityOpen(false)}></div>
                  <motion.div 
                    initial={{ opacity: 0, y: 10 }}
                    animate={{ opacity: 1, y: 0 }}
                    exit={{ opacity: 0, y: 10 }}
                    className="absolute right-0 mt-2 w-48 bg-slate-800 border border-white/10 rounded-xl shadow-xl z-20 overflow-hidden backdrop-blur-xl"
                  >
                    {['All', 'Low', 'Medium', 'High'].map(priority => (
                      <button
                        key={priority}
                        onClick={() => { setPriorityFilter(priority); setIsPriorityOpen(false); }}
                        className={`w-full text-left px-4 py-2.5 text-sm transition-colors ${
                          priorityFilter === priority 
                            ? 'bg-purple-500/20 text-purple-300' 
                            : 'text-slate-300 hover:bg-white/5 hover:text-white'
                        }`}
                      >
                        {priority}
                      </button>
                    ))}
                  </motion.div>
                </>
              )}
            </AnimatePresence>
          </div>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] shadow-2xl p-6 md:p-10 relative overflow-hidden group">
        <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-purple-500/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none transition-colors duration-700"></div>
        <div className="relative z-10">
          <TasksTable 
            tasks={filteredTasks}
            showActions={false}
            emptyStateProps={{
              icon: filteredTasks.length === 0 && tasks.length > 0 ? Search : ClipboardList,
              title: filteredTasks.length === 0 && tasks.length > 0 
                ? "No matching tasks available" 
                : "No Tasks Found",
              message: filteredTasks.length === 0 && tasks.length > 0 
                ? "We couldn't find any tasks matching your current search or filters." 
                : "No tasks have been created yet.",
              actionButton: filteredTasks.length === 0 && tasks.length > 0 ? (
                <button 
                  onClick={() => { setSearchTerm(''); setStatusFilter('All'); setPriorityFilter('All'); }}
                  className="px-6 py-2.5 bg-white/5 hover:bg-white/10 border border-white/10 rounded-xl text-sm font-medium text-white transition-all shadow-lg backdrop-blur-sm"
                >
                  Clear Filters
                </button>
              ) : null
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default AdminTasks;
