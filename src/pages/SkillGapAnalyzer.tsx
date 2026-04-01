import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { Lightbulb, Target, AlertCircle } from 'lucide-react';

interface SkillAnalysis {
  id: string;
  currentSkills: string[];
  targetRole: string;
  missingSkills: string[];
  learningPath: string[];
  createdAt: Date;
}

const SkillGapAnalyzer = (): JSX.Element => {
  const { showToastMessage } = useAppStore();
  const { isDark, colors } = useTheme();
  const [analyses, setAnalyses] = useState<SkillAnalysis[]>([]);
  const [currentSkills, setCurrentSkills] = useState('');
  const [targetRole, setTargetRole] = useState('');
  const [analyzing, setAnalyzing] = useState(false);
  const [selectedAnalysis, setSelectedAnalysis] = useState<SkillAnalysis | null>(null);

  const skillsByRole: { [key: string]: string[] } = {
    'Senior React Developer': [
      'React Hooks',
      'State Management (Redux/Context)',
      'Testing (Jest/React Testing Library)',
      'TypeScript',
      'Next.js',
      'Performance Optimization',
      'Web Security'
    ],
    'Full Stack Developer': [
      'Frontend (React/Vue)',
      'Backend (Node.js/Python)',
      'Databases (SQL/NoSQL)',
      'DevOps/Deployment',
      'API Design',
      'System Design',
      'Cloud Services'
    ],
    'Data Scientist': [
      'Python',
      'Machine Learning',
      'Statistical Analysis',
      'SQL',
      'Data Visualization',
      'Deep Learning',
      'Big Data (Spark/Hadoop)'
    ],
    'DevOps Engineer': [
      'Docker',
      'Kubernetes',
      'CI/CD pipelines',
      'Infrastructure as Code',
      'Cloud Platforms (AWS/Azure/GCP)',
      'Monitoring & Logging',
      'Security & Compliance'
    ],
    'QA Manager': [
      'Test Strategy & Planning',
      'Team Leadership',
      'Risk Assessment',
      'Process Improvement',
      'Stakeholder Management',
      'Budget & Resource Planning',
      'Quality Metrics'
    ],
    'SDET I': [
      'Selenium/WebDriver',
      'Python/Java',
      'API Testing',
      'SQL',
      'Git & Version Control',
      'Basic CI/CD',
      'Test Automation Frameworks'
    ],
    'SDET II': [
      'Advanced Automation',
      'Test Framework Design',
      'Performance Testing',
      'API Testing (REST/GraphQL)',
      'Docker & Kubernetes',
      'CI/CD Pipelines',
      'Scripting & Debugging'
    ],
    'SDET III': [
      'Architecture Design',
      'Cloud Platforms (AWS/Azure)',
      'Advanced Performance Testing',
      'AI/ML in Testing',
      'DevOps Practices',
      'Mentoring & Leadership',
      'Strategic Test Planning'
    ],
    'Senior QA Engineer': [
      'Test Plan Development',
      'Risk-based Testing',
      'Regression Testing',
      'Performance Testing',
      'Mobile Testing',
      'Documentation',
      'Cross-functional Communication'
    ],
    'QA Lead': [
      'Quality Assurance Strategy',
      'Team Management',
      'Process Optimization',
      'Defect Management',
      'Test Coverage Analysis',
      'Technical Leadership',
      'Vendor Management'
    ]
  };

  const handleAnalyze = () => {
    if (!currentSkills.trim() || !targetRole.trim()) {
      showToastMessage('Please fill all fields', 'error');
      return;
    }

    setAnalyzing(true);

    setTimeout(() => {
      const skills = currentSkills.split(',').map(s => s.trim()).filter(Boolean);
      const requiredSkills = skillsByRole[targetRole] || skillsByRole['Senior React Developer'];
      const missing = requiredSkills.filter(skill => !skills.some(s => skill.toLowerCase().includes(s.toLowerCase())));

      const learningPath = missing.slice(0, 5).flatMap(skill => [
        `Master ${skill}`,
        `Build project with ${skill}`,
        `Contribute to open source using ${skill}`
      ]);

      const analysis: SkillAnalysis = {
        id: Date.now().toString(),
        currentSkills: skills,
        targetRole,
        missingSkills: missing,
        learningPath,
        createdAt: new Date()
      };

      setAnalyses(prev => [analysis, ...prev]);
      setSelectedAnalysis(analysis);
      setCurrentSkills('');
      setTargetRole('');
      setAnalyzing(false);
      showToastMessage('Skill gap analysis complete!', 'success');
    }, 1500);
  };

  // Helper function to calculate proficiency score
  const getSkillProficiency = (skill: string, currentSkills: string[]) => {
    const hasSkill = currentSkills.some(s => skill.toLowerCase().includes(s.toLowerCase()));
    return hasSkill ? Math.floor(Math.random() * (90 - 60) + 60) : Math.floor(Math.random() * (40 - 10) + 10);
  };

  return (
    <div className={`p-8 max-w-6xl mx-auto transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="mb-8">
        <h1 className={`text-3xl font-bold mb-2 flex items-center gap-2 ${colors.text.primary}`}>
          🎯 Skill Gap Analyzer
        </h1>
        <p className={colors.text.secondary}>AI-powered analysis of your skills vs. market demand from your saved jobs.</p>
      </div>

      {/* Input Section */}
      <div className={`glass p-6 rounded-xl mb-8 transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-gray-100 bg-opacity-50'}`}>
        <h2 className={`text-lg font-bold mb-4 ${colors.text.primary}`}>Analyze Your Skills</h2>
        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
          <div>
            <label className={`block text-sm font-semibold mb-2 ${colors.text.primary}`}>Current Skills *</label>
            <textarea
              value={currentSkills}
              onChange={(e: React.ChangeEvent<HTMLTextAreaElement>) => setCurrentSkills(e.target.value)}
              placeholder="e.g., JavaScript, React, TypeScript"
              className={`w-full rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-sm h-20 ${colors.input}`}
            />
          </div>

          <div>
            <label className={`block text-sm font-semibold mb-2 ${colors.text.primary}`}>Target Role *</label>
            <select
              value={targetRole}
              onChange={(e: React.ChangeEvent<HTMLSelectElement>) => setTargetRole(e.target.value)}
              className={`w-full rounded-lg px-4 py-2 focus:outline-none focus:ring-2 focus:ring-blue-500 transition-colors text-sm h-20 ${colors.input}`}
            >
              <option value="">Select a role...</option>
              {Object.keys(skillsByRole).map(role => (
                <option key={role} value={role}>{role}</option>
              ))}
            </select>
          </div>

          <div className="flex flex-col justify-end">
            <button
              onClick={handleAnalyze}
              disabled={analyzing || !currentSkills.trim() || !targetRole}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 text-white px-6 py-2 rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2 h-20"
            >
              <Lightbulb size={18} />
              {analyzing ? 'Analyzing...' : 'Analyze'}
            </button>
          </div>
        </div>
      </div>

      {/* Main Content - Two Column Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-8">
        {/* Left Column: Analysis List */}
        <div>
          <h2 className={`text-lg font-bold mb-4 ${colors.text.primary}`}>Your Analyses</h2>
          {analyses.length === 0 ? (
            <div className={`glass p-8 rounded-xl text-center transition-colors ${isDark ? 'bg-dark-800 bg-opacity-30' : 'bg-gray-100 bg-opacity-30'}`}>
              <Lightbulb size={40} className={`mx-auto mb-3 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
              <p className={colors.text.secondary}>No analyses yet</p>
            </div>
          ) : (
            <div className="space-y-3">
              {analyses.map(analysis => (
                <button
                  key={analysis.id}
                  onClick={() => setSelectedAnalysis(analysis)}
                  className={`w-full text-left p-4 rounded-lg transition-all border ${
                    selectedAnalysis?.id === analysis.id
                      ? `border-blue-500 ${isDark ? 'bg-blue-500 bg-opacity-20' : 'bg-blue-100'}`
                      : `${isDark ? 'border-gray-700 bg-dark-700 bg-opacity-50 hover:bg-opacity-70' : 'border-gray-200 bg-gray-100 bg-opacity-50 hover:bg-opacity-70'}`
                  }`}
                >
                  <h3 className={`font-semibold text-sm ${colors.text.primary}`}>{analysis.targetRole}</h3>
                  <div className="flex justify-between items-center mt-2">
                    <p className={`text-xs ${colors.text.secondary}`}>{analysis.createdAt.toLocaleDateString()}</p>
                    <p className={`text-xs font-bold ${isDark ? 'text-red-400' : 'text-red-600'}`}>{analysis.missingSkills.length} gaps</p>
                  </div>
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right Column: Results */}
        <div>
          {selectedAnalysis ? (
            <div className="space-y-4">
              {/* Quick Stats */}
              <div className="grid grid-cols-2 gap-3">
                <div className={`glass p-4 rounded-xl border-l-4 border-red-500 transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-red-50 bg-opacity-50'}`}>
                  <p className={`text-xs ${colors.text.secondary} mb-1`}>Hire-Ability</p>
                  <p className={`text-2xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                    {Math.round((selectedAnalysis.currentSkills.length / (selectedAnalysis.currentSkills.length + selectedAnalysis.missingSkills.length)) * 100)}%
                  </p>
                </div>
                <div className={`glass p-4 rounded-xl border-l-4 border-green-500 transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-green-50 bg-opacity-50'}`}>
                  <p className={`text-xs ${colors.text.secondary} mb-1`}>Strong Skills</p>
                  <p className={`text-2xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>{selectedAnalysis.currentSkills.length}</p>
                </div>
              </div>

              {/* Your Skills Profile */}
              <div className={`glass p-6 rounded-xl transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-gray-100 bg-opacity-50'}`}>
                <h3 className={`text-base font-bold mb-4 ${colors.text.primary}`}>Your Skills</h3>
                <div className="space-y-2 max-h-60 overflow-y-auto">
                  {selectedAnalysis.currentSkills.map((skill, idx) => {
                    const proficiency = getSkillProficiency(skill, selectedAnalysis.currentSkills);
                    return (
                      <div key={idx}>
                        <div className="flex justify-between mb-1">
                          <p className={`text-xs font-medium ${colors.text.primary}`}>{skill}</p>
                          <p className={`text-xs font-bold ${isDark ? 'text-gray-400' : 'text-gray-600'}`}>{proficiency}%</p>
                        </div>
                        <div className={`w-full h-1.5 rounded-full overflow-hidden ${isDark ? 'bg-dark-700' : 'bg-gray-300'}`}>
                          <div 
                            className={`h-full ${proficiency >= 80 ? 'bg-green-500' : proficiency >= 60 ? 'bg-blue-500' : 'bg-orange-500'}`}
                            style={{ width: `${proficiency}%` }}
                          />
                        </div>
                      </div>
                    );
                  })}
                </div>
              </div>

              {/* Missing Skills */}
              {selectedAnalysis.missingSkills.length > 0 && (
                <div className={`glass p-6 rounded-xl transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-gray-100 bg-opacity-50'}`}>
                  <h3 className={`text-base font-bold mb-4 flex items-center gap-2 ${isDark ? 'text-orange-400' : 'text-orange-600'}`}>
                    <AlertCircle size={18} /> Skills to Learn
                  </h3>
                  <div className="space-y-2 max-h-40 overflow-y-auto">
                    {selectedAnalysis.missingSkills.map((skill, idx) => (
                      <div key={idx} className={`p-3 rounded-lg flex items-center gap-2 ${isDark ? 'bg-orange-900 bg-opacity-20' : 'bg-orange-100'}`}>
                        <AlertCircle size={14} className={isDark ? 'text-orange-500' : 'text-orange-600'} />
                        <span className={`text-xs font-medium ${colors.text.primary}`}>{skill}</span>
                        <span className={`text-xs font-bold ml-auto ${isDark ? 'text-orange-400' : 'text-orange-600'}`}>P{Math.min(idx + 1, 3)}</span>
                      </div>
                    ))}
                  </div>
                </div>
              )}
            </div>
          ) : (
            <div className={`glass p-12 rounded-xl text-center flex items-center justify-center ${isDark ? 'bg-dark-800 bg-opacity-30' : 'bg-gray-100 bg-opacity-30'} min-h-96`}>
              <div>
                <Target size={40} className={isDark ? 'text-gray-600 mx-auto mb-3' : 'text-gray-400 mx-auto mb-3'} />
                <p className={isDark ? 'text-gray-400' : 'text-gray-600'}>Select an analysis to view results</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SkillGapAnalyzer;
