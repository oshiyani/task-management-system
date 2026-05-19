import React from 'react';
import { motion } from 'framer-motion';

const EmptyState = ({ 
  icon: Icon, 
  title, 
  message, 
  actionButton,
  theme = "indigo" // "indigo" or "purple"
}) => {
  const isPurple = theme === "purple";
  
  const iconColor = isPurple ? "text-purple-400/60" : "text-indigo-400/60";
  const iconBgColor = isPurple ? "bg-purple-500/10" : "bg-indigo-500/10";
  const borderColor = isPurple ? "border-purple-500/20" : "border-indigo-500/20";
  const messageColor = isPurple ? "text-purple-200/70" : "text-indigo-200/70";

  return (
    <div className="flex flex-col items-center justify-center py-20 px-4 text-center relative z-10 w-full h-full min-h-[300px]">
      <motion.div 
        whileHover={{ rotate: 5, scale: 1.05 }}
        transition={{ type: "spring", stiffness: 300 }}
        className={`w-24 h-24 ${iconBgColor} rounded-full flex items-center justify-center mb-6 border ${borderColor}`}
      >
        {Icon && <Icon size={40} className={iconColor} />}
      </motion.div>
      <h3 className="text-xl font-bold text-white mb-2">{title}</h3>
      <p className={`${messageColor} max-w-md`}>
        {message}
      </p>
      {actionButton && (
        <div className="mt-6">
          {actionButton}
        </div>
      )}
    </div>
  );
};

export default EmptyState;
