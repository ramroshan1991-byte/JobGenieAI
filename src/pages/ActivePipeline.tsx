import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { dbOperations } from '../db/db';
import { Plus, Trash2, GripVertical, ExternalLink } from 'lucide-react';
import JobForm from '../components/JobForm';

const ActivePipeline: React.FC = () => {
  const { jobs, updateJob, deleteJob, showToastMessage } = useAppStore();
  const { isDark } = useTheme();
  const [draggedJob, setDraggedJob] = useState<string | null>(null);
  const [showJobForm, setShowJobForm] = useState(false);
  const [sortOrder, setSortOrder] = useState<'newest' | 'oldest'>('newest');

  const columns: Array<'applied' | 'interview' | 'offer' | 'rejected'> = ['applied', 'interview', 'offer', 'rejected'];

  const getColumnJobs = (status: string) => {
    const filtered = jobs.filter(j => j.status === status);
    return filtered.sort((a, b) => {
      const diff = new Date(b.appliedDate).getTime() - new Date(a.appliedDate).getTime();
      return sortOrder === 'newest' ? diff : -diff;
    });
  };

  const handleDragStart = (jobId: string) => {
    setDraggedJob(jobId);
  };

  const handleDragOver = (e: React.DragEvent) => {
    e.preventDefault();
  };

  const handleDropOnColumn = async (status: string) => {
    if (!draggedJob) return;
    
    const job = jobs.find(j => j.id === draggedJob);
    if (job && job.status !== status) {
      updateJob(draggedJob, { status: status as any });
      try {
        await dbOperations.updateJob(draggedJob, { status });
        showToastMessage(`Job moved to ${status}!`, 'success');
      } catch (error) {
        showToastMessage('Failed to update job', 'error');
      }
    }
    setDraggedJob(null);
  };

  const handleDelete = async (jobId: string) => {
    deleteJob(jobId);
    try {
      await dbOperations.deleteJob(jobId);
      showToastMessage('Job deleted!', 'success');
    } catch (error) {
      showToastMessage('Failed to delete job', 'error');
    }
  };

  const getColumnHeader = (status: string) => {
    const counts = { applied: '📤', interview: '🎤', offer: '🎉', rejected: '❌' };
    const titles = { applied: 'Applied', interview: 'Interview', offer: 'Offer', rejected: 'Rejected' };
    return `${counts[status as keyof typeof counts]} ${titles[status as keyof typeof titles]}`;
  };

  const getColumnColor = (status: string) => {
    const colors = {
      applied: 'border-blue-500',
      interview: 'border-purple-500',
      offer: 'border-green-500',
      rejected: 'border-red-500'
    };
    return colors[status as keyof typeof colors];
  };

  return (
    <div className={`p-8 h-full overflow-hidden transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="mb-6 flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Active Pipeline</h1>
          <p className={`${isDark ? 'text-gray-400' : 'text-gray-700'}`}>Drag and drop jobs between stages</p>
        </div>
        <div className="flex gap-3">
          <div className="glass px-4 py-2 rounded-lg flex items-center gap-2">
            <span className="text-xs text-gray-400 font-semibold">SORT:</span>
            <button
              onClick={() => setSortOrder('newest')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                sortOrder === 'newest'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Newest
            </button>
            <button
              onClick={() => setSortOrder('oldest')}
              className={`px-3 py-1 rounded text-xs font-semibold transition-all ${
                sortOrder === 'oldest'
                  ? 'bg-blue-500 text-white'
                  : 'text-gray-400 hover:text-white'
              }`}
            >
              Oldest
            </button>
          </div>
          <button
            onClick={() => setShowJobForm(true)}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all flex items-center gap-2"
          >
            <Plus size={20} /> Add Job
          </button>
        </div>
      </div>

      <div className="flex gap-6 h-[calc(100vh-200px)] overflow-x-auto pb-4">
        {columns.map(status => (
          <div
            key={status}
            className={`flex-shrink-0 w-80 glass p-6 rounded-xl border-l-4 ${getColumnColor(status)} flex flex-col`}
          >
            <h2 className="text-lg font-bold text-white mb-4 sticky top-0">
              {getColumnHeader(status)}
              <span className="ml-2 text-sm text-gray-400">
                ({getColumnJobs(status).length})
              </span>
            </h2>

            <div
              onDragOver={handleDragOver}
              onDrop={() => handleDropOnColumn(status)}
              className="flex-1 space-y-3 overflow-y-auto"
            >
              {getColumnJobs(status).length === 0 ? (
                <div className="text-center text-gray-500 py-8">
                  <p className="text-sm">No jobs here</p>
                </div>
              ) : (
                getColumnJobs(status).map(job => (
                  <div
                    key={job.id}
                    draggable
                    onDragStart={() => handleDragStart(job.id)}
                    className="bg-dark-700 bg-opacity-50 p-4 rounded-lg cursor-grab hover:bg-opacity-70 transition-all border border-gray-600 hover:border-gray-500"
                  >
                    <div className="flex items-start gap-3">
                      <GripVertical size={16} className="text-gray-500 mt-1 flex-shrink-0" />
                      <div className="flex-1">
                        <div className="flex items-center gap-2">
                          <h3 className="font-semibold text-white text-sm">{job.role}</h3>
                          {job.linkedinUrl && (
                            <a
                              href={job.linkedinUrl}
                              target="_blank"
                              rel="noopener noreferrer"
                              className="text-blue-400 hover:text-blue-300"
                              onClick={(e) => e.stopPropagation()}
                            >
                              <ExternalLink size={14} />
                            </a>
                          )}
                        </div>
                        <p className="text-xs text-gray-400 mt-1">{job.company}</p>
                        {job.resumeUsed && (
                          <p className="text-xs text-purple-400 mt-1">📄 {job.resumeUsed}</p>
                        )}
                        {job.salary && (
                          <p className="text-xs text-green-400 mt-1">💰 {job.salary}</p>
                        )}
                        {job.notes && (
                          <p className="text-xs text-gray-500 mt-2 italic truncate">{job.notes}</p>
                        )}
                        <p className="text-xs text-gray-500 mt-2">
                          {job.appliedDate.toLocaleDateString()}
                        </p>
                      </div>
                      <button
                        onClick={() => handleDelete(job.id)}
                        className="text-gray-500 hover:text-red-400 transition-all flex-shrink-0"
                      >
                        <Trash2 size={16} />
                      </button>
                    </div>
                  </div>
                ))
              )}
            </div>
          </div>
        ))}
      </div>
      <JobForm
        isOpen={showJobForm}
        onClose={() => setShowJobForm(false)}
        resumeNames={[]}
      />
    </div>
  );
};

export default ActivePipeline;
