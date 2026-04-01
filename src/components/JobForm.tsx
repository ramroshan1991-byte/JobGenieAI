import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { dbOperations } from '../db/db';
import { X } from 'lucide-react';

interface JobFormProps {
  isOpen: boolean;
  onClose: () => void;
  resumeNames: string[];
}

const JobForm: React.FC<JobFormProps> = ({ isOpen, onClose, resumeNames }) => {
  const { addJob, showToastMessage } = useAppStore();
  const [formData, setFormData] = useState({
    company: '',
    role: '',
    linkedinUrl: '',
    resumeUsed: '',
    salary: '',
    notes: '',
    appliedDate: new Date().toISOString().split('T')[0]
  });

  const handleSubmit = async (e: React.FormEvent) => {
    e.preventDefault();

    if (!formData.company.trim() || !formData.role.trim()) {
      showToastMessage('Company and Role are required', 'error');
      return;
    }

    const newJob = {
      id: Date.now().toString(),
      company: formData.company,
      role: formData.role,
      status: 'applied' as const,
      appliedDate: new Date(formData.appliedDate),
      linkedinUrl: formData.linkedinUrl || undefined,
      resumeUsed: formData.resumeUsed || undefined,
      salary: formData.salary || undefined,
      notes: formData.notes || undefined
    };

    addJob(newJob);
    try {
      await dbOperations.addJob({
        ...newJob,
        appliedDate: newJob.appliedDate.getTime()
      });
      showToastMessage('Job added successfully!', 'success');
      setFormData({
        company: '',
        role: '',
        linkedinUrl: '',
        resumeUsed: '',
        salary: '',
        notes: '',
        appliedDate: new Date().toISOString().split('T')[0]
      });
      onClose();
    } catch (error) {
      showToastMessage('Failed to add job', 'error');
    }
  };

  if (!isOpen) return null;

  return (
    <div className="fixed inset-0 bg-black bg-opacity-50 flex items-center justify-center z-50 p-4">
      <div className="glass p-8 rounded-xl max-w-md w-full max-h-[90vh] overflow-y-auto">
        <div className="flex items-center justify-between mb-6">
          <h2 className="text-2xl font-bold text-white">Add New Job</h2>
          <button
            onClick={onClose}
            className="text-gray-400 hover:text-white transition-all"
          >
            <X size={24} />
          </button>
        </div>

        <form onSubmit={handleSubmit} className="space-y-4">
          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Company Name *
            </label>
            <input
              type="text"
              value={formData.company}
              onChange={(e) => setFormData({ ...formData, company: e.target.value })}
              placeholder="e.g., Google, Microsoft"
              className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Job Title/Role *
            </label>
            <input
              type="text"
              value={formData.role}
              onChange={(e) => setFormData({ ...formData, role: e.target.value })}
              placeholder="e.g., Senior React Developer"
              className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              required
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              LinkedIn Job URL
            </label>
            <input
              type="url"
              value={formData.linkedinUrl}
              onChange={(e) => setFormData({ ...formData, linkedinUrl: e.target.value })}
              placeholder="https://linkedin.com/jobs/view/..."
              className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Resume Used
            </label>
            {resumeNames.length > 0 ? (
              <select
                value={formData.resumeUsed}
                onChange={(e) => setFormData({ ...formData, resumeUsed: e.target.value })}
                className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              >
                <option value="">Select a resume...</option>
                {resumeNames.map((name) => (
                  <option key={name} value={name}>
                    {name}
                  </option>
                ))}
              </select>
            ) : (
              <input
                type="text"
                value={formData.resumeUsed}
                onChange={(e) => setFormData({ ...formData, resumeUsed: e.target.value })}
                placeholder="e.g., SDE_Resume_v3"
                className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
              />
            )}
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Date Applied
            </label>
            <input
              type="date"
              value={formData.appliedDate}
              onChange={(e) => setFormData({ ...formData, appliedDate: e.target.value })}
              className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Salary Range (optional)
            </label>
            <input
              type="text"
              value={formData.salary}
              onChange={(e) => setFormData({ ...formData, salary: e.target.value })}
              placeholder="e.g., ₹25-30 LPA or $150-180K"
              className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500"
            />
          </div>

          <div>
            <label className="block text-sm font-semibold text-white mb-2">
              Notes (optional)
            </label>
            <textarea
              value={formData.notes}
              onChange={(e) => setFormData({ ...formData, notes: e.target.value })}
              placeholder="e.g., Recruiter: John, Referral from Sarah..."
              className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 h-20 resize-none"
            />
          </div>

          <div className="flex gap-3 pt-4">
            <button
              type="submit"
              className="flex-1 bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-3 rounded-lg font-semibold hover:shadow-lg transition-all"
            >
              Add Job
            </button>
            <button
              type="button"
              onClick={onClose}
              className="flex-1 bg-dark-700 hover:bg-dark-600 text-white px-6 py-3 rounded-lg font-semibold transition-all"
            >
              Cancel
            </button>
          </div>
        </form>
      </div>
    </div>
  );
};

export default JobForm;
