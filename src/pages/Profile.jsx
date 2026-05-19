import React from 'react';
import { User, Mail, Briefcase, Phone } from 'lucide-react';

const Profile = () => {
  return (
    <div className="max-w-4xl mx-auto space-y-6">
      <div>
        <h1 className="text-2xl font-bold text-slate-800">My Profile</h1>
        <p className="text-slate-500">Manage your personal information and preferences.</p>
      </div>

      <div className="bg-white rounded-2xl shadow-sm border border-slate-100 overflow-hidden">
        <div className="h-32 bg-gradient-to-r from-indigo-500 to-purple-600"></div>
        <div className="px-8 pb-8 relative">
          <div className="w-24 h-24 bg-white rounded-full p-1 absolute -top-12 shadow-lg">
            <div className="w-full h-full bg-slate-200 rounded-full flex items-center justify-center text-slate-500 text-3xl font-bold">
              JD
            </div>
          </div>
          
          <div className="mt-16 flex justify-between items-start">
            <div>
              <h2 className="text-2xl font-bold text-slate-800">John Doe</h2>
              <p className="text-slate-500">Software Engineer</p>
            </div>
            <button className="px-4 py-2 bg-indigo-50 text-indigo-600 font-medium rounded-lg hover:bg-indigo-100 transition-colors">
              Edit Profile
            </button>
          </div>

          <div className="mt-8 grid grid-cols-1 md:grid-cols-2 gap-6">
            <div className="flex items-center gap-3 text-slate-600">
              <Mail className="text-slate-400" size={20} />
              <span>john.doe@company.com</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Phone className="text-slate-400" size={20} />
              <span>+1 (555) 123-4567</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <Briefcase className="text-slate-400" size={20} />
              <span>Engineering Department</span>
            </div>
            <div className="flex items-center gap-3 text-slate-600">
              <User className="text-slate-400" size={20} />
              <span>Employee ID: EMP-2026</span>
            </div>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Profile;
