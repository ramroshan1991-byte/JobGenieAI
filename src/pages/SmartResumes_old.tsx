import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { Upload, BarChart3, Wand2 } from 'lucide-react';

const SmartResumes = (): JSX.Element => {
  const { resumes, addResume, updateResume, deleteResume, showToastMessage } = useAppStore();
  const { isDark, colors } = useTheme();
  const [analyzing, setAnalyzing] = useState<string | null>(null);
  const [selectedResume, setSelectedResume] = useState<string | null>(null);
  const [analysisVisible, setAnalysisVisible] = useState(false);
  const [currentAnalysis, setCurrentAnalysis] = useState<{
    score: number;
  } | null>(null);

  const handleFileUpload = async (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (!file) return;

    if (file.type !== 'application/pdf') {
      showToastMessage('Please upload a PDF file', 'error');
      return;
    }

    const newResume = {
      id: Date.now().toString(),
      fileName: file.name,
      uploadedDate: new Date(),
      marketFitScore: undefined,
      strengths: undefined,
      missingKeywords: undefined
    };

    addResume(newResume);

    try {
      await dbOperations.addResume({
        ...newResume,
        uploadedDate: newResume.uploadedDate.getTime()
      });
      showToastMessage('Resume uploaded successfully!', 'success');
    } catch (error) {
      showToastMessage('Failed to upload resume', 'error');
    }
  };

  const handleAnalyzeResume = (resumeId: string) => {
    setAnalyzing(resumeId);

    // Simulate analysis
    setTimeout(() => {
      const score = Math.floor(Math.random() * 30) + 70;

      // Set the analysis to visible
      setAnalysisVisible(true);
      setCurrentAnalysis({ score });

      // Update store
      updateResume(resumeId, {
        marketFitScore: score,
        strengths: [
          'Strong leadership experience',
          'Excellent technical skills',
          'Project management expertise',
          'Cross-functional collaboration'
        ],
        missingKeywords: [
          'Machine Learning',
          'Cloud Architecture',
          'DevOps',
          'Kubernetes'
        ]
      });

      showToastMessage('Resume analyzed successfully!', 'success');
      setAnalyzing(null);
    }, 2000);
  };

  const handleDeleteResume = async (resumeId: string) => {
    deleteResume(resumeId);
    if (selectedResume === resumeId) {
      setSelectedResume(null);
    }
    try {
      await dbOperations.deleteResume(resumeId);
      showToastMessage('Resume deleted!', 'success');
    } catch (error) {
      showToastMessage('Failed to delete resume', 'error');
    }
  };

  const selectedResumeData = selectedResume ? resumes.find(r => r.id === selectedResume) : null;
  const getATSScore = (score: number | undefined) => {
    if (!score) return 0;
    return Math.min(100, score + Math.floor(Math.random() * 15));
  };

  return (
    <div className={`p-8 max-w-7xl mx-auto transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="mb-8">
        <h1 className={`text-3xl font-bold mb-2 ${colors.text.primary}`}>Smart Resumes</h1>
        <p className={colors.text.secondary}>Upload and analyze your resume for job market fit</p>
      </div>

      {/* Stats Cards */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className={`glass rounded-xl border-l-4 border-purple-500 p-6 transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-purple-50 bg-opacity-50'}`}>
          <p className={`text-sm mb-2 ${colors.text.secondary}`}>Resumes Uploaded</p>
          <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{resumes.length}</p>
          <p className={`text-xs ${colors.text.secondary} mt-2`}>Total count</p>
        </div>
        <div className={`glass rounded-xl border-l-4 border-green-500 p-6 transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-green-50 bg-opacity-50'}`}>
          <p className={`text-sm mb-2 ${colors.text.secondary}`}>Avg. Market Fit</p>
          <p className={`text-3xl font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>
            {resumes.length > 0 
              ? Math.round(resumes.reduce((sum, r) => sum + (r.marketFitScore || 0), 0) / resumes.length) 
              : 0}%
          </p>
          <p className={`text-xs ${colors.text.secondary} mt-2`}>Score</p>
        </div>
        <div className={`glass rounded-xl border-l-4 border-blue-500 p-6 transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-blue-50 bg-opacity-50'}`}>
          <p className={`text-sm mb-2 ${colors.text.secondary}`}>Analyzed</p>
          <p className={`text-3xl font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>
            {resumes.filter(r => r.marketFitScore).length}
          </p>
          <p className={`text-xs ${colors.text.secondary} mt-2`}>With scores</p>
        </div>
        <div className={`glass rounded-xl border-l-4 border-yellow-500 p-6 transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-yellow-50 bg-opacity-50'}`}>
          <p className={`text-sm mb-2 ${colors.text.secondary}`}>ATS Ready</p>
          <p className={`text-3xl font-bold ${isDark ? 'text-yellow-400' : 'text-yellow-600'}`}>
            {resumes.filter(r => r.marketFitScore && r.marketFitScore > 75).length}
          </p>
          <p className={`text-xs ${colors.text.secondary} mt-2`}>Optimized</p>
        </div>
      </div>

      {/* Main Content Grid */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Left: Upload & List */}
        <div className="lg:col-span-1">
          {/* Upload Section */}
          <div className={`glass p-8 rounded-xl border-2 border-dashed mb-6 transition-colors ${isDark ? 'border-gray-700 hover:border-blue-500' : 'border-gray-300 hover:border-blue-500'}`}>
            <label className="cursor-pointer flex items-center justify-center">
              <div className="text-center">
                <Upload size={40} className={`mx-auto mb-3 ${isDark ? 'text-gray-400' : 'text-gray-500'}`} />
                <h3 className={`text-lg font-semibold mb-1 ${colors.text.primary}`}>Upload Resume</h3>
                <p className={`text-sm mb-4 ${colors.text.secondary}`}>Drag or click to select PDF</p>
                <input
                  type="file"
                  accept=".pdf"
                  onChange={handleFileUpload}
                  className="hidden"
                />
                <span className="inline-block bg-blue-500 text-white px-6 py-2 rounded-lg hover:bg-blue-600 transition-all">
                  Select PDF
                </span>
              </div>
            </label>
          </div>

          {/* Resumes List */}
          <h2 className={`text-lg font-bold mb-4 ${colors.text.primary}`}>Your Resumes</h2>
          {resumes.length === 0 ? (
            <div className={`glass p-8 rounded-xl text-center transition-colors ${isDark ? 'bg-dark-800 bg-opacity-30' : 'bg-gray-100 bg-opacity-30'}`}>
              <BarChart3 size={40} className={`mx-auto mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
              <p className={colors.text.secondary}>No resumes uploaded yet</p>
            </div>
          ) : (
            <div className="space-y-2 max-h-96 overflow-y-auto">
              {resumes.map(resume => (
                <button
                      onClick={() => {
                        setSelectedResume(resume.id);
                        setAnalysisData(null); // Clear analysis when switching resumes
                      }}
                      className={`w-full text-left p-4 rounded-lg transition-all border ${
                        selectedResume === resume.id
                          ? `border-blue-500 ${isDark ? 'bg-blue-500 bg-opacity-20' : 'bg-blue-100'}`
                          : `${isDark ? 'border-gray-700 bg-dark-700 bg-opacity-50 hover:bg-opacity-70' : 'border-gray-200 bg-gray-100 bg-opacity-50 hover:bg-opacity-70'}`
                      }`}
                    >
                  <p className={`font-semibold text-sm truncate ${colors.text.primary}`}>{resume.fileName}</p>
                  <p className={`text-xs ${colors.text.secondary} mt-1`}>
                    {resume.uploadedDate.toLocaleDateString()}
                  </p>
                  {resume.marketFitScore && (
                    <div className="mt-2 flex items-center gap-1">
                      <div className={`flex-1 h-1.5 rounded-full ${isDark ? 'bg-dark-700' : 'bg-gray-300'}`}>
                        <div
                          className="h-full bg-gradient-to-r from-green-500 to-cyan-500 rounded-full"
                          style={{ width: `${resume.marketFitScore}%` }}
                        ></div>
                      </div>
                      <span className={`text-xs font-bold ${resume.marketFitScore > 75 ? 'text-green-400' : resume.marketFitScore > 50 ? 'text-yellow-400' : 'text-red-400'}`}>
                        {resume.marketFitScore}%
                      </span>
                    </div>
                  )}
                </button>
              ))}
            </div>
          )}
        </div>

        {/* Right: Analysis Results */}
        <div className="lg:col-span-2">
          {selectedResumeData ? (
            <div className="space-y-6">
              <div className={`glass p-8 rounded-xl transition-colors ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-gray-100 bg-opacity-50'}`}>
                <h2 className={`text-2xl font-bold mb-2 ${colors.text.primary}`}>{selectedResumeData.fileName}</h2>
                <p className={`text-sm ${colors.text.secondary} mb-6`}>Uploaded {selectedResumeData.uploadedDate.toLocaleDateString()}</p>

                {!analysisVisible ? (
                  <div className={`p-6 rounded-lg text-center ${isDark ? 'bg-dark-700 bg-opacity-30' : 'bg-gray-50'}`}>
                    <BarChart3 size={40} className={`mx-auto mb-3 ${colors.text.secondary}`} />
                    <p className={colors.text.secondary}>No analysis yet</p>
                    <button
                      onClick={() => handleAnalyzeResume(selectedResumeData.id)}
                      disabled={analyzing === selectedResumeData.id}
                      className="mt-4 px-6 py-2 bg-blue-500 hover:bg-blue-600 text-white rounded-lg font-semibold transition-all"
                    >
                      {analyzing === selectedResumeData.id ? 'Analyzing...' : 'Start Analysis'}
                    </button>
                  </div>
                ) : (
                  <div className={`p-8 rounded-2xl transition-colors ${isDark ? 'bg-dark-700 bg-opacity-50 border border-gray-700' : 'bg-gray-100 border border-gray-300'}`}>
                    <h2 className={`text-3xl font-bold mb-8 ${colors.text.primary}`}>✨ Analysis Complete</h2>
                    
                    {/* Just the circular progress for now */}
                    <div className={`flex flex-col items-center justify-center p-8 rounded-xl ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-white bg-opacity-50'}`}>
                      <div className="relative w-40 h-40 mb-4">
                        <svg className="w-full h-full" viewBox="0 0 120 120">
                          <circle cx="60" cy="60" r="55" fill="none" stroke={isDark ? '#374151' : '#e5e7eb'} strokeWidth="8" />
                          <circle
                            cx="60"
                            cy="60"
                            r="55"
                            fill="none"
                            stroke="url(#gradient)"
                            strokeWidth="8"
                            strokeDasharray={`${(currentAnalysis?.score || 0) * 3.46} 346`}
                            strokeLinecap="round"
                            transform="rotate(-90 60 60)"
                          />
                          <defs>
                            <linearGradient id="gradient" x1="0%" y1="0%" x2="100%" y2="100%">
                              <stop offset="0%" stopColor="#10b981" />
                              <stop offset="100%" stopColor="#06b6d4" />
                            </linearGradient>
                          </defs>
                        </svg>
                        <div className="absolute inset-0 flex flex-col items-center justify-center">
                          <span className={`text-4xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>
                            {currentAnalysis?.score}%
                          </span>
                          <span className={`text-xs font-semibold ${colors.text.secondary} mt-1`}>Market Fit</span>
                        </div>
                      </div>
                    </div>
                  </div>
                          {/* Strengths */}
                          {analysisData?.strengths && (
                            <div className={`p-6 rounded-xl ${isDark ? 'bg-green-500 bg-opacity-10 border border-green-600 border-opacity-30' : 'bg-green-50 border border-green-300'}`}>
                              <h3 className={`text-lg font-bold mb-3 flex items-center gap-2 ${isDark ? 'text-green-400' : 'text-green-700'}`}>
                                <CheckCircle2 size={24} /> Strengths
                              </h3>
                              <ul className={`space-y-2 ${colors.text.primary}`}>
                                {analysisData?.strengths?.map((strength, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className={`flex-shrink-0 mt-1 ${isDark ? 'text-green-400' : 'text-green-600'}`}>✓</span>
                                    <span>{strength}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}

                          {/* Missing Keywords */}
                          {analysisData?.missingKeywords && (
                            <div className={`p-6 rounded-xl ${isDark ? 'bg-orange-500 bg-opacity-10 border border-orange-600 border-opacity-30' : 'bg-orange-50 border border-orange-300'}`}>
                              <h3 className={`text-lg font-bold mb-3 flex items-center gap-2 ${isDark ? 'text-orange-400' : 'text-orange-700'}`}>
                                <AlertCircle size={24} /> Missing Keywords
                              </h3>
                              <p className={`text-sm mb-3 ${colors.text.secondary}`}>Consider adding these skills based on current trends:</p>
                              <ul className={`space-y-2 ${colors.text.primary}`}>
                                {analysisData?.missingKeywords?.map((keyword, idx) => (
                                  <li key={idx} className="flex items-start gap-2">
                                    <span className={`flex-shrink-0 mt-1 ${isDark ? 'text-orange-400' : 'text-orange-600'}`}>⚠</span>
                                    <span>{keyword}</span>
                                  </li>
                                ))}
                              </ul>
                            </div>
                          )}
                        </div>
                      </div>

                      {/* Detailed Scores */}
                      <div className="mb-8 pb-8 border-b border-gray-700">
                        <h3 className={`text-lg font-bold mb-4 ${colors.text.primary}`}>📊 Detailed Analysis</h3>
                        <div className="grid grid-cols-1 md:grid-cols-3 gap-4">
                          <div>
                            <div className="flex justify-between mb-2">
                              <span className={`text-xs font-semibold ${colors.text.primary}`}>Market Fit Score</span>
                              <span className={`text-sm font-bold ${isDark ? 'text-green-400' : 'text-green-600'}`}>{analysisData?.marketFitScore}%</span>
                            </div>
                            <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-dark-700' : 'bg-gray-300'}`}>
                              <div
                                className="h-full bg-gradient-to-r from-green-500 to-cyan-500"
                                style={{ width: `${analysisData?.marketFitScore}%` }}
                              ></div>
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between mb-2">
                              <span className={`text-xs font-semibold ${colors.text.primary}`}>ATS Readiness</span>
                              <span className={`text-sm font-bold ${isDark ? 'text-blue-400' : 'text-blue-600'}`}>{getATSScore(analysisData?.marketFitScore)}%</span>
                            </div>
                            <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-dark-700' : 'bg-gray-300'}`}>
                              <div
                                className="h-full bg-gradient-to-r from-blue-500 to-purple-500"
                                style={{ width: `${getATSScore(analysisData?.marketFitScore)}%` }}
                              ></div>
                            </div>
                          </div>

                          <div>
                            <div className="flex justify-between mb-2">
                              <span className={`text-xs font-semibold ${colors.text.primary}`}>Overall Score</span>
                              <span className={`text-sm font-bold ${isDark ? 'text-purple-400' : 'text-purple-600'}`}>{Math.round(((analysisData?.marketFitScore || 0) + getATSScore(analysisData?.marketFitScore)) / 2)}%</span>
                            </div>
                            <div className={`w-full h-2 rounded-full overflow-hidden ${isDark ? 'bg-dark-700' : 'bg-gray-300'}`}>
                              <div
                                className="h-full bg-gradient-to-r from-purple-500 to-pink-500"
                                style={{ width: `${Math.round(((analysisData?.marketFitScore || 0) + getATSScore(analysisData?.marketFitScore)) / 2)}%` }}
                              ></div>
                            </div>
                          </div>
                        </div>
                      </div>

                      {/* Action Buttons */}
                      <div className="grid grid-cols-2 gap-4">
                        <button
                          onClick={() => setSelectedResume(null)}
                          className={`px-6 py-3 rounded-lg font-semibold transition-all border ${isDark ? 'border-gray-600 bg-dark-700 text-white hover:bg-dark-600' : 'border-gray-400 bg-white text-gray-900 hover:bg-gray-100'}`}
                        >
                          Upload Another
                        </button>
                        <button className={`px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 ${isDark ? 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg hover:shadow-purple-500/50' : 'bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg'}`}>
                          <Wand2 size={18} /> Generate Smart Cover Letter ✨
                        </button>
                      </div>
                    </div>
                  </>
                )}
              </div>
            </div>
          ) : (
            <div className={`glass p-12 rounded-xl flex items-center justify-center h-full text-center transition-colors ${isDark ? 'bg-dark-800 bg-opacity-30' : 'bg-gray-100 bg-opacity-30'}`}>
              <div>
                <BarChart3 size={48} className={`mx-auto mb-4 ${isDark ? 'text-gray-600' : 'text-gray-400'}`} />
                <p className={colors.text.secondary}>Select a resume to view analysis results</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default SmartResumes;
