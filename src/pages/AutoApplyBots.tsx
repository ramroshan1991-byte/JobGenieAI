import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { Wand2, Settings, Play, Pause, FileText, Upload } from 'lucide-react';

interface AutoApplySession {
  id: string;
  preferences: {
    jobTitle: string;
    location: string;
    salaryMin: number;
    experience: string;
    platforms: string[];
    resumeId?: string;
  };
  applicationsCount: number;
  isRunning: boolean;
  startedAt: Date;
}

const AutoApplyBots = (): JSX.Element => {
  const { showToastMessage, resumes } = useAppStore();
  const { isDark, colors } = useTheme();
  const [sessions, setSessions] = useState<AutoApplySession[]>([]);
  const [showForm, setShowForm] = useState(false);
  const [formData, setFormData] = useState({
    jobTitle: '',
    location: '',
    salaryMin: 50000,
    experience: 'entry',
    platforms: ['linkedin'],
    resumeId: ''
  });

  const handleCreateSession = () => {
    if (!formData.jobTitle.trim() || !formData.location.trim()) {
      showToastMessage('Please fill all fields', 'error');
      return;
    }

    if (!formData.resumeId) {
      showToastMessage('Please select a resume', 'error');
      return;
    }

    const newSession: AutoApplySession = {
      id: Date.now().toString(),
      preferences: { ...formData },
      applicationsCount: 0,
      isRunning: false,
      startedAt: new Date()
    };

    setSessions(prev => [newSession, ...prev]);
    setShowForm(false);
    setFormData({ jobTitle: '', location: '', salaryMin: 50000, experience: 'entry', platforms: ['linkedin'], resumeId: '' });
    showToastMessage('Auto-Apply session created!', 'success');
  };

  const toggleSession = (sessionId: string) => {
    setSessions(sessions.map(session => {
      if (session.id === sessionId) {
        const isNowRunning = !session.isRunning;
        if (isNowRunning) {
          // Simulate auto-apply
          const interval = setInterval(() => {
            setSessions(prev => prev.map(s => 
              s.id === sessionId ? { ...s, applicationsCount: s.applicationsCount + 1 } : s
            ));
          }, 3000);
          setTimeout(() => clearInterval(interval), 30000);
        }
        return { ...session, isRunning: isNowRunning };
      }
      return session;
    }));
    showToastMessage(sessions.find(s => s.id === sessionId)?.isRunning ? 'Auto-Apply paused' : 'Auto-Apply started!', 'success');
  };

  const deleteSession = (sessionId: string) => {
    setSessions(sessions.filter(s => s.id !== sessionId));
    showToastMessage('Session deleted!', 'success');
  };

  const getResumeName = (resumeId: string) => {
    return resumes.find(r => r.id === resumeId)?.fileName || 'Unknown';
  };

  return (
    <div className={`p-8 max-w-7xl mx-auto transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="mb-8">
        <h1 className={`text-3xl font-bold mb-2 ${colors.text.primary}`}>Auto-Apply Bots</h1>
        <p className={colors.text.secondary}>Simulate automatic job applications with your preferences and resume</p>
      </div>

      {/* Create Session */}
      {showForm ? (
        <div className={`glass p-8 rounded-xl mb-8 transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-gray-100 bg-opacity-50'}`}>
          <h2 className={`text-xl font-bold mb-6 ${colors.text.primary}`}>Create Auto-Apply Session</h2>
          <div className="space-y-4">
            <div>
              <label className={`block text-sm font-semibold mb-2 ${colors.text.primary}`}>Job Title *</label>
              <input
                type="text"
                value={formData.jobTitle}
                onChange={(e) => setFormData({ ...formData, jobTitle: e.target.value })}
                placeholder="e.g., Senior React Developer"
                className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${colors.input}`}
              />
            </div>

            <div>
              <label className={`block text-sm font-semibold mb-2 ${colors.text.primary}`}>Location *</label>
              <input
                type="text"
                value={formData.location}
                onChange={(e) => setFormData({ ...formData, location: e.target.value })}
                placeholder="e.g., San Francisco, CA"
                className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${colors.input}`}
              />
            </div>

            <div className="grid grid-cols-2 gap-4">
              <div>
                <label className={`block text-sm font-semibold mb-2 ${colors.text.primary}`}>Minimum Salary</label>
                <input
                  type="number"
                  value={formData.salaryMin}
                  onChange={(e) => setFormData({ ...formData, salaryMin: parseInt(e.target.value) })}
                  placeholder="50000"
                  className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${colors.input}`}
                />
              </div>

              <div>
                <label className={`block text-sm font-semibold mb-2 ${colors.text.primary}`}>Experience Level</label>
                <select
                  value={formData.experience}
                  onChange={(e) => setFormData({ ...formData, experience: e.target.value })}
                  className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${colors.input}`}
                >
                  <option>entry</option>
                  <option>mid</option>
                  <option>senior</option>
                  <option>lead</option>
                </select>
              </div>
            </div>

            <div>
              <label className={`block text-sm font-semibold mb-3 ${colors.text.primary}`}>Select Resume *</label>
              {resumes.length === 0 ? (
                <div className={`p-4 rounded-lg border-2 border-dashed ${isDark ? 'border-gray-700 bg-dark-700 bg-opacity-30' : 'border-gray-300 bg-gray-50'}`}>
                  <p className={`text-sm ${colors.text.secondary}`}>
                    No resumes available. Please upload a resume in Smart Resumes first.
                  </p>
                </div>
              ) : (
                <select
                  value={formData.resumeId}
                  onChange={(e) => setFormData({ ...formData, resumeId: e.target.value })}
                  className={`w-full rounded-lg px-4 py-3 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors ${colors.input}`}
                >
                  <option value="">-- Select a Resume --</option>
                  {resumes.map(resume => (
                    <option key={resume.id} value={resume.id}>{resume.fileName}</option>
                  ))}
                </select>
              )}
            </div>

            <div>
              <label className={`block text-sm font-semibold mb-3 ${colors.text.primary}`}>Job Platforms</label>
              <div className="space-y-2">
                {['linkedin', 'naukri', 'indeed'].map(platform => (
                  <label key={platform} className={`flex items-center gap-3 p-3 rounded-lg cursor-pointer transition-colors ${isDark ? 'bg-dark-700 hover:bg-dark-600' : 'bg-gray-100 hover:bg-gray-200'}`}>
                    <input
                      type="checkbox"
                      checked={formData.platforms.includes(platform)}
                      onChange={(e) => {
                        if (e.target.checked) {
                          setFormData({ ...formData, platforms: [...formData.platforms, platform] });
                        } else {
                          setFormData({ ...formData, platforms: formData.platforms.filter(p => p !== platform) });
                        }
                      }}
                      className="w-4 h-4 accent-blue-500"
                    />
                    <span className={`font-semibold ${colors.text.primary}`}>
                      {platform === 'linkedin' && '💼 LinkedIn'}
                      {platform === 'naukri' && '🏢 Naukri'}
                      {platform === 'indeed' && '🌐 Indeed'}
                    </span>
                  </label>
                ))}
              </div>
            </div>

            <div className="flex gap-3 pt-4">
              <button
                onClick={handleCreateSession}
                className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
              >
                Create Session
              </button>
              <button
                onClick={() => setShowForm(false)}
                className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all ${isDark ? 'bg-dark-700 text-white hover:bg-dark-600' : 'bg-gray-200 text-gray-900 hover:bg-gray-300'}`}
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      ) : (
        <button
          onClick={() => setShowForm(true)}
          className="mb-8 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
        >
          <Wand2 size={20} /> Create New Session
        </button>
      )}

      {/* Sessions Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-6">
        {sessions.length === 0 ? (
          <div className={`col-span-2 glass p-12 rounded-xl text-center transition-colors ${isDark ? 'bg-dark-800 bg-opacity-30' : 'bg-gray-100 bg-opacity-30'}`}>
            <Settings size={48} className={`mx-auto mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
            <p className={colors.text.secondary}>No auto-apply sessions created yet</p>
          </div>
        ) : (
          sessions.map(session => (
            <div key={session.id} className={`glass p-6 rounded-xl transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-gray-100 bg-opacity-50'}`}>
              <div className="flex items-start justify-between mb-4">
                <div className="flex-1">
                  <h3 className={`text-lg font-bold mb-1 ${colors.text.primary}`}>{session.preferences.jobTitle}</h3>
                  <p className={`text-sm ${colors.text.secondary}`}>{session.preferences.location}</p>
                  <div className="mt-2 flex items-center gap-2">
                    <FileText size={16} className="text-blue-400" />
                    <p className={`text-xs ${colors.text.secondary}`}>{getResumeName(session.preferences.resumeId!)}</p>
                  </div>
                </div>
                <div className={`text-right ${session.isRunning ? 'text-green-400' : colors.text.secondary}`}>
                  <p className="text-2xl font-bold">{session.applicationsCount}</p>
                  <p className="text-xs">Applications</p>
                </div>
              </div>

              <div className="space-y-3 mb-4">
                <div className={`p-3 rounded-lg ${isDark ? 'bg-dark-700 bg-opacity-50' : 'bg-white bg-opacity-50'}`}>
                  <p className={`text-xs font-semibold ${colors.text.secondary} mb-1`}>Salary Range</p>
                  <p className={`font-semibold ${colors.text.primary}`}>${session.preferences.salaryMin.toLocaleString()}+</p>
                </div>

                <div className={`p-3 rounded-lg ${isDark ? 'bg-dark-700 bg-opacity-50' : 'bg-white bg-opacity-50'}`}>
                  <p className={`text-xs font-semibold ${colors.text.secondary} mb-1`}>Platforms</p>
                  <div className="flex gap-1">
                    {session.preferences.platforms.map(p => (
                      <span key={p} className="text-xs px-2 py-1 bg-blue-500 bg-opacity-20 text-blue-300 rounded font-semibold">
                        {p === 'linkedin' ? 'LinkedIn' : p === 'naukri' ? 'Naukri' : 'Indeed'}
                      </span>
                    ))}
                  </div>
                </div>
              </div>

              <div className="flex gap-2">
                <button
                  onClick={() => toggleSession(session.id)}
                  className={`flex-1 px-4 py-2 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${
                    session.isRunning 
                      ? 'bg-red-500 hover:bg-red-600 text-white' 
                      : 'bg-green-500 hover:bg-green-600 text-white'
                  }`}
                >
                  {session.isRunning ? <Pause size={16} /> : <Play size={16} />}
                  {session.isRunning ? 'Pause' : 'Start'}
                </button>
                <button
                  onClick={() => deleteSession(session.id)}
                  className={`px-4 py-2 rounded-lg font-semibold transition-all ${isDark ? 'bg-red-500 bg-opacity-20 text-red-400 hover:bg-opacity-30' : 'bg-red-100 text-red-600 hover:bg-red-200'}`}
                >
                  Delete
                </button>
              </div>
            </div>
          ))
        )}
      </div>
    </div>
  );
};

export default AutoApplyBots;
