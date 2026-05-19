import React from 'react';
import { Routes, Route, Navigate } from 'react-router-dom';
import MainLayout from '../layouts/MainLayout';
import Welcome from '../pages/Welcome';
import Login from '../pages/Login';
import Register from '../pages/Register';
import EmployeeDashboard from '../pages/EmployeeDashboard';
import AdminDashboard from '../pages/AdminDashboard';
import AdminTasks from '../pages/AdminTasks';
import AdminManageTasks from '../pages/AdminManageTasks';
import Profile from '../pages/Profile';
import NotFound from '../pages/NotFound';
import CreateTask from '../pages/CreateTask';
import EditTask from '../pages/EditTask';
import MyTasks from '../pages/MyTasks';
import ProtectedRoute from './ProtectedRoute';

const AppRoutes = () => {
  return (
    <Routes>
      <Route path="/" element={<Welcome />} />
      <Route path="/login" element={<Login />} />
      <Route path="/register" element={<Register />} />
      
      {/* Protected Routes Wrapper (MainLayout) */}
      <Route element={<ProtectedRoute><MainLayout /></ProtectedRoute>}>
        {/* Employee Routes */}
        <Route element={<ProtectedRoute allowedRoles={['employee']} />}>
          <Route path="/employee/dashboard" element={<EmployeeDashboard />} />
          <Route path="/employee/create-task" element={<CreateTask />} />
          <Route path="/employee/edit-task/:id" element={<EditTask />} />
          <Route path="/employee/my-tasks" element={<MyTasks />} />
        </Route>

        {/* Admin Routes */}
        <Route element={<ProtectedRoute allowedRoles={['admin']} />}>
          <Route path="/admin/dashboard" element={<AdminDashboard />} />
          <Route path="/admin/tasks" element={<AdminTasks />} />
          <Route path="/admin/manage-tasks" element={<AdminManageTasks />} />
        </Route>

        {/* Shared Protected Routes */}
        <Route path="/profile" element={<Profile />} />
      </Route>

      <Route path="*" element={<NotFound />} />
    </Routes>
  );
};

export default AppRoutes;
