import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { dbOperations } from '../db/db';
import { Settings, Download, Trash2, AlertCircle } from 'lucide-react';

const AgentSettings: React.FC = () => {
  const { jobs, resumes, chatHistory, showToastMessage } = useAppStore();
  const { isDark } = useTheme();
  const [aiEnabled, setAiEnabled] = useState(true);
  const [notifications, setNotifications] = useState(true);
  const [showConfirmClear, setShowConfirmClear] = useState(false);
  const [showConfirmExport, setShowConfirmExport] = useState(false);

  const handleExportData = () => {
    const data = {
      jobs,
      resumes,
      chatHistory,
      exportDate: new Date().toISOString(),
      version: '1.0.0'
    };

    const jsonString = JSON.stringify(data, null, 2);
    const element = document.createElement('a');
    element.setAttribute('href', 'data:text/plain;charset=utf-8,' + encodeURIComponent(jsonString));
    element.setAttribute('download', `jobgenieai-backup-${new Date().toISOString().split('T')[0]}.json`);
    element.style.display = 'none';
    document.body.appendChild(element);
    element.click();
    document.body.removeChild(element);

    showToastMessage('Data exported successfully!', 'success');
    setShowConfirmExport(false);
  };

  const handleClearData = async () => {
    try {
      await dbOperations.clearAllData();
      showToastMessage('All data cleared!', 'success');
      setShowConfirmClear(false);
      // In a real app, you'd also reset the store
    } catch (error) {
      showToastMessage('Failed to clear data', 'error');
    }
  };

  const handleImportData = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    const reader = new FileReader();
    reader.onload = async (event) => {
      try {
        const data = JSON.parse(event.target?.result as string);
        
        // Store imported data
        for (const job of data.jobs) {
          await dbOperations.addJob({
            ...job,
            appliedDate: typeof job.appliedDate === 'string' 
              ? new Date(job.appliedDate).getTime() 
              : job.appliedDate
          });
        }

        for (const resume of data.resumes) {
          await dbOperations.addResume({
            ...resume,
            uploadedDate: typeof resume.uploadedDate === 'string' 
              ? new Date(resume.uploadedDate).getTime() 
              : resume.uploadedDate
          });
        }

        showToastMessage('Data imported successfully!', 'success');
      } catch (error) {
        showToastMessage('Failed to import data', 'error');
      }
    };
    reader.readAsText(file);
  };

  return (
    <div className={`p-8 max-w-4xl mx-auto transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="mb-8">
        <h1 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Agent Settings</h1>
        <p className={isDark ? 'text-gray-400' : 'text-gray-700'}>Configure your AI assistant and data preferences</p>
      </div>

      {/* AI Settings */}
      <div className="glass p-8 rounded-xl mb-6">
        <h2 className={`text-xl font-bold mb-6 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          <Settings size={24} /> Agent Configuration
        </h2>

        <div className="space-y-6">
          {/* AI Toggle */}
          <div className="flex items-center justify-between p-4 bg-dark-700 bg-opacity-50 rounded-lg">
            <div>
              <p className="font-semibold text-white">Enable AI Assistant</p>
              <p className="text-sm text-gray-400 mt-1">Allow the AI agent to provide suggestions and help</p>
            </div>
            <button
              onClick={() => setAiEnabled(!aiEnabled)}
              className={`w-14 h-8 rounded-full transition-all ${
                aiEnabled
                  ? 'bg-green-500'
                  : 'bg-gray-600'
              } flex items-center`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full transition-all ${
                  aiEnabled ? 'translate-x-7' : 'translate-x-1'
                }`}
              ></div>
            </button>
          </div>

          {/* Notifications Toggle */}
          <div className="flex items-center justify-between p-4 bg-dark-700 bg-opacity-50 rounded-lg">
            <div>
              <p className="font-semibold text-white">Enable Notifications</p>
              <p className="text-sm text-gray-400 mt-1">Receive alerts for interviews and reminders</p>
            </div>
            <button
              onClick={() => setNotifications(!notifications)}
              className={`w-14 h-8 rounded-full transition-all ${
                notifications
                  ? 'bg-green-500'
                  : 'bg-gray-600'
              } flex items-center`}
            >
              <div
                className={`w-6 h-6 bg-white rounded-full transition-all ${
                  notifications ? 'translate-x-7' : 'translate-x-1'
                }`}
              ></div>
            </button>
          </div>

          {/* Theme Selection */}
          <div className="p-4 bg-dark-700 bg-opacity-50 rounded-lg">
            <p className="font-semibold text-white mb-3">Theme</p>
            <div className="flex gap-3">
              {['dark', 'light', 'auto'].map(theme => (
                <button
                  key={theme}
                  className={`px-4 py-2 rounded-lg transition-all capitalize ${
                    theme === 'dark'
                      ? 'bg-purple-500 text-white'
                      : 'glass hover:border-gray-600'
                  }`}
                >
                  {theme}
                </button>
              ))}
            </div>
          </div>
        </div>
      </div>

      {/* Data Management */}
      <div className="glass p-8 rounded-xl mb-6">
        <h2 className={`text-xl font-bold mb-6 ${isDark ? 'text-white' : 'text-gray-900'}`}>📊 Data Management</h2>

        <div className="space-y-4">
          {/* Current Data Stats */}
          <div className="grid grid-cols-4 gap-4 mb-6">
            <div className="bg-dark-700 bg-opacity-50 p-4 rounded-lg text-center">
              <p className="text-2xl font-bold text-blue-400">{jobs.length}</p>
              <p className="text-xs text-gray-400 mt-1">Jobs</p>
            </div>
            <div className="bg-dark-700 bg-opacity-50 p-4 rounded-lg text-center">
              <p className="text-2xl font-bold text-green-400">{resumes.length}</p>
              <p className="text-xs text-gray-400 mt-1">Resumes</p>
            </div>
            <div className="bg-dark-700 bg-opacity-50 p-4 rounded-lg text-center">
              <p className="text-2xl font-bold text-purple-400">{chatHistory.length}</p>
              <p className="text-xs text-gray-400 mt-1">Chat Messages</p>
            </div>
            <div className="bg-dark-700 bg-opacity-50 p-4 rounded-lg text-center">
              <p className="text-2xl font-bold text-yellow-400">
                {(JSON.stringify({ jobs, resumes, chatHistory }).length / 1024).toFixed(1)}
              </p>
              <p className="text-xs text-gray-400 mt-1">Data Size (KB)</p>
            </div>
          </div>

          {/* Export Data */}
          <div className="p-4 bg-dark-700 bg-opacity-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">Export Your Data</p>
                <p className="text-sm text-gray-400 mt-1">Download all your data as JSON backup</p>
              </div>
              <button
                onClick={() => setShowConfirmExport(true)}
                className="px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all flex items-center gap-2"
              >
                <Download size={18} /> Export
              </button>
            </div>
          </div>

          {/* Import Data */}
          <div className="p-4 bg-dark-700 bg-opacity-50 rounded-lg">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">Import Data</p>
                <p className="text-sm text-gray-400 mt-1">Restore from a previous backup</p>
              </div>
              <label className="px-6 py-2 bg-green-500 hover:bg-green-600 text-white rounded-lg font-semibold transition-all cursor-pointer">
                Import
                <input
                  type="file"
                  accept=".json"
                  onChange={handleImportData}
                  className="hidden"
                />
              </label>
            </div>
          </div>

          {/* Clear Data */}
          <div className="p-4 bg-dark-700 bg-opacity-50 rounded-lg border-l-4 border-red-500">
            <div className="flex items-center justify-between">
              <div>
                <p className="font-semibold text-white">Clear All Data</p>
                <p className="text-sm text-red-400 mt-1">This action cannot be undone</p>
              </div>
              <button
                onClick={() => setShowConfirmClear(true)}
                className="px-6 py-2 bg-red-500 hover:bg-red-600 text-white rounded-lg font-semibold transition-all flex items-center gap-2"
              >
                <Trash2 size={18} /> Clear
              </button>
            </div>
          </div>
        </div>
      </div>

      {/* App Info */}
      <div className="glass p-8 rounded-xl">
        <h2 className={`text-xl font-bold mb-4 ${isDark ? 'text-white' : 'text-gray-900'}`}>About</h2>
        <div className={`space-y-3 text-sm ${isDark ? 'text-gray-400' : 'text-gray-700'}`}>
          <p><span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>App Name:</span> JobGenieAI ✨</p>
          <p><span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Version:</span> 1.0.0</p>
          <p><span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Build:</span> {new Date().toLocaleDateString()}</p>
          <p><span className={`font-semibold ${isDark ? 'text-white' : 'text-gray-900'}`}>Storage:</span> IndexedDB (Local)</p>
          <p className="mt-4 text-xs">Made with ❤️ to help you land your dream job</p>
        </div>
      </div>

      {/* Confirmation Modals */}
      {showConfirmExport && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="glass p-8 rounded-xl max-w-md w-full">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <AlertCircle size={24} /> Confirm Export
            </h3>
            <p className="text-gray-400 mb-6">
              This will download all your data including jobs, resumes, and chat history as a JSON file.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleExportData}
                className="flex-1 bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
              >
                Export
              </button>
              <button
                onClick={() => setShowConfirmExport(false)}
                className="flex-1 bg-dark-700 hover:bg-dark-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}

      {showConfirmClear && (
        <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
          <div className="glass p-8 rounded-xl max-w-md w-full">
            <h3 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
              <AlertCircle size={24} className="text-red-400" /> Clear All Data?
            </h3>
            <p className="text-gray-400 mb-6">
              This will permanently delete all your jobs, resumes, and chat history. This action cannot be undone.
            </p>
            <div className="flex gap-3">
              <button
                onClick={handleClearData}
                className="flex-1 bg-red-500 hover:bg-red-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
              >
                Clear All
              </button>
              <button
                onClick={() => setShowConfirmClear(false)}
                className="flex-1 bg-dark-700 hover:bg-dark-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
              >
                Cancel
              </button>
            </div>
          </div>
        </div>
      )}
    </div>
  );
};

export default AgentSettings;
