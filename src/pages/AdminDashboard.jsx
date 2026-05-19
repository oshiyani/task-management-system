import React, { useState, useEffect } from 'react';
import { Users, FileText, Activity, Loader2, ArrowRight, Clock, CheckCircle } from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';
import StatCard from '../components/StatCard';
import { Link } from 'react-router-dom';
import TasksTable from '../components/TasksTable';

const AdminDashboard = () => {
  const [isLoading, setIsLoading] = useState(true);
  const [tasks, setTasks] = useState([]);
  const [stats, setStats] = useState({ total: 0, planned: 0, inProgress: 0, complete: 0 });

  useEffect(() => {
    const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    // Sort by appliedDate descending for recent tasks
    const sortedTasks = [...allTasks].sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    setTasks(sortedTasks);

    let planned = 0;
    let inProgress = 0;
    let complete = 0;

    allTasks.forEach(t => {
      const status = t.status?.toLowerCase();
      if (status === 'planned') planned++;
      else if (status === 'in progress') inProgress++;
      else if (status === 'complete') complete++;
    });

    setStats({
      total: allTasks.length,
      planned,
      inProgress,
      complete
    });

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
            <div className="absolute inset-0 bg-purple-500/30 rounded-full blur-xl animate-pulse"></div>
            <Loader2 size={48} className="text-purple-400 animate-spin relative z-10" />
          </div>
          <p className="mt-4 text-purple-200/60 font-medium tracking-wide">Loading admin portal...</p>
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
                className="inline-block mb-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/10 backdrop-blur-md"
              >
                <span className="text-xs font-semibold text-purple-300">Admin Portal</span>
              </motion.div>
              <h1 className="text-4xl font-extrabold text-white tracking-tight mb-2">Company Overview</h1>
              <p className="text-indigo-200/80 text-lg">Manage employee tasks and project workflows.</p>
            </div>
            
            <motion.div variants={itemVariants}>
              <Link to="/admin/manage-tasks">
                <motion.button 
                  whileHover={{ scale: 1.05 }}
                  whileTap={{ scale: 0.95 }}
                  className="px-6 py-3 bg-white text-purple-900 font-bold rounded-xl shadow-xl shadow-white/10 hover:shadow-white/20 transition-all flex items-center gap-2"
                >
                  Manage Tasks <ArrowRight size={18} />
                </motion.button>
              </Link>
            </motion.div>
          </div>

          {/* Stats Grid */}
          <motion.div variants={itemVariants} className="grid grid-cols-1 sm:grid-cols-2 lg:grid-cols-3 xl:grid-cols-4 gap-6 xl:gap-8">
            <StatCard 
              title="Total Tasks" 
              value={stats.total} 
              icon={FileText} 
              theme="blue"
              subtitle="All user-created tasks"
            />
            <StatCard 
              title="Planned Tasks" 
              value={stats.planned} 
              icon={Clock} 
              theme="amber"
              subtitle="Awaiting start"
            />
            <StatCard 
              title="In Progress Tasks" 
              value={stats.inProgress} 
              icon={Activity} 
              theme="emerald"
              subtitle="Currently active"
            />
            <StatCard 
              title="Completed Tasks" 
              value={stats.complete} 
              icon={CheckCircle} 
              theme="purple"
              subtitle="Recently finished"
            />
          </motion.div>

          {/* Main Content Section */}
          <motion.div 
            variants={itemVariants} 
            className="bg-white/5 backdrop-blur-2xl border border-white/10 rounded-[2.5rem] shadow-2xl p-8 md:p-10 relative overflow-hidden group"
          >
            {/* Subtle glow effect */}
            <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-purple-500/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none group-hover:bg-purple-500/20 transition-colors duration-700"></div>

            <div className="flex flex-col sm:flex-row sm:items-center justify-between mb-8 gap-4 relative z-10">
              <h2 className="text-2xl font-bold text-white">Needs Attention</h2>
              <Link to="/admin/tasks">
                <motion.button 
                  whileHover={{ scale: 1.05, backgroundColor: "rgba(168, 85, 247, 0.3)" }}
                  whileTap={{ scale: 0.95 }}
                  className="px-5 py-2.5 bg-purple-500/20 text-purple-200 border border-purple-500/30 rounded-xl text-sm font-semibold transition-all backdrop-blur-sm flex items-center gap-2"
                >
                  View All Tasks
                </motion.button>
              </Link>
            </div>
            
            <div className="relative z-10">
              <TasksTable 
                tasks={tasks.slice(0, 5)}
                showActions={false}
              />
            </div>
          </motion.div>
        </motion.div>
      )}
    </AnimatePresence>
  );
};

export default AdminDashboard;
