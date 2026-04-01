import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { dbOperations } from '../db/db';
import JobForm from '../components/JobForm';
import { Briefcase, TrendingUp, Calendar, Gift, Plus, ExternalLink } from 'lucide-react';

const Dashboard: React.FC = () => {
  const { jobs, addJob, showToastMessage } = useAppStore();
  const { isDark } = useTheme();
  const [showJobForm, setShowJobForm] = useState(false);
  const [stats, setStats] = useState({
    todayProgress: 45,
    activePipeline: 0,
    interviews: 0,
    offers: 0
  });

  useEffect(() => {
    updateStats();
  }, [jobs]);

  const updateStats = () => {
    const interviews = jobs.filter(j => j.status === 'interview').length;
    const offers = jobs.filter(j => j.status === 'offer').length;
    
    setStats({
      todayProgress: 45,
      activePipeline: jobs.length,
      interviews,
      offers
    });
  };

  const handleAddJob = async () => {
    setShowJobForm(true);
  };

  const getStatusColor = (status: string) => {
    switch (status) {
      case 'applied':
        return 'bg-blue-500 bg-opacity-20 border-blue-500 text-blue-300';
      case 'interview':
        return 'bg-purple-500 bg-opacity-20 border-purple-500 text-purple-300';
      case 'offer':
        return 'bg-green-500 bg-opacity-20 border-green-500 text-green-300';
      case 'rejected':
        return 'bg-red-500 bg-opacity-20 border-red-500 text-red-300';
      default:
        return 'bg-gray-500 bg-opacity-20 border-gray-500 text-gray-300';
    }
  };

  return (
    <div className={`p-8 space-y-8 max-w-7xl mx-auto transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      {/* Welcome Header */}
      <div className="mb-12">
        <div className="flex items-start justify-between">
          <div>
            <h1 className={`text-4xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Welcome back, Guest! 👋</h1>
            <p className={`text-lg ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>AI-powered job search command center</p>
          </div>
          <button
            onClick={handleAddJob}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Plus size={20} /> Add Job
          </button>
        </div>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4">
        {/* Today's Mission */}
        <div className="glass p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-300">Today's Mission</h3>
            <div className="w-10 h-10 bg-blue-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <TrendingUp size={20} className="text-blue-400" />
            </div>
          </div>
          <p className={`text-3xl font-bold mb-3 ${isDark ? 'text-white' : 'text-gray-900'}`}>{stats.todayProgress}%</p>
          <div className="w-full bg-dark-700 rounded-full h-2">
            <div
              className="bg-gradient-to-r from-blue-500 to-cyan-500 h-2 rounded-full transition-all"
              style={{ width: `${stats.todayProgress}%` }}
            ></div>
          </div>
          <p className={`text-xs mt-3 ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>Keep up the momentum! 🚀</p>
        </div>

        {/* Active Pipeline */}
        <div className="glass p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-300">Active Pipeline</h3>
            <div className="w-10 h-10 bg-purple-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Briefcase size={20} className="text-purple-400" />
            </div>
          </div>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{stats.activePipeline}</p>
          <p className="text-xs text-green-400 mt-3">+2 this week 📈</p>
        </div>

        {/* Interviews Lined Up */}
        <div className="glass p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-300">Interviews</h3>
            <div className="w-10 h-10 bg-green-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Calendar size={20} className="text-green-400" />
            </div>
          </div>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{stats.interviews}</p>
          <p className={`text-xs mt-3 ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>Next: In 3 days</p>
        </div>

        {/* Offers Received */}
        <div className="glass p-6 rounded-xl">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-sm font-semibold text-gray-300">Offers</h3>
            <div className="w-10 h-10 bg-yellow-500 bg-opacity-20 rounded-lg flex items-center justify-center">
              <Gift size={20} className="text-yellow-400" />
            </div>
          </div>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{stats.offers}</p>
          <p className="text-xs text-yellow-400 mt-3">🎉 Decide within 5 days</p>
        </div>
      </div>

      {/* Recent Activity */}
      <div className="glass p-8 rounded-xl">
        <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Recent Activity</h2>
        {jobs.length === 0 ? (
          <div className="text-center py-12">
            <Briefcase size={48} className="mx-auto text-gray-600 mb-4" />
            <p className={isDark ? 'text-gray-400' : 'text-gray-700'}>No jobs added yet. Start by adding your first application!</p>
          </div>
        ) : (
          <div className="space-y-3">
            {jobs.slice(0, 5).map(job => (
              <div key={job.id} className="flex items-center justify-between p-4 bg-dark-700 bg-opacity-50 rounded-lg hover:bg-opacity-70 transition-all">
                <div className="flex-1">
                  <div className="flex items-center gap-2">
                    <h4 className="font-semibold text-white">{job.role}</h4>
                    {job.linkedinUrl && (
                      <a
                        href={job.linkedinUrl}
                        target="_blank"
                        rel="noopener noreferrer"
                        className="text-blue-400 hover:text-blue-300"
                      >
                        <ExternalLink size={16} />
                      </a>
                    )}
                  </div>
                  <p className="text-sm text-gray-400">{job.company}</p>
                  {job.resumeUsed && (
                    <p className="text-xs text-purple-400 mt-1">Resume: {job.resumeUsed}</p>
                  )}
                  {job.notes && (
                    <p className="text-xs text-gray-500 mt-1 italic">{job.notes}</p>
                  )}
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold border ${getStatusColor(job.status)}`}>
                  {job.status.charAt(0).toUpperCase() + job.status.slice(1)}
                </span>
              </div>
            ))}
          </div>
        )}
      </div>

      {/* Next Actions */}
      <div className="glass p-8 rounded-xl">
        <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>Next Actions</h2>
        <div className="space-y-3">
          <label className="flex items-center p-4 bg-dark-700 bg-opacity-50 rounded-lg hover:bg-opacity-70 transition-all cursor-pointer">
            <input type="checkbox" className="w-5 h-5 accent-blue-500" />
            <span className="ml-3 text-white">Follow up on tech interview</span>
          </label>
          <label className="flex items-center p-4 bg-dark-700 bg-opacity-50 rounded-lg hover:bg-opacity-70 transition-all cursor-pointer">
            <input type="checkbox" className="w-5 h-5 accent-blue-500" />
            <span className="ml-3 text-white">Update resume with new skills</span>
          </label>
          <label className="flex items-center p-4 bg-dark-700 bg-opacity-50 rounded-lg hover:bg-opacity-70 transition-all cursor-pointer">
            <input type="checkbox" className="w-5 h-5 accent-blue-500" />
            <span className="ml-3 text-white">LinkedIn: Add 5 new connections</span>
          </label>
        </div>
      </div>
      <JobForm
        isOpen={showJobForm}
        onClose={() => setShowJobForm(false)}
        resumeNames={jobs.length > 0 ? [] : []}
      />
    </div>
  );
};

export default Dashboard;
