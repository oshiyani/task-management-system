import React, { useState, useEffect } from 'react';
import { Calendar, CheckCircle, Clock, XCircle, Briefcase, LayoutList, Loader2, ArrowRight, CheckCircle2, PlayCircle, Type } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import StatCard from '../components/StatCard';
import { Link } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import EmptyState from '../components/EmptyState';

const EmployeeDashboard = () => {
  const { currentUser } = useAuth();
  const [isLoading, setIsLoading] = useState(true);
  const [recentTasks, setRecentTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, planned: 0, inProgress: 0, complete: 0, completionRate: 0 });

  // Fetch data
  useEffect(() => {
    // 1. Fetch recent tasks
    const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    
    // Filter by logged-in user (basic logic)
    const userStr = localStorage.getItem('currentUser');
    let userTasks = allTasks;
    if (userStr) {
      try {
        const user = JSON.parse(userStr);
        userTasks = allTasks.filter(t => t.userId === user.id || (!t.userId && t.employeeName === user.name));
      } catch (e) {
        // Fallback
      }
    }
    
    // Sort descending by appliedDate and take top 5
    const sortedTasks = userTasks.sort((a, b) => {
      return new Date(b.appliedDate) - new Date(a.appliedDate);
    }).slice(0, 5);
    
    setRecentTasks(sortedTasks);

    let planned = 0;
    let inProgress = 0;
    let complete = 0;

    userTasks.forEach(t => {
      const status = t.status?.toLowerCase();
      if (status === 'planned') planned++;
      else if (status === 'in progress') inProgress++;
      else if (status === 'complete') complete++;
    });

    const total = userTasks.length;
    const completionRate = total === 0 ? 0 : Math.round((complete / total) * 100);

    setStats({
      total,
      planned,
      inProgress,
      complete,
      completionRate
    });

    // 2. Simulate loading state
    const timer = setTimeout(() => {
      setIsLoading(false);
    }, 1200);
    
    return () => clearTimeout(timer);
  }, []);

  const containerVariants = {
    hidden: { opacity: 0 },
    visible: {
      opacity: 1,
      transition: { staggerChildren: 0.1, delayChildren: 0.2 }
    }
  };

  const itemVariants = {
    hidden: { opacity: 0, y: 20 },
    visible: { opacity: 1, y: 0, transition: { duration: 0.6, ease: "easeOut" } }
  };

  const getStatusBadge = (status) => {
    switch (status?.toLowerCase()) {
      case 'complete':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-emerald-500/10 text-emerald-400 border border-emerald-500/20">
            <CheckCircle2 size={12} /> Complete
          </span>
        );
      case 'in progress':
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-blue-500/10 text-blue-400 border border-blue-500/20">
            <PlayCircle size={12} /> In Progress
          </span>
        );
      default:
        return (
          <span className="inline-flex items-center gap-1.5 px-2.5 py-1 rounded-full text-[11px] font-bold uppercase tracking-wider bg-amber-500/10 text-amber-400 border border-amber-500/20">
            <Clock size={12} /> Planned
          </span>
        );
    }
  };

  const formatDate = (dateString) => {
    if (!dateString) return 'N/A';
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', { month: 'short', day: 'numeric' });
  };

  return (
    <AnimatePresence mode="wait">
      {isLoading ? (
        <motion.div 
          key="loader"
          initial={{ opacity: 0 }}
          animate={{ opacity: 1 }}
          exit={{ opacity: 0 }}
          className="flex flex-col items-center justify-center h-[70vh]"
        >
          <div className="relative">
            <div className="absolute inset-0 bg-indigo-500/30 rounded-full blur-xl animate-pulse"></div>
            <Loader2 size={48} className="text-indigo-400 animate-spin relative z-10" />
          </div>
          <p className="mt-4 text-indigo-200/60 font-medium tracking-wide">Loading your dashboard...</p>
        </motion.div>
      ) : (
        <motion.div 
          key="content"
          className="space-y-10"
          variants={containerVariants}
          initial="hidden"
          animate="visible"
        >
          <div className="flex flex-col md:flex-row md:items-end justify-between gap-4">
            <div>
              <motion.div 
                initial={{ opacity: 0, scale: 0.9 }} 
                animate={{ opacity: 1, scale: 1 }} 
                className="inline-block mb-2 px-3 py-1 rounded-full border border-indigo-500/20 bg-indigo-500/10 backdrop-blur-md"
              >
                <span className="text-xs font-semibold text-indigo-300">Overview</span>
              </motion.div>
              <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">Welcome back, {currentUser?.name || 'User'}!</h1>
              <p className="text-indigo-200/80 text-lg">Here's an overview of your task status and recent activities.</p>
            </div>
            
            <motion.div variants={itemVariants}>
              <Link to="/employee/create-task">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-indigo-900 font-bold rounded-xl shadow-xl shadow-white/10 hover:shadow-white/20 transition-all flex items-center gap-2"
                >
                  Create Task <ArrowRight size={18} />
                </motion.button>
              </Link>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-5 gap-6 xl:gap-8">
            <StatCard title="Total Tasks" value={stats.total} icon={Briefcase} theme="purple" subtitle="All assigned tasks" />
            <StatCard title="Complete" value={stats.complete} icon={CheckCircle} theme="emerald" subtitle="Successfully finished" />
            <StatCard title="Planned" value={stats.planned} icon={Clock} theme="amber" subtitle="Awaiting start" />
            <StatCard title="In Progress" value={stats.inProgress} icon={PlayCircle} theme="blue" subtitle="Currently working on" />
            <StatCard title="Completion" value={`${stats.completionRate}%`} icon={Calendar} theme="indigo" progress={stats.completionRate} subtitle="Overall progress" />
          </motion.div>

          {/* Main Content Section */}
          <motion.div 
            variants={itemVariants} 
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl p-8 md:p-10 relative overflow-hidden group"
          >
            {/* Subtle glow effect */}
            <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-indigo-500/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none group-hover:bg-indigo-500/20 transition-colors duration-700"></div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 relative z-10">
              <h2 className="text-2xl font-bold text-white">Recent Tasks</h2>
              <Link to="/employee/my-tasks">
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(99, 102, 241, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 bg-indigo-500/20 text-indigo-200 border border-indigo-500/30 rounded-xl text-sm font-semibold transition-all backdrop-blur-sm flex items-center gap-2"
                >
                  View All History
                </motion.button>
              </Link>
            </div>
            
            <div className="relative z-10">
              {recentTasks.length === 0 ? (
                <EmptyState 
                  icon={LayoutList}
                  title="No recent tasks"
                  message="When you create a task using the button above, its status and details will dynamically appear here."
                  theme="indigo"
                />
              ) : (
                <div className="overflow-x-auto custom-scrollbar">
                  <table className="w-full text-left border-collapse">
                    <thead>
                      <tr className="border-b border-white/10 text-sm font-semibold text-indigo-200/80 bg-white/[0.03]">
                        <th className="px-6 py-4 whitespace-nowrap rounded-tl-xl">Task Title</th>
                        <th className="px-6 py-4 whitespace-nowrap">Due Date</th>
                        <th className="px-6 py-4 whitespace-nowrap">Status</th>
                      </tr>
                    </thead>
                    <tbody className="divide-y divide-white/5">
                      {recentTasks.map((task, index) => (
                        <motion.tr 
                          initial={{ opacity: 0, y: 10 }}
                          animate={{ opacity: 1, y: 0 }}
                          transition={{ delay: 0.3 + (index * 0.1) }}
                          key={task.id || index} 
                          className="hover:bg-white/[0.04] transition-colors group"
                        >
                          <td className="px-6 py-4 whitespace-nowrap">
                            <div className="flex items-center gap-3">
                              <div className="w-10 h-10 rounded-xl bg-white/5 border border-white/10 flex items-center justify-center text-indigo-300">
                                <Type size={18} />
                              </div>
                              <div>
                                <p className="font-bold text-slate-100">{task.title}</p>
                                <p className="text-xs text-indigo-300/60 truncate max-w-[150px] sm:max-w-[200px]">{task.description}</p>
                              </div>
                            </div>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="text-sm font-bold text-slate-200">{formatDate(task.dueDate)}</span>
                          </td>
                          <td className="px-6 py-4 whitespace-nowrap">
                            {getStatusBadge(task.status)}
                          </td>
                        </motion.tr>
                      ))}
                    </tbody>
                  </table>
                </div>
              )}
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default EmployeeDashboard;
