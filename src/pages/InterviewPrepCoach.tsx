import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { Sparkles, Play, BookOpen, ChevronDown, Clock, Target, AlertCircle, CheckCircle } from 'lucide-react';

interface InterviewSession {
  id: string;
  role: string;
  questions: string[];
  createdAt: Date;
  category?: 'common' | 'behavioral' | 'technical';
}

const InterviewPrepCoach: React.FC = () => {
  const { showToastMessage } = useAppStore();
  const { isDark } = useTheme();
  const [sessions, setSessions] = useState<InterviewSession[]>([]);
  const [jobRole, setJobRole] = useState('');
  const [generating, setGenerating] = useState(false);
  const [selectedSession, setSelectedSession] = useState<InterviewSession | null>(null);
  const [expandedQuestions, setExpandedQuestions] = useState<Set<number>>(new Set());

  const commonQuestions = [
    'Tell me about yourself',
    'What are your strengths and weaknesses?',
    'Why do you want this job?',
    'Describe a challenging project you worked on',
    'How do you handle conflicts with colleagues?',
    'What is your greatest achievement?',
    'Where do you see yourself in 5 years?',
    'Why should we hire you?'
  ];

  const behavioralQuestions = [
    'Tell me about a time you failed and how you handled it',
    'Describe a situation where you showed leadership',
    'Give an example of when you worked in a team',
    'Tell me about a time you had to adapt to change',
    'Describe a situation where you went above and beyond'
  ];

  const technicalQuestions: { [key: string]: string[] } = {
    'Software Engineer': [
      'Explain the difference between SQL and NoSQL',
      'What is a RESTful API?',
      'Describe the MVC architecture',
      'What is object-oriented programming?',
      'Explain async/await in JavaScript'
    ],
    'Data Scientist': [
      'What is the difference between supervised and unsupervised learning?',
      'Explain what a neural network is',
      'What is cross-validation?',
      'How do you handle imbalanced datasets?',
      'Explain the bias-variance tradeoff'
    ],
    'Product Manager': [
      'How would you prioritize features?',
      'Tell me about a product you love and why',
      'How do you measure success?',
      'Describe your product development process',
      'How do you gather user feedback?'
    ]
  };

  const generateQuestions = async () => {
    if (!jobRole.trim()) {
      showToastMessage('Please enter a job role', 'error');
      return;
    }

    setGenerating(true);

    setTimeout(() => {
      const questions = [
        ...commonQuestions,
        ...behavioralQuestions,
        ...(technicalQuestions[jobRole] || technicalQuestions['Software Engineer'])
      ];

      const newSession: InterviewSession = {
        id: Date.now().toString(),
        role: jobRole,
        questions: questions.sort(() => Math.random() - 0.5).slice(0, 12),
        createdAt: new Date()
      };

      setSessions(prev => [newSession, ...prev]);
      setSelectedSession(newSession);
      setExpandedQuestions(new Set());
      setGenerating(false);
      setJobRole('');
      showToastMessage('Interview questions generated!', 'success');
    }, 1500);
  };

  const toggleQuestionExpand = (index: number) => {
    const newSet = new Set(expandedQuestions);
    if (newSet.has(index)) {
      newSet.delete(index);
    } else {
      newSet.add(index);
    }
    setExpandedQuestions(newSet);
  };

  return (
    <div className={`p-8 max-w-7xl mx-auto transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      {/* Header */}
      <div className="mb-8">
        <h1 className={`text-3xl font-bold mb-2 flex items-center gap-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>
          <Sparkles size={32} className="text-yellow-400" />
          Interview Prep Coach
        </h1>
        <p className={isDark ? 'text-gray-400' : 'text-gray-700'}>Master your interview with AI-generated questions and expert tips</p>
      </div>

      {/* Quick Stats */}
      <div className="grid grid-cols-1 md:grid-cols-3 gap-4 mb-8">
        <div className="glass p-4 rounded-xl border-l-4 border-blue-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Sessions Created</p>
              <p className="text-2xl font-bold text-white mt-1">{sessions.length}</p>
            </div>
            <Target size={24} className="text-blue-500 opacity-50" />
          </div>
        </div>
        <div className="glass p-4 rounded-xl border-l-4 border-green-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Questions Trained</p>
              <p className="text-2xl font-bold text-white mt-1">{sessions.reduce((sum, s) => sum + s.questions.length, 0)}</p>
            </div>
            <CheckCircle size={24} className="text-green-500 opacity-50" />
          </div>
        </div>
        <div className="glass p-4 rounded-xl border-l-4 border-purple-500">
          <div className="flex items-center justify-between">
            <div>
              <p className="text-gray-400 text-sm">Interview Ready</p>
              <p className="text-2xl font-bold text-white mt-1">{sessions.length > 0 ? '✓' : '○'}</p>
            </div>
            <Sparkles size={24} className="text-purple-500 opacity-50" />
          </div>
        </div>
      </div>

      {/* Generate Section */}
      <div className="glass p-8 rounded-xl mb-8">
        <h2 className="text-xl font-bold text-white mb-4 flex items-center gap-2">
          <Sparkles size={20} /> Create New Session
        </h2>
        <div className="flex gap-3">
          <div className="flex-1">
            <input
              type="text"
              value={jobRole}
              onChange={(e) => setJobRole(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && generateQuestions()}
              placeholder="Enter job role (e.g., Senior Software Engineer, Product Manager)"
              className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-3 text-white focus:outline-none focus:border-blue-500 text-sm"
            />
          </div>
          <button
            onClick={generateQuestions}
            disabled={generating || !jobRole.trim()}
            className="bg-gradient-to-r from-blue-500 to-purple-500 text-white px-8 py-3 rounded-lg font-semibold hover:shadow-lg disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center gap-2 whitespace-nowrap"
          >
            <Sparkles size={18} />
            {generating ? 'Generating...' : 'Generate'}
          </button>
        </div>
      </div>

      {/* Main Content */}
      <div className="grid grid-cols-1 lg:grid-cols-4 gap-8">
        {/* Sessions List */}
        <div className="lg:col-span-1">
          <div className="glass p-6 rounded-xl h-fit">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <BookOpen size={20} /> Sessions
            </h2>
            {sessions.length === 0 ? (
              <div className="text-center py-8">
                <BookOpen size={40} className="mx-auto text-gray-600 mb-2" />
                <p className="text-sm text-gray-400">No sessions yet</p>
                <p className="text-xs text-gray-500 mt-1">Create one above to start</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-96 overflow-y-auto">
                {sessions.map(session => (
                  <button
                    key={session.id}
                    onClick={() => {
                      setSelectedSession(session);
                      setExpandedQuestions(new Set());
                    }}
                    className={`w-full text-left p-4 rounded-lg transition-all border ${
                      selectedSession?.id === session.id
                        ? 'glass bg-blue-500 bg-opacity-20 border-blue-500'
                        : 'glass bg-dark-700 bg-opacity-50 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    <h3 className="font-semibold text-white text-sm">{session.role}</h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {session.createdAt.toLocaleDateString()}
                    </p>
                    <p className="text-xs text-gray-500 mt-2 flex items-center gap-1">
                      <Clock size={12} /> {session.questions.length} questions
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Questions Display */}
        <div className="lg:col-span-3">
          {selectedSession ? (
            <div className="glass p-8 rounded-xl">
              <div className="mb-6">
                <h2 className="text-2xl font-bold text-white mb-2">{selectedSession.role}</h2>
                <p className="text-gray-400 flex items-center gap-2">
                  <Clock size={16} /> {selectedSession.questions.length} interview questions to master
                </p>
              </div>

              {/* Questions List */}
              <div className="space-y-3 max-h-96 overflow-y-auto">
                {selectedSession.questions.map((question, idx) => (
                  <div key={idx} className="border border-gray-700 rounded-lg hover:border-gray-600 transition-all">
                    {/* Question Header */}
                    <button
                      onClick={() => toggleQuestionExpand(idx)}
                      className="w-full p-4 text-left flex items-start gap-3 hover:bg-dark-700 hover:bg-opacity-50 transition-all"
                    >
                      <span className="text-sm font-bold text-blue-400 flex-shrink-0 mt-1">Q{idx + 1}</span>
                      <div className="flex-1">
                        <p className="text-white text-sm leading-tight flex items-start justify-between gap-2">
                          <span>{question}</span>
                          <ChevronDown 
                            size={18} 
                            className={`flex-shrink-0 transition-transform ${expandedQuestions.has(idx) ? 'rotate-180' : ''}`}
                          />
                        </p>
                      </div>
                    </button>

                    {/* Expanded Content */}
                    {expandedQuestions.has(idx) && (
                      <div className="border-t border-gray-700 px-4 pb-4 pt-3 bg-dark-700 bg-opacity-30">
                        <div className="space-y-3">
                          <div>
                            <p className="text-xs font-semibold text-blue-300 mb-2">💡 KEY POINTS TO COVER:</p>
                            <ul className="text-xs text-gray-300 space-y-1 pl-4">
                              <li>• Be specific with real examples from your experience</li>
                              <li>• Show impact and measurable results</li>
                              <li>• Keep answer concise (1-2 minutes)</li>
                              <li>• End with what you learned</li>
                            </ul>
                          </div>
                          <div>
                            <p className="text-xs font-semibold text-green-300 mb-2">✓ EXAMPLE APPROACH:</p>
                            <p className="text-xs text-gray-400 italic">Start with context, explain your action, highlight results, mention learning</p>
                          </div>
                        </div>
                      </div>
                    )}
                  </div>
                ))}
              </div>

              {/* Bottom Actions */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <div className="grid grid-cols-2 gap-3">
                  <button className="w-full bg-green-500 hover:bg-green-600 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
                    <CheckCircle size={18} /> Mark Complete
                  </button>
                  <button className="w-full bg-blue-500 bg-opacity-20 hover:bg-opacity-30 text-blue-400 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2">
                    <Play size={18} /> Practice Now
                  </button>
                </div>
              </div>

              {/* Interview Tips */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-sm font-bold text-yellow-300 mb-3 flex items-center gap-2">
                  <AlertCircle size={18} /> Interview Pro Tips
                </p>
                <div className="grid grid-cols-1 md:grid-cols-2 gap-3">
                  {[
                    { icon: '🎯', title: 'Be Specific', desc: 'Use the STAR method (Situation, Task, Action, Result)' },
                    { icon: '⏱', title: 'Time Management', desc: 'Practice 1-2 minute answers for each question' },
                    { icon: '🔄', title: 'Mock Interviews', desc: 'Record yourself and review for improvements' },
                    { icon: '💪', title: 'Confidence', desc: 'Practice until answers feel natural and authentic' }
                  ].map((tip, i) => (
                    <div key={i} className="bg-dark-700 bg-opacity-50 p-3 rounded-lg border border-gray-700">
                      <p className="text-sm font-semibold text-white mb-1">
                        <span className="mr-2">{tip.icon}</span> {tip.title}
                      </p>
                      <p className="text-xs text-gray-400">{tip.desc}</p>
                    </div>
                  ))}
                </div>
              </div>
            </div>
          ) : (
            <div className="glass p-12 rounded-xl text-center flex items-center justify-center h-96">
              <div>
                <Sparkles size={48} className="mx-auto text-gray-600 mb-4" />
                <p className="text-gray-400 mb-2">Create or select a session to start practicing</p>
                <p className="text-sm text-gray-500">Get AI-generated questions tailored to your target role</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default InterviewPrepCoach;
