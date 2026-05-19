import React, { useState, useEffect } from 'react';
import { Users } from 'lucide-react';
import { motion } from 'framer-motion';
import TasksTable from '../components/TasksTable';

const AdminManageTasks = () => {
  const [tasks, setTasks] = useState([]);

  useEffect(() => {
    const allTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    // Sort descending by created date
    const sortedTasks = [...allTasks].sort((a, b) => new Date(b.appliedDate) - new Date(a.appliedDate));
    setTasks(sortedTasks);
  }, []);

  const handleStatusUpdate = (taskId, newStatus, task) => {
    // Update local storage directly since TasksTable already handles local state updates
    const existingTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const updatedTasks = existingTasks.map(t => 
      t.id === taskId ? { ...t, status: newStatus } : t
    );
    localStorage.setItem('tasks', JSON.stringify(updatedTasks));
  };

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="space-y-6"
    >
      <div className="flex flex-col md:flex-row justify-between items-start md:items-center gap-4 mb-6">
        <div>
          <div className="inline-flex items-center gap-2 mb-2 px-3 py-1 rounded-full border border-purple-500/20 bg-purple-500/10 backdrop-blur-md text-xs font-semibold text-purple-300">
            <Users size={14} />
            <span>Manage Tasks</span>
          </div>
          <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Update Task Statuses</h1>
          <p className="text-indigo-200/80">Manage and update the progress of tasks across the organization.</p>
        </div>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2.5rem] shadow-2xl p-6 md:p-10 relative overflow-hidden group">
        <div className="absolute top-[-50%] right-[-10%] w-96 h-96 bg-purple-500/10 rounded-full mix-blend-screen filter blur-[100px] pointer-events-none transition-colors duration-700"></div>
        <div className="relative z-10">
          <TasksTable 
            tasks={tasks}
            showActions={false}
            editableStatus={true}
            onStatusUpdate={handleStatusUpdate}
            emptyStateProps={{
              title: "No tasks available to manage",
              message: "There are currently no tasks created by employees."
            }}
          />
        </div>
      </div>
    </motion.div>
  );
};

export default AdminManageTasks;
