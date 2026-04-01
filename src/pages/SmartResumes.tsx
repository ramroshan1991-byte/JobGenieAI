import React, { useState } from 'react';
import { useTheme } from '../contexts/ThemeContext';

interface AnalysisResult {
  marketFitScore: number;
  strengths: string[];
  missingKeywords: string[];
  atsReady: boolean;
  atsScore: number;
}

const SmartResumes = () => {
  const { isDark, colors } = useTheme();
  const [selectedFile, setSelectedFile] = useState<string | null>(null);
  const [analyzing, setAnalyzing] = useState(false);
  const [showAnalysis, setShowAnalysis] = useState(false);
  const [analysisResult, setAnalysisResult] = useState<AnalysisResult | null>(null);
  const fileInputRef = React.useRef<HTMLInputElement>(null);

  // Simulate resume analysis based on file name
  const analyzeResume = async (fileName: string) => {
    setAnalyzing(true);
    
    // Simulate analysis delay
    await new Promise(resolve => setTimeout(resolve, 2000));

    // Generate dynamic analysis based on keywords in file name
    const fileNameLower = fileName.toLowerCase();
    let baseScore = 60;
    
    // Boost score based on job-related keywords in filename
    if (fileNameLower.includes('resume') || fileNameLower.includes('cv')) baseScore += 5;
    if (fileNameLower.includes('senior') || fileNameLower.includes('lead')) baseScore += 8;
    if (fileNameLower.includes('engineer') || fileNameLower.includes('developer')) baseScore += 10;
    if (fileNameLower.includes('2025') || fileNameLower.includes('2024')) baseScore += 3;
    
    // Cap score at 95
    const marketFitScore = Math.min(baseScore + Math.floor(Math.random() * 15), 95);
    const atsScore = Math.min(marketFitScore + Math.floor(Math.random() * 10), 100);

    const strengths = [
      'Strong technical expertise with relevant technologies',
      'Clear career progression and growth',
      'Quantifiable achievements and metrics',
      'Well-organized professional summary'
    ];

    const missingKeywords = [
      'Docker & Kubernetes (highly demanded)',
      'Machine Learning / AI experience',
      'Leadership certifications',
      'Cloud platforms (AWS, GCP, Azure)'
    ];

    const result: AnalysisResult = {
      marketFitScore,
      strengths,
      missingKeywords,
      atsReady: atsScore >= 70,
      atsScore
    };

    setAnalysisResult(result);
    setShowAnalysis(true);
    setAnalyzing(false);
  };

  const handleFileUpload = (e: React.ChangeEvent<HTMLInputElement>) => {
    const file = e.target.files?.[0];
    if (file) {
      if (file.type === 'application/pdf') {
        setSelectedFile(file.name);
        setShowAnalysis(false);
        setAnalysisResult(null);
      } else {
        alert('Please select a PDF file');
        if (fileInputRef.current) {
          fileInputRef.current.value = '';
        }
      }
    }
  };

  const handleSelectFile = () => {
    fileInputRef.current?.click();
  };

  return (
    <div className={`min-h-screen p-8 transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="max-w-6xl mx-auto">
        {/* Header */}
        <div className="mb-12">
          <h1 className={`text-4xl font-bold mb-3 ${colors.text.primary}`}>Smart Resumes</h1>
          <p className={colors.text.secondary}>Upload your resume to see your market fit percentage and get AI recommendations.</p>
        </div>

        {!showAnalysis ? (
          // UPLOAD SECTION
          <div className={`glass p-12 rounded-2xl border-2 border-dashed transition-colors ${isDark ? 'border-gray-700 hover:border-blue-500 bg-dark-800 bg-opacity-30' : 'border-gray-300 hover:border-blue-500 bg-white'}`}>
            <div className="text-center py-12">
              {/* Document Icon SVG */}
              <svg className="w-16 h-16 mx-auto mb-6 opacity-60" fill="none" stroke="currentColor" viewBox="0 0 24 24">
                <path strokeLinecap="round" strokeLinejoin="round" strokeWidth={1.5} d="M7 21h10a2 2 0 002-2V9.414a1 1 0 00-.293-.707l-5.414-5.414A1 1 0 0012.586 3H7a2 2 0 00-2 2v14a2 2 0 002 2z" />
              </svg>

              <h3 className={`text-2xl font-bold mb-2 ${colors.text.primary}`}>Upload your resume</h3>
              <p className={`text-sm mb-6 ${colors.text.secondary}`}>Drag or click to select your PDF resume</p>
              
              <input 
                ref={fileInputRef}
                type="file" 
                accept=".pdf" 
                onChange={handleFileUpload} 
                className="hidden" 
              />
              <button 
                onClick={handleSelectFile}
                className="inline-block bg-blue-600 hover:bg-blue-700 text-white font-bold py-3 px-8 rounded-lg transition-all"
              >
                Select File
              </button>
            </div>

            {selectedFile && (
              <div className={`mt-8 p-4 rounded-lg border-l-4 border-blue-500 ${isDark ? 'bg-blue-900 bg-opacity-20' : 'bg-blue-50'}`}>
                <div className="flex items-center justify-between">
                  <div>
                    <p className={`text-sm font-semibold ${colors.text.secondary}`}>Selected:</p>
                    <p className={`font-semibold ${colors.text.primary}`}>{selectedFile}</p>
                  </div>
                  <button
                    onClick={() => analyzeResume(selectedFile)}
                    disabled={analyzing}
                    className={`px-8 py-2 rounded-lg font-semibold transition-all ${
                      analyzing
                        ? 'opacity-60 cursor-not-allowed'
                        : 'bg-green-600 hover:bg-green-700 text-white'
                    }`}
                  >
                    {analyzing ? 'Analyzing...' : 'Start Analysis ✨'}
                  </button>
                </div>
              </div>
            )}
          </div>
        ) : analysisResult ? (
          // ANALYSIS RESULTS SECTION
          <div>
            <h2 className={`text-3xl font-bold mb-8 ${colors.text.primary}`}>Analysis Complete</h2>
            
            <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
              {/* Left: Market Fit Score */}
              <div className={`glass p-8 rounded-2xl text-center ${isDark ? 'bg-dark-800 bg-opacity-50' : 'bg-white'}`}>
                <div className="relative w-40 h-40 mx-auto mb-6">
                  <svg className="w-full h-full" viewBox="0 0 120 120">
                    <circle cx="60" cy="60" r="55" fill="none" stroke={isDark ? '#374151' : '#e5e7eb'} strokeWidth="8" />
                    <circle
                      cx="60"
                      cy="60"
                      r="55"
                      fill="none"
                      stroke="url(#gradient)"
                      strokeWidth="8"
                      strokeDasharray={`${analysisResult.marketFitScore * 3.46} 346`}
                      strokeLinecap="round"
                      transform="rotate(-90 60 60)"
                      style={{ transition: 'stroke-dasharray 0.5s ease' }}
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
                      {analysisResult.marketFitScore}%
                    </span>
                    <span className={`text-xs font-semibold ${colors.text.secondary} mt-1`}>Market Fit</span>
                  </div>
                </div>

                {/* ATS Ready Status */}
                <div className={`mt-8 p-4 rounded-lg ${analysisResult.atsReady ? 'bg-green-500 bg-opacity-20 border border-green-500' : 'bg-orange-500 bg-opacity-20 border border-orange-500'}`}>
                  <p className={`text-sm font-semibold mb-2 ${analysisResult.atsReady ? 'text-green-400' : 'text-orange-400'}`}>
                    {analysisResult.atsReady ? '✓ ATS Ready' : '⚠ ATS Needs Improvement'}
                  </p>
                  <p className={`text-xs ${colors.text.secondary}`}>ATS Score: {analysisResult.atsScore}%</p>
                </div>
              </div>

              {/* Right: Strengths & Missing Keywords */}
              <div className="lg:col-span-2 space-y-6">
                {/* Strengths */}
                <div className={`glass p-8 rounded-2xl border-l-4 border-green-500 ${isDark ? 'bg-green-900 bg-opacity-20' : 'bg-green-50'}`}>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-green-500">✓</span>
                    <span className={colors.text.primary}>Strengths</span>
                  </h3>
                  <ul className="space-y-3">
                    {analysisResult.strengths.map((strength, idx) => (
                      <li key={idx} className={`flex gap-3 ${colors.text.secondary}`}>
                        <span className="text-green-500 font-bold mt-0.5">•</span>
                        <span>{strength}</span>
                      </li>
                    ))}
                  </ul>
                </div>

                {/* Missing Keywords */}
                <div className={`glass p-8 rounded-2xl border-l-4 border-orange-500 ${isDark ? 'bg-orange-900 bg-opacity-20' : 'bg-orange-50'}`}>
                  <h3 className="text-xl font-bold mb-4 flex items-center gap-2">
                    <span className="text-orange-500">⚠</span>
                    <span className={colors.text.primary}>Missing Keywords</span>
                  </h3>
                  <p className={`text-sm mb-4 ${colors.text.secondary}`}>Add these skills to improve your market fit:</p>
                  <ul className="space-y-3">
                    {analysisResult.missingKeywords.map((keyword, idx) => (
                      <li key={idx} className={`flex gap-3 ${colors.text.secondary}`}>
                        <span className="text-orange-500 font-bold mt-0.5">•</span>
                        <span>{keyword}</span>
                      </li>
                    ))}
                  </ul>
                </div>
              </div>
            </div>

            {/* Action Buttons */}
            <div className="mt-8 flex gap-4">
              <button
                onClick={() => {
                  setShowAnalysis(false);
                  setAnalysisResult(null);
                  setSelectedFile(null);
                }}
                className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all border ${isDark ? 'border-gray-700 bg-dark-800 text-white hover:bg-dark-700' : 'border-gray-400 bg-white text-gray-900 hover:bg-gray-100'}`}
              >
                Upload Another
              </button>
              <button className={`flex-1 px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2 bg-gradient-to-r from-blue-600 to-purple-600 text-white hover:shadow-lg ${isDark ? 'hover:shadow-purple-500/50' : ''}`}>
                Generate Smart Cover Letter ✨
              </button>
            </div>
          </div>
        ) : null}
      </div>
    </div>
  );
};

export default SmartResumes;
