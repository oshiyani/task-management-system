import React from 'react';
import { motion } from 'framer-motion';

const StatCard = ({ title, value, icon: Icon, theme = 'blue', subtitle, progress }) => {
  const themeStyles = {
    blue: {
      text: 'text-blue-400',
      bg: 'bg-blue-500/20',
      border: 'border-blue-500/20',
      gradient: 'from-blue-500 to-indigo-500'
    },
    emerald: {
      text: 'text-emerald-400',
      bg: 'bg-emerald-500/20',
      border: 'border-emerald-500/20',
      gradient: 'from-emerald-500 to-teal-500'
    },
    amber: {
      text: 'text-amber-400',
      bg: 'bg-amber-500/20',
      border: 'border-amber-500/20',
      gradient: 'from-amber-500 to-orange-500'
    },
    rose: {
      text: 'text-rose-400',
      bg: 'bg-rose-500/20',
      border: 'border-rose-500/20',
      gradient: 'from-rose-500 to-pink-500'
    },
    purple: {
      text: 'text-purple-400',
      bg: 'bg-purple-500/20',
      border: 'border-purple-500/20',
      gradient: 'from-purple-500 to-fuchsia-500'
    }
  };

  const currentTheme = themeStyles[theme] || themeStyles.blue;

  return (
    <motion.div 
      whileHover={{ y: -5 }}
      transition={{ duration: 0.2 }}
      className="bg-white/5 backdrop-blur-xl border border-white/10 p-6 rounded-[2rem] shadow-xl relative overflow-hidden group"
    >
      <div className="absolute top-0 right-0 p-6 opacity-10 group-hover:opacity-30 transition-opacity duration-500">
        <Icon size={80} className={currentTheme.text} />
      </div>
      
      <div className="relative z-10 flex flex-col h-full">
        <div className="flex items-center gap-4 mb-6">
          <div className={`w-14 h-14 rounded-2xl ${currentTheme.bg} ${currentTheme.text} flex items-center justify-center border ${currentTheme.border} group-hover:scale-110 transition-transform duration-300`}>
            <Icon size={28} />
          </div>
          <div>
            <p className="text-sm font-medium text-indigo-200/70">{title}</p>
            <p className="text-3xl font-bold text-white">{value}</p>
          </div>
        </div>
        
        <div className="mt-auto">
          {progress !== undefined && (
            <div className="w-full bg-white/5 rounded-full h-2 mb-2">
              <motion.div 
                initial={{ width: 0 }}
                animate={{ width: `${progress}%` }}
                transition={{ duration: 1, ease: "easeOut" }}
                className={`bg-gradient-to-r ${currentTheme.gradient} h-2 rounded-full`} 
              />
            </div>
          )}
          {subtitle && (
            <p className="text-xs text-indigo-300/60 font-medium">{subtitle}</p>
          )}
        </div>
      </div>
    </motion.div>
  );
};

export default StatCard;
