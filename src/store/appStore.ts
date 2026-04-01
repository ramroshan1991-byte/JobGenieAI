import { create } from 'zustand';
import { initDB } from '../db/db';

export interface Job {
  id: string;
  company: string;
  role: string;
  status: 'applied' | 'interview' | 'offer' | 'rejected';
  appliedDate: Date;
  salary?: string;
  linkedinUrl?: string;
  resumeUsed?: string;
  notes?: string;
}

export interface Resume {
  id: string;
  fileName: string;
  uploadedDate: Date;
  marketFitScore?: number;
  strengths?: string[];
  missingKeywords?: string[];
}

export interface ChatMessage {
  id: string;
  role: 'user' | 'assistant';
  content: string;
  timestamp: Date;
}

interface AppState {
  currentPage: string;
  jobs: Job[];
  resumes: Resume[];
  chatHistory: ChatMessage[];
  showToast: boolean;
  toastMessage: string;
  toastType: 'success' | 'error' | 'info';
  aiAgentOpen: boolean;
  theme: 'dark' | 'light' | 'auto';
  
  setCurrentPage: (page: string) => void;
  setJobs: (jobs: Job[]) => void;
  addJob: (job: Job) => void;
  updateJob: (id: string, job: Partial<Job>) => void;
  deleteJob: (id: string) => void;
  
  setResumes: (resumes: Resume[]) => void;
  addResume: (resume: Resume) => void;
  updateResume: (id: string, resume: Partial<Resume>) => void;
  deleteResume: (id: string) => void;
  
  setChatHistory: (messages: ChatMessage[]) => void;
  addChatMessage: (message: ChatMessage) => void;
  
  showToastMessage: (message: string, type: 'success' | 'error' | 'info') => void;
  toggleAIAgent: () => void;
  setTheme: (theme: 'dark' | 'light' | 'auto') => void;
  
  initializeDB: () => Promise<void>;
}

export const useAppStore = create<AppState>((set) => ({
  currentPage: 'dashboard',
  jobs: [],
  resumes: [],
  chatHistory: [],
  showToast: false,
  toastMessage: '',
  toastType: 'info',
  aiAgentOpen: false,
  theme: 'dark',

  setCurrentPage: (page) => set({ currentPage: page }),
  
  setJobs: (jobs) => set({ jobs }),
  addJob: (job) => set((state) => ({ jobs: [...state.jobs, job] })),
  updateJob: (id, updatedJob) => set((state) => ({
    jobs: state.jobs.map((j) => (j.id === id ? { ...j, ...updatedJob } : j))
  })),
  deleteJob: (id) => set((state) => ({
    jobs: state.jobs.filter((j) => j.id !== id)
  })),

  setResumes: (resumes) => set({ resumes }),
  addResume: (resume) => set((state) => ({ resumes: [...state.resumes, resume] })),
  updateResume: (id, updatedResume) => set((state) => ({
    resumes: state.resumes.map((r) => (r.id === id ? { ...r, ...updatedResume } : r))
  })),
  deleteResume: (id) => set((state) => ({
    resumes: state.resumes.filter((r) => r.id !== id)
  })),

  setChatHistory: (messages) => set({ chatHistory: messages }),
  addChatMessage: (message) => set((state) => ({
    chatHistory: [...state.chatHistory, message]
  })),

  showToastMessage: (message, type) => {
    set({ showToast: true, toastMessage: message, toastType: type });
    setTimeout(() => set({ showToast: false }), 3000);
  },

  toggleAIAgent: () => set((state) => ({ aiAgentOpen: !state.aiAgentOpen })),

  setTheme: (theme) => set({ theme }),

  initializeDB: async () => {
    try {
      await initDB();
    } catch (error) {
      console.error('Failed to initialize DB:', error);
    }
  }
}));
