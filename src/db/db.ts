import { openDB, DBSchema, IDBPDatabase } from 'idb';

interface JobGenieDB extends DBSchema {
  jobs: {
    key: string;
    value: {
      id: string;
      company: string;
      role: string;
      status: 'applied' | 'interview' | 'offer' | 'rejected';
      appliedDate: number;
      salary?: string;
      link?: string;
    };
  };
  resumes: {
    key: string;
    value: {
      id: string;
      fileName: string;
      uploadedDate: number;
      marketFitScore?: number;
      strengths?: string[];
      missingKeywords?: string[];
    };
  };
  chatHistory: {
    key: string;
    value: {
      id: string;
      role: 'user' | 'assistant';
      content: string;
      timestamp: number;
    };
  };
  analytics: {
    key: string;
    value: {
      id: string;
      totalApplications: number;
      successRate: number;
      interviews: number;
      offers: number;
      lastUpdated: number;
    };
  };
  settings: {
    key: string;
    value: {
      id: string;
      aiEnabled: boolean;
      theme: string;
      notifications: boolean;
    };
  };
}

let db: IDBPDatabase<JobGenieDB>;

export const initDB = async () => {
  db = await openDB<JobGenieDB>('JobGenieAI', 1, {
    upgrade(db) {
      // Create jobs store
      if (!db.objectStoreNames.contains('jobs')) {
        db.createObjectStore('jobs', { keyPath: 'id' });
      }

      // Create resumes store
      if (!db.objectStoreNames.contains('resumes')) {
        db.createObjectStore('resumes', { keyPath: 'id' });
      }

      // Create chatHistory store
      if (!db.objectStoreNames.contains('chatHistory')) {
        db.createObjectStore('chatHistory', { keyPath: 'id' });
      }

      // Create analytics store
      if (!db.objectStoreNames.contains('analytics')) {
        db.createObjectStore('analytics', { keyPath: 'id' });
      }

      // Create settings store
      if (!db.objectStoreNames.contains('settings')) {
        db.createObjectStore('settings', { keyPath: 'id' });
      }
    },
  });
};

export const getDB = () => db;

export const dbOperations = {
  // Jobs operations
  async addJob(job: any) {
    return db.put('jobs', job);
  },

  async getJob(id: string) {
    return db.get('jobs', id);
  },

  async getAllJobs() {
    return db.getAll('jobs');
  },

  async updateJob(id: string, updates: any) {
    const job = await db.get('jobs', id);
    if (job) {
      Object.assign(job, updates);
      return db.put('jobs', job);
    }
  },

  async deleteJob(id: string) {
    return db.delete('jobs', id);
  },

  // Resumes operations
  async addResume(resume: any) {
    return db.put('resumes', resume);
  },

  async getResume(id: string) {
    return db.get('resumes', id);
  },

  async getAllResumes() {
    return db.getAll('resumes');
  },

  async deleteResume(id: string) {
    return db.delete('resumes', id);
  },

  // Chat operations
  async addChatMessage(message: any) {
    return db.put('chatHistory', message);
  },

  async getAllChatMessages() {
    return db.getAll('chatHistory');
  },

  async clearChatHistory() {
    return db.clear('chatHistory');
  },

  // Analytics operations
  async updateAnalytics(analytics: any) {
    return db.put('analytics', analytics);
  },

  async getAnalytics() {
    const all = await db.getAll('analytics');
    return all.length > 0 ? all[0] : null;
  },

  // Settings operations
  async updateSettings(settings: any) {
    return db.put('settings', settings);
  },

  async getSettings() {
    const all = await db.getAll('settings');
    return all.length > 0 ? all[0] : null;
  },

  async clearAllData() {
    await db.clear('jobs');
    await db.clear('resumes');
    await db.clear('chatHistory');
    await db.clear('analytics');
  },
};
