import { openDB } from 'idb';
let db;
export const initDB = async () => {
    db = await openDB('JobGenieAI', 1, {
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
    async addJob(job) {
        return db.put('jobs', job);
    },
    async getJob(id) {
        return db.get('jobs', id);
    },
    async getAllJobs() {
        return db.getAll('jobs');
    },
    async updateJob(id, updates) {
        const job = await db.get('jobs', id);
        if (job) {
            Object.assign(job, updates);
            return db.put('jobs', job);
        }
    },
    async deleteJob(id) {
        return db.delete('jobs', id);
    },
    // Resumes operations
    async addResume(resume) {
        return db.put('resumes', resume);
    },
    async getResume(id) {
        return db.get('resumes', id);
    },
    async getAllResumes() {
        return db.getAll('resumes');
    },
    async deleteResume(id) {
        return db.delete('resumes', id);
    },
    // Chat operations
    async addChatMessage(message) {
        return db.put('chatHistory', message);
    },
    async getAllChatMessages() {
        return db.getAll('chatHistory');
    },
    async clearChatHistory() {
        return db.clear('chatHistory');
    },
    // Analytics operations
    async updateAnalytics(analytics) {
        return db.put('analytics', analytics);
    },
    async getAnalytics() {
        const all = await db.getAll('analytics');
        return all.length > 0 ? all[0] : null;
    },
    // Settings operations
    async updateSettings(settings) {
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
