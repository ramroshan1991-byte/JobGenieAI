import React, { useEffect, useState } from 'react';
import { useAppStore } from '../store/appStore';
import { Briefcase, Zap, Settings, BarChart3, Sparkles, PenTool, Users, Wand2, Loader, Lightbulb, Share2, Moon, Sun } from 'lucide-react';

interface NavItem {
  id: string;
  label: string;
  icon: React.ReactNode;
  category: 'tracking' | 'assistants' | 'system';
}

const navItems: NavItem[] = [
  {
    id: 'dashboard',
    label: 'Dashboard',
    icon: <Briefcase size={20} />,
    category: 'tracking'
  },
  {
    id: 'active-pipeline',
    label: 'Active Pipeline',
    icon: <Zap size={20} />,
    category: 'tracking'
  },
  {
    id: 'smart-resumes',
    label: 'Smart Resumes',
    icon: <PenTool size={20} />,
    category: 'assistants'
  },
  {
    id: 'interview-prep',
    label: 'Interview Prep Coach',
    icon: <Sparkles size={20} />,
    category: 'assistants'
  },
  {
    id: 'auto-apply',
    label: 'Auto-Apply Bots',
    icon: <Wand2 size={20} />,
    category: 'assistants'
  },
  {
    id: 'skill-gap',
    label: 'Skill Gap Analyzer',
    icon: <Lightbulb size={20} />,
    category: 'assistants'
  },
  {
    id: 'networking',
    label: 'Networking Agent',
    icon: <Share2 size={20} />,
    category: 'assistants'
  },
  {
    id: 'analytics',
    label: 'Analytics',
    icon: <BarChart3 size={20} />,
    category: 'system'
  },
  {
    id: 'settings',
    label: 'Agent Settings',
    icon: <Settings size={20} />,
    category: 'system'
  }
];

const Sidebar: React.FC = () => {
  const { currentPage, setCurrentPage, theme, setTheme } = useAppStore();
  const [effectiveTheme, setEffectiveTheme] = useState<'dark' | 'light'>('dark');

  useEffect(() => {
    // Determine effective theme
    if (theme === 'auto') {
      const isDark = window.matchMedia('(prefers-color-scheme: dark)').matches;
      setEffectiveTheme(isDark ? 'dark' : 'light');
    } else {
      setEffectiveTheme(theme as 'dark' | 'light');
    }
  }, [theme]);

  const isDark = effectiveTheme === 'dark';

  const trackingItems = navItems.filter(item => item.category === 'tracking');
  const assistantItems = navItems.filter(item => item.category === 'assistants');
  const systemItems = navItems.filter(item => item.category === 'system');

  const sidebarBg = isDark ? 'bg-dark-900' : 'bg-white';
  const sidebarBorder = isDark ? 'border-gray-800' : 'border-gray-200';
  const textPrimary = isDark ? 'text-white' : 'text-gray-900';
  const textSecondary = isDark ? 'text-gray-400' : 'text-gray-600';
  const hoverBg = isDark ? 'hover:bg-dark-700' : 'hover:bg-gray-100';
  const inactiveBg = isDark ? 'bg-dark-700' : 'bg-gray-100';

  const renderNavSection = (title: string, items: NavItem[]) => (
    <div className="mb-8">
      <h3 className={`text-xs font-bold uppercase tracking-wider mb-4 px-4 ${textSecondary}`}>
        🔹 {title}
      </h3>
      <div className="space-y-2">
        {items.map(item => (
          <button
            key={item.id}
            onClick={() => setCurrentPage(item.id)}
            className={`w-full px-4 py-3 rounded-lg flex items-center gap-3 transition-all duration-300 ${
              currentPage === item.id
                ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white shadow-lg'
                : `${textSecondary} ${hoverBg} hover:${textPrimary}`
            }`}
          >
            {item.icon}
            <span className="text-sm font-medium">{item.label}</span>
            {item.id === 'active-pipeline' && currentPage === item.id && (
              <span className="ml-auto bg-red-500 text-white text-xs px-2 py-1 rounded-full animate-pulse">
                Live
              </span>
            )}
          </button>
        ))}
      </div>
    </div>
  );

  return (
    <aside className={`w-64 ${sidebarBg} border-r ${sidebarBorder} flex flex-col overflow-hidden transition-colors duration-300`}>
      {/* Header */}
      <div className={`p-6 border-b ${sidebarBorder}`}>
        <div className="flex items-center gap-3">
          <div className="w-10 h-10 bg-gradient-to-br from-blue-500 to-purple-500 rounded-lg flex items-center justify-center">
            <Sparkles size={24} className="text-white" />
          </div>
          <div>
            <h1 className={`text-lg font-bold ${textPrimary}`}>JobGenieAI</h1>
            <p className={`text-xs ${textSecondary}`}>✨ Command Center</p>
          </div>
        </div>
      </div>

      {/* Navigation */}
      <nav className="flex-1 overflow-y-auto p-4 space-y-2">
        {renderNavSection('JOB TRACKING', trackingItems)}
        {renderNavSection('AI ASSISTANTS', assistantItems)}
        {renderNavSection('SYSTEM', systemItems)}
      </nav>

      {/* Footer */}
      <div className={`p-4 border-t ${sidebarBorder} ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-gray-100 bg-opacity-50'} space-y-4 transition-colors duration-300`}>
        <div>
          <p className={`text-xs font-semibold uppercase mb-2 ${textSecondary}`}>Theme</p>
          <div className="flex gap-2">
            <button
              onClick={() => setTheme('light')}
              className={`flex-1 p-2 rounded-lg transition-all flex items-center justify-center ${
                theme === 'light'
                  ? 'bg-yellow-500 bg-opacity-20 text-yellow-600 border border-yellow-500'
                  : isDark ? 'bg-dark-700 hover:bg-dark-600 text-gray-400 border border-gray-700' : 'bg-gray-200 hover:bg-gray-300 text-gray-600 border border-gray-300'
              }`}
              title="Light Mode"
            >
              <Sun size={16} />
            </button>
            <button
              onClick={() => setTheme('dark')}
              className={`flex-1 p-2 rounded-lg transition-all flex items-center justify-center ${
                theme === 'dark'
                  ? 'bg-blue-500 bg-opacity-20 text-blue-300 border border-blue-500'
                  : isDark ? 'bg-dark-700 hover:bg-dark-600 text-gray-400 border border-gray-700' : 'bg-gray-200 hover:bg-gray-300 text-gray-600 border border-gray-300'
              }`}
              title="Dark Mode"
            >
              <Moon size={16} />
            </button>
            <button
              onClick={() => setTheme('auto')}
              className={`flex-1 p-2 rounded-lg transition-all flex items-center justify-center ${
                theme === 'auto'
                  ? 'bg-purple-500 bg-opacity-20 text-purple-300 border border-purple-500'
                  : isDark ? 'bg-dark-700 hover:bg-dark-600 text-gray-400 border border-gray-700' : 'bg-gray-200 hover:bg-gray-300 text-gray-600 border border-gray-300'
              }`}
              title="Auto Mode"
            >
              ⚙
            </button>
          </div>
        </div>
        <div className={`text-xs text-center pt-2 border-t ${sidebarBorder}`}>
          <p className={isDark ? 'text-gray-500' : 'text-gray-500'}>v1.0.0</p>
          <p className="mt-1">Powered by AI ✨</p>
        </div>
      </div>
    </aside>
  );
};

export default Sidebar;


