import React, { useState, useEffect } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { BarChart3, TrendingUp, Calendar } from 'lucide-react';

const Analytics: React.FC = () => {
  const { jobs } = useAppStore();
  const { isDark } = useTheme();
  const [stats, setStats] = useState({
    totalApplications: 0,
    successRate: 0,
    interviews: 0,
    offers: 0,
    successRatePercent: 0
  });

  const [timeRange, setTimeRange] = useState<'week' | 'month' | 'all'>('month');

  useEffect(() => {
    calculateStats();
  }, [jobs]);

  const calculateStats = () => {
    const interviews = jobs.filter(j => j.status === 'interview').length;
    const offers = jobs.filter(j => j.status === 'offer').length;
    const total = jobs.length;
    const successRate = total > 0 ? ((interviews + offers) / total) * 100 : 0;

    setStats({
      totalApplications: total,
      successRate: interviews + offers,
      interviews,
      offers,
      successRatePercent: Math.round(successRate)
    });
  };

  const chartData = [
    { label: 'Applied', value: jobs.filter(j => j.status === 'applied').length, color: '#0f92ff' },
    { label: 'Interview', value: jobs.filter(j => j.status === 'interview').length, color: '#9933ff' },
    { label: 'Offer', value: jobs.filter(j => j.status === 'offer').length, color: '#00d9ff' },
    { label: 'Rejected', value: jobs.filter(j => j.status === 'rejected').length, color: '#ff3333' }
  ];

  const maxValue = Math.max(...chartData.map(d => d.value), 1);

  return (
    <div className={`p-8 max-w-7xl mx-auto transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="mb-8 flex items-center justify-between">
        <div>
          <h1 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>Analytics</h1>
          <p className={isDark ? 'text-gray-400' : 'text-gray-700'}>Track your job search progress and metrics</p>
        </div>
        <div className="flex gap-2">
          {(['week', 'month', 'all'] as const).map(range => (
            <button
              key={range}
              onClick={() => setTimeRange(range)}
              className={`px-4 py-2 rounded-lg transition-all capitalize ${
                timeRange === range
                  ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white'
                  : 'glass hover:border-gray-600'
              }`}
            >
              {range}
            </button>
          ))}
        </div>
      </div>

      {/* Key Metrics */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="glass p-6 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-sm font-semibold">Total Applications</span>
            <BarChart3 size={20} className="text-blue-400" />
          </div>
          <p className="text-3xl font-bold text-white">{stats.totalApplications}</p>
          <p className="text-xs text-gray-500 mt-2">Stay consistent! 💪</p>
        </div>

        <div className="glass p-6 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-sm font-semibold">Success Rate</span>
            <TrendingUp size={20} className="text-green-400" />
          </div>
          <p className="text-3xl font-bold text-white">{stats.successRatePercent}%</p>
          <p className="text-xs text-gray-500 mt-2">Aim for 20%+ 🎯</p>
        </div>

        <div className="glass p-6 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-sm font-semibold">Interviews</span>
            <Calendar size={20} className="text-purple-400" />
          </div>
          <p className="text-3xl font-bold text-white">{stats.interviews}</p>
          <p className="text-xs text-gray-500 mt-2">Keep practicing! 🎤</p>
        </div>

        <div className="glass p-6 rounded-xl">
          <div className="flex items-center justify-between mb-3">
            <span className="text-gray-400 text-sm font-semibold">Offers</span>
            <span className="text-2xl">🎉</span>
          </div>
          <p className="text-3xl font-bold text-white">{stats.offers}</p>
          <p className="text-xs text-gray-500 mt-2">Congratulations! 🚀</p>
        </div>
      </div>

      {/* Charts */}
      <div className="grid grid-cols-1 md:grid-cols-2 gap-8 mb-8">
        {/* Bar Chart */}
        <div className="glass p-8 rounded-xl">
          <h2 className="text-xl font-bold text-white mb-6">Applications by Status</h2>
          <div className="space-y-6">
            {chartData.map(data => (
              <div key={data.label}>
                <div className="flex items-center justify-between mb-2">
                  <span className="text-white font-semibold">{data.label}</span>
                  <span className="text-gray-400 font-bold">{data.value}</span>
                </div>
                <div className="w-full bg-dark-700 rounded-full h-3 overflow-hidden">
                  <div
                    className="h-3 rounded-full transition-all"
                    style={{
                      width: `${(data.value / maxValue) * 100}%`,
                      backgroundColor: data.color
                    }}
                  ></div>
                </div>
              </div>
            ))}
          </div>
        </div>

        {/* Pie Chart */}
        <div className="glass p-8 rounded-xl">
          <h2 className="text-xl font-bold text-white mb-6">Status Distribution</h2>
          <div className="flex items-center justify-center h-64">
            <div className="relative w-48 h-48">
              <svg viewBox="0 0 100 100" className="w-full h-full transform -rotate-90">
                {chartData.filter(d => d.value > 0).map((data, idx) => {
                  const total = chartData.reduce((sum, d) => sum + d.value, 0);
                  const percentage = (data.value / total) * 100;
                  const cumulativePercent = chartData
                    .slice(0, idx)
                    .reduce((sum, d) => sum + (d.value / total) * 100, 0);
                  const radius = 30;
                  const circumference = 2 * Math.PI * radius;
                  const strokeDashoffset = circumference - (percentage / 100) * circumference;

                  return (
                    <circle
                      key={data.label}
                      cx="50"
                      cy="50"
                      r={radius}
                      fill="none"
                      stroke={data.color}
                      strokeWidth="8"
                      strokeDasharray={circumference}
                      strokeDashoffset={-((cumulativePercent / 100) * circumference)}
                      opacity="0.8"
                    />
                  );
                })}
              </svg>
              <div className="absolute inset-0 flex items-center justify-center">
                <div className="text-center">
                  <p className="text-3xl font-bold text-white">{stats.totalApplications}</p>
                  <p className="text-xs text-gray-400">total apps</p>
                </div>
              </div>
            </div>
          </div>
          <div className="mt-6 space-y-2">
            {chartData.filter(d => d.value > 0).map(data => (
              <div key={data.label} className="flex items-center gap-2">
                <div
                  className="w-3 h-3 rounded-full"
                  style={{ backgroundColor: data.color }}
                ></div>
                <span className="text-sm text-gray-300">{data.label}: {data.value}</span>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Insights */}
      <div className="glass p-8 rounded-xl">
        <h2 className="text-xl font-bold text-white mb-6">📊 Key Insights</h2>
        <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
          <div className="bg-dark-700 bg-opacity-50 p-4 rounded-lg border-l-4 border-blue-500">
            <p className="text-white font-semibold mb-1">Application Rate</p>
            <p className="text-gray-400">You've applied to {stats.totalApplications} positions. Aim for 5-10 per day for optimal results.</p>
          </div>

          <div className="bg-dark-700 bg-opacity-50 p-4 rounded-lg border-l-4 border-green-500">
            <p className="text-white font-semibold mb-1">Conversion Rate</p>
            <p className="text-gray-400">Your success rate is {stats.successRatePercent}%. Industry average is ~15-20%.</p>
          </div>

          <div className="bg-dark-700 bg-opacity-50 p-4 rounded-lg border-l-4 border-purple-500">
            <p className="text-white font-semibold mb-1">Next Steps</p>
            <p className="text-gray-400">You have {stats.interviews} upcoming interviews. Prepare well and practice answers!</p>
          </div>

          <div className="bg-dark-700 bg-opacity-50 p-4 rounded-lg border-l-4 border-yellow-500">
            <p className="text-white font-semibold mb-1">Recommendation</p>
            <p className="text-gray-400">Increase your applications and improve your resume to boost your success rate.</p>
          </div>
        </div>
      </div>
    </div>
  );
};

export default Analytics;
