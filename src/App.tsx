import React, { useEffect } from 'react';
import { useAppStore } from './store/appStore';
import Sidebar from './components/Sidebar';
import Dashboard from './pages/Dashboard';
import ActivePipeline from './pages/ActivePipeline';
import SmartResumes from './pages/SmartResumes';
import InterviewPrepCoach from './pages/InterviewPrepCoach';
import AutoApplyBots from './pages/AutoApplyBots';
import SkillGapAnalyzer from './pages/SkillGapAnalyzer';
import NetworkingAgent from './pages/NetworkingAgent';
import Analytics from './pages/Analytics';
import AgentSettings from './pages/AgentSettings';
import AIAgent from './components/AIAgent';
import Toast from './components/Toast';
import { ThemeProvider, useTheme } from './contexts/ThemeContext';

function AppContent() {
  const { currentPage, initializeDB } = useAppStore();
  const { isDark } = useTheme();

  useEffect(() => {
    initializeDB();
  }, []);

  const renderPage = () => {
    switch (currentPage) {
      case 'dashboard':
        return <Dashboard />;
      case 'active-pipeline':
        return <ActivePipeline />;
      case 'smart-resumes':
        return <SmartResumes />;
      case 'interview-prep':
        return <InterviewPrepCoach />;
      case 'auto-apply':
        return <AutoApplyBots />;
      case 'skill-gap':
        return <SkillGapAnalyzer />;
      case 'networking':
        return <NetworkingAgent />;
      case 'analytics':
        return <Analytics />;
      case 'settings':
        return <AgentSettings />;
      default:
        return <Dashboard />;
    }
  };

  return (
    <div className={`flex h-screen overflow-hidden transition-colors duration-300 ${
      isDark 
        ? 'bg-dark-900 text-white' 
        : 'bg-white text-gray-900'
    }`}>
      <Sidebar />
      <div className="flex-1 flex flex-col overflow-hidden">
        <main className={`flex-1 overflow-auto transition-colors duration-300 ${
          isDark
            ? 'bg-dark-900'
            : 'bg-white'
        }`}>
          {renderPage()}
        </main>
      </div>
      <AIAgent />
      <Toast />
    </div>
  );
}

function App() {
  return (
    <ThemeProvider>
      <AppContent />
    </ThemeProvider>
  );
}

export default App;
