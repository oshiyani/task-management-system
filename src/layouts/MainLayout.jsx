import React, { useState } from 'react';
import { Link, Outlet, useLocation, useNavigate } from 'react-router-dom';
import { useAuth } from '../context/AuthContext';
import { 
  LayoutDashboard, 
  PlusCircle, 
  CalendarDays, 
  User, 
  LogOut, 
  Menu, 
  X,
  Bell,
  Users,
  ClipboardList
} from 'lucide-react';
import { motion, AnimatePresence } from 'framer-motion';

const MainLayout = () => {
  const [isMobileMenuOpen, setIsMobileMenuOpen] = useState(false);
  const location = useLocation();
  const navigate = useNavigate();

  const isAdmin = location.pathname.startsWith('/admin');

  const employeeLinks = [
    { name: 'Dashboard', path: '/employee/dashboard', icon: LayoutDashboard },
    { name: 'Create Task', path: '/employee/create-task', icon: PlusCircle },
    { name: 'My Tasks', path: '/employee/my-tasks', icon: CalendarDays }
  ];

  const adminLinks = [
    { name: 'Dashboard', path: '/admin/dashboard', icon: LayoutDashboard },
    { name: 'All Tasks', path: '/admin/tasks', icon: ClipboardList },
    { name: 'Manage Tasks', path: '/admin/manage-tasks', icon: Users }
  ];

  const navLinks = isAdmin ? adminLinks : employeeLinks;

  const { currentUser, logout } = useAuth();

  const handleLogout = () => {
    logout();
    navigate('/login');
  };

  return (
    <div className="min-h-screen bg-slate-950 flex font-sans relative overflow-hidden text-slate-100">
      {/* Global Background Elements */}
      {isAdmin ? (
        <>
          <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-purple-600/20 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-amber-600/10 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>
        </>
      ) : (
        <>
          <div className="absolute top-[-20%] left-[-10%] w-[800px] h-[800px] bg-indigo-600/20 rounded-full mix-blend-screen filter blur-[150px] pointer-events-none"></div>
          <div className="absolute bottom-[-20%] right-[-10%] w-[600px] h-[600px] bg-blue-600/20 rounded-full mix-blend-screen filter blur-[120px] pointer-events-none"></div>
        </>
      )}

      {/* Mobile Sidebar Overlay */}
      <AnimatePresence>
        {isMobileMenuOpen && (
          <motion.div 
            initial={{ opacity: 0 }}
            animate={{ opacity: 1 }}
            exit={{ opacity: 0 }}
            onClick={() => setIsMobileMenuOpen(false)}
            className="fixed inset-0 bg-slate-950/60 backdrop-blur-sm z-40 md:hidden"
          />
        )}
      </AnimatePresence>

      {/* Sidebar */}
      <motion.aside 
        className={`fixed md:static inset-y-0 left-0 z-50 w-72 bg-white/5 backdrop-blur-2xl border-r border-white/10 flex flex-col transition-transform duration-300 ease-in-out ${
          isMobileMenuOpen ? 'translate-x-0' : '-translate-x-full md:translate-x-0'
        }`}
      >
        <div className="h-20 flex items-center justify-between px-6 border-b border-white/10">
          <Link to={isAdmin ? "/admin/dashboard" : "/employee/dashboard"} className="flex items-center gap-2">
            <div className={`w-8 h-8 rounded-lg flex items-center justify-center shadow-lg ${isAdmin ? 'bg-gradient-to-tr from-purple-500 to-pink-500 shadow-purple-500/30' : 'bg-gradient-to-tr from-blue-500 to-indigo-500 shadow-indigo-500/30'}`}>
              <CalendarDays className="w-5 h-5 text-white" />
            </div>
            <h1 className="text-xl font-bold bg-clip-text text-transparent bg-gradient-to-r from-blue-200 to-indigo-200 tracking-tight">
              TaskConnect {isAdmin && <span className="text-xs text-purple-400 font-medium tracking-normal ml-1 border border-purple-500/30 bg-purple-500/10 px-1.5 py-0.5 rounded">ADMIN</span>}
            </h1>
          </Link>
          <button 
            className="md:hidden text-slate-400 hover:text-white"
            onClick={() => setIsMobileMenuOpen(false)}
          >
            <X size={24} />
          </button>
        </div>
        
        <nav className="flex-1 px-4 py-8 space-y-2 overflow-y-auto custom-scrollbar">
          {navLinks.map((link) => {
            const isActive = location.pathname === link.path;
            const Icon = link.icon;
            
            return (
              <Link 
                key={link.name} 
                to={link.path} 
                onClick={() => setIsMobileMenuOpen(false)}
                className="block relative"
              >
                {isActive && (
                  <motion.div 
                    layoutId="active-nav"
                    className={`absolute inset-0 border rounded-xl ${isAdmin ? 'bg-gradient-to-r from-purple-500/20 to-pink-500/20 border-purple-500/30' : 'bg-gradient-to-r from-indigo-500/20 to-purple-500/20 border-indigo-500/30'}`}
                    transition={{ type: "spring", stiffness: 300, damping: 30 }}
                  />
                )}
                <div className={`relative flex items-center gap-3 px-4 py-3.5 rounded-xl transition-colors ${
                  isActive ? (isAdmin ? 'text-purple-200' : 'text-indigo-200') : 'text-slate-400 hover:text-slate-200 hover:bg-white/5'
                }`}>
                  <Icon size={20} className={isActive ? (isAdmin ? 'text-purple-400' : 'text-indigo-400') : ''} />
                  <span className="font-medium">{link.name}</span>
                </div>
              </Link>
            );
          })}
        </nav>
        
        <div className="p-4 border-t border-white/10">
          <button 
            onClick={handleLogout}
            className="flex items-center gap-3 w-full px-4 py-3.5 rounded-xl text-rose-400 hover:bg-rose-500/10 hover:text-rose-300 transition-colors group"
          >
            <LogOut size={20} className="group-hover:scale-110 transition-transform" />
            <span className="font-medium">Logout</span>
          </button>
        </div>
      </motion.aside>

      {/* Main Content Wrapper */}
      <div className="flex-1 flex flex-col min-w-0 h-screen overflow-hidden relative z-10">
        
        {/* Top Navbar */}
        <header className="h-20 bg-white/5 backdrop-blur-xl border-b border-white/10 flex items-center justify-between px-6 z-20">
          <div className="flex items-center gap-4">
            <button 
              className="md:hidden p-2 text-slate-300 hover:bg-white/10 rounded-lg transition-colors"
              onClick={() => setIsMobileMenuOpen(true)}
            >
              <Menu size={24} />
            </button>
            <h2 className="hidden sm:block text-lg font-semibold text-slate-200">
              {navLinks.find(link => link.path === location.pathname)?.name || 'Dashboard'}
            </h2>
          </div>

          <div className="flex items-center gap-4">
            <button className="p-2.5 text-slate-400 hover:text-white hover:bg-white/10 rounded-full transition-all relative">
              <Bell size={20} />
              <span className="absolute top-2 right-2.5 w-2 h-2 bg-rose-500 rounded-full animate-pulse"></span>
            </button>
            
            <div className="h-8 w-[1px] bg-white/10 mx-2"></div>
            
            <button className="flex items-center gap-3 hover:bg-white/5 p-1.5 rounded-xl transition-colors">
              <div className={`w-10 h-10 rounded-lg flex items-center justify-center font-bold text-white shadow-lg ${isAdmin ? 'bg-gradient-to-tr from-purple-500 to-pink-500 shadow-purple-500/20' : 'bg-gradient-to-tr from-indigo-500 to-purple-500 shadow-indigo-500/20'}`}>
                {currentUser ? currentUser.name.substring(0, 2).toUpperCase() : (isAdmin ? 'AD' : 'JD')}
              </div>
              <div className="hidden md:block text-left">
                <p className="text-sm font-semibold text-slate-200 leading-tight">{currentUser ? currentUser.name : (isAdmin ? 'Admin User' : 'John Doe')}</p>
                <p className="text-xs text-indigo-300/80 capitalize">{currentUser ? currentUser.role : (isAdmin ? 'Administrator' : 'Software Engineer')}</p>
              </div>
            </button>
          </div>
        </header>

        {/* Page Content */}
        <main className="flex-1 overflow-y-auto p-4 md:p-8 custom-scrollbar">
          <div className="max-w-7xl mx-auto h-full">
            <Outlet />
          </div>
        </main>

      </div>
    </div>
  );
};

export default MainLayout;
