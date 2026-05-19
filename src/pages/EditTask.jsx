import React, { useState, useEffect } from 'react';
import { User, Calendar, AlignLeft, Save, CheckCircle2, List, Type, Flag } from 'lucide-react';
import { motion } from 'framer-motion';
import toast from 'react-hot-toast';
import { useNavigate, useParams } from 'react-router-dom';

const EditTask = () => {
  const navigate = useNavigate();
  const { id } = useParams();
  
  const [formData, setFormData] = useState({
    title: '',
    description: '',
    priority: '',
    dueDate: ''
  });
  const [errors, setErrors] = useState({});
  const [isLoading, setIsLoading] = useState(false);
  const [isSuccess, setIsSuccess] = useState(false);
  const [taskExists, setTaskExists] = useState(true);

  // Load existing task data
  useEffect(() => {
    const existingTasks = JSON.parse(localStorage.getItem('tasks')) || [];
    const taskToEdit = existingTasks.find(t => t.id === id);
    
    // Verify ownership
    const userStr = localStorage.getItem('currentUser');
    let isOwner = false;
    if (userStr && taskToEdit) {
      try {
        const user = JSON.parse(userStr);
        // User must be the owner of the task
        if (taskToEdit.userId === user.id || (!taskToEdit.userId && taskToEdit.employeeName === user.name)) {
          isOwner = true;
        }
      } catch (e) {
        console.error("Error parsing user data");
      }
    }

    if (taskToEdit && isOwner) {
      setFormData({
        title: taskToEdit.title || '',
        description: taskToEdit.description || '',
        priority: taskToEdit.priority || '',
        dueDate: taskToEdit.dueDate || ''
      });
    } else {
      setTaskExists(false);
      toast.error("Task not found or you don't have permission to edit it.");
      setTimeout(() => navigate('/employee/my-tasks'), 2000);
    }
  }, [id, navigate]);

  const priorities = [
    { value: 'low', label: 'Low' },
    { value: 'medium', label: 'Medium' },
    { value: 'high', label: 'High' }
  ];



  const validate = () => {
    const newErrors = {};
    if (!formData.title.trim()) newErrors.title = 'Task title is required';
    if (!formData.priority) newErrors.priority = 'Please select a priority';
    if (!formData.dueDate) newErrors.dueDate = 'Due date is required';
    if (!formData.description.trim()) newErrors.description = 'Description is required';

    setErrors(newErrors);
    return Object.keys(newErrors).length === 0;
  };

  const handleSubmit = (e) => {
    e.preventDefault();
    if (validate()) {
      setIsLoading(true);
      
      setTimeout(() => {
        // 1. Get existing requests
        const existingTasks = JSON.parse(localStorage.getItem('tasks')) || [];
        
        // 2. Find and update the task
        const updatedTasks = existingTasks.map(task => {
          if (task.id === id) {
            return {
              ...task,
              title: formData.title,
              description: formData.description,
              priority: formData.priority,
              dueDate: formData.dueDate,
              // We do not modify the status here, the object spread already preserves it
              // status: task.status
            };
          }
          return task;
        });
        
        // 3. Save to LocalStorage
        localStorage.setItem('tasks', JSON.stringify(updatedTasks));
        
        // 4. Show notification & UI changes
        toast.success('Task updated successfully!');
        setIsLoading(false);
        setIsSuccess(true);
        
        // 5. Redirect after a short delay
        setTimeout(() => {
          setIsSuccess(false);
          navigate('/employee/my-tasks');
        }, 1500);
      }, 800); // Small delay for better UX
    }
  };

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
    if (errors[e.target.name]) {
      setErrors({ ...errors, [e.target.name]: '' });
    }
  };

  if (!taskExists) {
    return (
      <div className="flex flex-col items-center justify-center h-[50vh] text-center">
        <h2 className="text-2xl font-bold text-white mb-2">Task Not Found</h2>
        <p className="text-indigo-200/80">Redirecting you back to your tasks...</p>
      </div>
    );
  }

  return (
    <motion.div 
      initial={{ opacity: 0, y: 20 }}
      animate={{ opacity: 1, y: 0 }}
      transition={{ duration: 0.5 }}
      className="max-w-3xl mx-auto space-y-8"
    >
      <div>
        <h1 className="text-3xl font-bold text-white tracking-tight mb-2">Edit Task</h1>
        <p className="text-indigo-200/80">Update the details of your task below.</p>
      </div>

      <div className="bg-white/5 backdrop-blur-xl border border-white/10 rounded-[2rem] shadow-2xl p-6 md:p-10 relative overflow-hidden">
        {/* Decorative elements */}
        <div className="absolute top-0 right-0 w-64 h-64 bg-indigo-500/10 rounded-full mix-blend-screen filter blur-[80px] pointer-events-none"></div>

        {isSuccess ? (
          <motion.div 
            initial={{ opacity: 0, scale: 0.9 }}
            animate={{ opacity: 1, scale: 1 }}
            className="flex flex-col items-center justify-center py-16 text-center"
          >
            <div className="w-20 h-20 bg-emerald-500/20 text-emerald-400 rounded-full flex items-center justify-center mb-6 border border-emerald-500/30">
              <CheckCircle2 size={40} />
            </div>
            <h3 className="text-2xl font-bold text-white mb-2">Task Updated!</h3>
            <p className="text-indigo-200/80 max-w-sm">
              Your task changes have been saved successfully.
            </p>
          </motion.div>
        ) : (
          <form onSubmit={handleSubmit} className="space-y-6 relative z-10">
            <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
              
              {/* Task Title */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-indigo-100/80 mb-2 ml-1">Task Title</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Type className="h-5 w-5 text-indigo-300/50" />
                  </div>
                  <input 
                    type="text" 
                    name="title"
                    value={formData.title}
                    onChange={handleChange}
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border ${errors.title ? 'border-rose-500/50 focus:ring-rose-500/50' : 'border-white/10 focus:ring-indigo-500/50'} text-white placeholder-indigo-300/30 focus:outline-none focus:ring-2 focus:border-transparent transition-all backdrop-blur-sm`}
                    placeholder="e.g., Update documentation"
                  />
                </div>
                {errors.title && <p className="mt-1.5 text-sm text-rose-400 ml-1">{errors.title}</p>}
              </div>

              {/* Priority */}
              <div>
                <label className="block text-sm font-medium text-indigo-100/80 mb-2 ml-1">Priority</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Flag className="h-5 w-5 text-indigo-300/50" />
                  </div>
                  <select 
                    name="priority"
                    value={formData.priority}
                    onChange={handleChange}
                    className={`w-full pl-11 pr-10 py-3.5 rounded-xl bg-slate-900/50 border ${errors.priority ? 'border-rose-500/50 focus:ring-rose-500/50' : 'border-white/10 focus:ring-indigo-500/50'} text-white appearance-none focus:outline-none focus:ring-2 focus:border-transparent transition-all backdrop-blur-sm`}
                  >
                    <option value="" disabled className="text-slate-500">Select priority...</option>
                    {priorities.map(priority => (
                      <option key={priority.value} value={priority.value} className="bg-slate-800 text-white">
                        {priority.label}
                      </option>
                    ))}
                  </select>
                  <div className="absolute inset-y-0 right-0 pr-4 flex items-center pointer-events-none text-indigo-300/50">
                    <svg className="w-5 h-5" fill="none" stroke="currentColor" viewBox="0 0 24 24"><path strokeLinecap="round" strokeLinejoin="round" strokeWidth="2" d="M19 9l-7 7-7-7"></path></svg>
                  </div>
                </div>
                {errors.priority && <p className="mt-1.5 text-sm text-rose-400 ml-1">{errors.priority}</p>}
              </div>



              {/* Due Date */}
              <div className="md:col-span-2">
                <label className="block text-sm font-medium text-indigo-100/80 mb-2 ml-1">Due Date</label>
                <div className="relative">
                  <div className="absolute inset-y-0 left-0 pl-4 flex items-center pointer-events-none">
                    <Calendar className="h-5 w-5 text-indigo-300/50" />
                  </div>
                  <input 
                    type="date" 
                    name="dueDate"
                    value={formData.dueDate}
                    onChange={handleChange}
                    className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-slate-900/50 border ${errors.dueDate ? 'border-rose-500/50 focus:ring-rose-500/50' : 'border-white/10 focus:ring-indigo-500/50'} text-white focus:outline-none focus:ring-2 focus:border-transparent transition-all backdrop-blur-sm [color-scheme:dark]`}
                  />
                </div>
                {errors.dueDate && <p className="mt-1.5 text-sm text-rose-400 ml-1">{errors.dueDate}</p>}
              </div>

            </div>

            {/* Description */}
            <div>
              <label className="block text-sm font-medium text-indigo-100/80 mb-2 ml-1">Description</label>
              <div className="relative">
                <div className="absolute top-4 left-0 pl-4 pointer-events-none">
                  <AlignLeft className="h-5 w-5 text-indigo-300/50" />
                </div>
                <textarea 
                  name="description"
                  rows="4"
                  value={formData.description}
                  onChange={handleChange}
                  className={`w-full pl-11 pr-4 py-3.5 rounded-xl bg-white/5 border ${errors.description ? 'border-rose-500/50 focus:ring-rose-500/50' : 'border-white/10 focus:ring-indigo-500/50'} text-white placeholder-indigo-300/30 focus:outline-none focus:ring-2 focus:border-transparent transition-all backdrop-blur-sm resize-none custom-scrollbar`}
                  placeholder="Please provide details about the task..."
                />
              </div>
              {errors.description && <p className="mt-1.5 text-sm text-rose-400 ml-1">{errors.description}</p>}
            </div>

            <div className="pt-4 flex justify-end">
              <motion.button 
                type="submit" 
                disabled={isLoading}
                whileHover={{ scale: 1.02 }}
                whileTap={{ scale: 0.98 }}
                className="w-full sm:w-auto px-8 py-3.5 bg-gradient-to-r from-indigo-600 to-blue-600 hover:from-indigo-500 hover:to-blue-500 text-white font-bold rounded-xl transition-all shadow-lg shadow-indigo-900/40 flex items-center justify-center gap-2 border border-indigo-500/30 disabled:opacity-70 disabled:cursor-not-allowed"
              >
                {isLoading ? (
                  <div className="w-5 h-5 border-2 border-white/30 border-t-white rounded-full animate-spin"></div>
                ) : (
                  <>
                    Save Changes
                    <Save className="w-4 h-4" />
                  </>
                )}
              </motion.button>
            </div>
          </form>
        )}
      </div>
    </motion.div>
  );
};

export default EditTask;
