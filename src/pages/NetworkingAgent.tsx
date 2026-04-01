import React, { useState } from 'react';
import { useAppStore } from '../store/appStore';
import { useTheme } from '../contexts/ThemeContext';
import { Share2, Copy, MessageSquare, Plus, X, TrendingUp, Heart, Send, MessageCircle } from 'lucide-react';

interface Template {
  id: string;
  type: 'linkedin' | 'referral' | 'followup';
  title: string;
  content: string;
  createdAt: Date;
}

const NetworkingAgent: React.FC = () => {
  const { showToastMessage } = useAppStore();
  const { isDark } = useTheme();
  const [templates, setTemplates] = useState<Template[]>([]);
  const [selectedType, setSelectedType] = useState<'linkedin' | 'referral' | 'followup'>('linkedin');
  const [recipientName, setRecipientName] = useState('');
  const [context, setContext] = useState('');
  const [generating, setGenerating] = useState(false);
  const [selectedTemplate, setSelectedTemplate] = useState<Template | null>(null);
  const [connections, setConnections] = useState<any[]>([
    { id: 1, name: 'Priya Sharma', role: 'Engineering Manager', company: 'Google', status: 'warm', daysAgo: 2, platform: 'LinkedIn' },
    { id: 2, name: 'Alex Chen', role: 'Senior Recruiter', company: 'Stripe', status: 'active', daysAgo: 1, platform: 'Email' },
    { id: 3, name: 'Rahul Verma', role: 'Tech Lead', company: 'Razorpay', status: 'new', daysAgo: 5, platform: 'Twitter/X' },
    { id: 4, name: 'Sarah Johnson', role: 'VP Engineering', company: 'Netflix', status: 'cold', daysAgo: 21, platform: 'LinkedIn' }
  ]);

  const templatePrompts = {
    linkedin: (name: string, context: string) => `Hi ${name}! ${context || 'I would love to connect with you and learn more about your journey in tech.'}`,
    referral: (name: string, context: string) => `Hi ${name}, I am interested in opportunities at your company. ${context || 'I believe my experience aligns well with your team.'}`,
    followup: (name: string, context: string) => `Hi ${name}, Thank you for our conversation! ${context || 'I am excited about the opportunity.'}`
  };

  const generateTemplate = () => {
    if (!recipientName.trim()) {
      showToastMessage('Please enter a name', 'error');
      return;
    }

    setGenerating(true);

    setTimeout(() => {
      const typeLabels = {
        linkedin: 'LinkedIn Connection Message',
        referral: 'Referral Request',
        followup: 'Follow-up Message'
      };

      const newTemplate: Template = {
        id: Date.now().toString(),
        type: selectedType,
        title: `${typeLabels[selectedType]} - ${recipientName}`,
        content: templatePrompts[selectedType](recipientName, context),
        createdAt: new Date()
      };

      setTemplates(prev => [newTemplate, ...prev]);
      setSelectedTemplate(newTemplate);
      setRecipientName('');
      setContext('');
      setGenerating(false);
      showToastMessage('Template generated!', 'success');
    }, 1000);
  };

  const copyToClipboard = (text: string) => {
    navigator.clipboard.writeText(text).then(() => {
      showToastMessage('Copied to clipboard!', 'success');
    });
  };

  const deleteTemplate = (id: string) => {
    setTemplates(templates.filter(t => t.id !== id));
    if (selectedTemplate?.id === id) {
      setSelectedTemplate(null);
    }
    showToastMessage('Template deleted!', 'success');
  };

  return (
    <div className={`p-8 max-w-7xl mx-auto transition-colors duration-300 ${isDark ? 'bg-dark-900' : 'bg-gray-50'}`}>
      <div className="mb-8">
        <h1 className={`text-3xl font-bold mb-2 ${isDark ? 'text-white' : 'text-gray-900'}`}>🤝 Networking Agent</h1>
        <p className={isDark ? 'text-gray-400' : 'text-gray-700'}>AI-powered relationship tracker to grow your professional network strategically.</p>
      </div>

      {/* Stats Cards - Enhanced Design */}
      <div className="grid grid-cols-1 md:grid-cols-4 gap-4 mb-8">
        <div className="glass p-6 rounded-xl border-l-4 border-orange-500 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className={isDark ? 'text-gray-400' : 'text-gray-700'}>Total Connections</p>
              <p className={`text-3xl font-bold ${isDark ? 'text-white' : 'text-gray-900'}`}>{connections.length}</p>
              <p className="text-xs text-green-400 mt-2">↑ 3 new this week</p>
            </div>
            <Heart size={24} className="text-orange-500 opacity-50" />
          </div>
        </div>
        <div className="glass p-6 rounded-xl border-l-4 border-green-500 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-2">Active Chats</p>
              <p className="text-3xl font-bold text-green-400">
                {connections.filter(c => c.status === 'active').length}
              </p>
              <p className="text-xs text-gray-500 mt-2">Ongoing conversations</p>
            </div>
            <MessageCircle size={24} className="text-green-500 opacity-50" />
          </div>
        </div>
        <div className="glass p-6 rounded-xl border-l-4 border-pink-500 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-2">Needs Follow-up</p>
              <p className="text-3xl font-bold text-pink-400">
                {connections.filter(c => c.status === 'cold').length}
              </p>
              <p className="text-xs text-pink-400 mt-2">Going cold — act now!</p>
            </div>
            <TrendingUp size={24} className="text-pink-500 opacity-50" />
          </div>
        </div>
        <div className="glass p-6 rounded-xl border-l-4 border-blue-500 hover:shadow-lg transition-all">
          <div className="flex items-start justify-between">
            <div>
              <p className="text-gray-400 text-sm mb-2">Referral Rate</p>
              <p className="text-3xl font-bold text-blue-400">33%</p>
              <p className="text-xs text-gray-500 mt-2">2 out of 6 referred you</p>
            </div>
            <Share2 size={24} className="text-blue-500 opacity-50" />
          </div>
        </div>
      </div>

      {/* Main 3-Column Layout with Better Separation */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8 mb-8">
        {/* Column 1: Your Network - Clean Card Design */}
        <div className="glass p-8 rounded-xl hover:shadow-xl transition-all h-fit">
          <div className="flex items-center gap-2 mb-6">
            <Heart size={22} className="text-pink-500" />
            <h2 className="text-xl font-bold text-white">Your Network</h2>
          </div>
          <div className="space-y-3 max-h-96 overflow-y-auto custom-scrollbar">
            {connections.length === 0 ? (
              <div className="text-center py-8">
                <Heart size={32} className="mx-auto text-gray-600 mb-2" />
                <p className="text-sm text-gray-400">No connections yet</p>
              </div>
            ) : (
              connections.map(contact => (
                <div 
                  key={contact.id} 
                  className="bg-dark-700 bg-opacity-50 p-4 rounded-lg hover:bg-opacity-80 transition-all border border-gray-700 hover:border-gray-600 cursor-pointer"
                >
                  <div className="mb-2">
                    <h3 className="font-semibold text-white text-sm leading-tight">{contact.name}</h3>
                    <p className="text-xs text-blue-400 mt-1">{contact.role}</p>
                    <p className="text-xs text-gray-500">{contact.company}</p>
                  </div>
                  <div className="flex items-center justify-between mt-3 pt-3 border-t border-gray-600">
                    <span className={`text-xs px-2 py-1 rounded font-semibold ${
                      contact.status === 'active' ? 'bg-green-500 bg-opacity-20 text-green-300' :
                      contact.status === 'warm' ? 'bg-yellow-500 bg-opacity-20 text-yellow-300' :
                      contact.status === 'new' ? 'bg-blue-500 bg-opacity-20 text-blue-300' :
                      'bg-gray-600 bg-opacity-20 text-gray-300'
                    }`}>
                      {contact.status === 'active' && '🟢 Active'}
                      {contact.status === 'warm' && '🟡 Warm'}
                      {contact.status === 'new' && '🆕 New'}
                      {contact.status === 'cold' && '🥶 Cold'}
                    </span>
                    <span className="text-xs text-gray-600">{contact.daysAgo}d</span>
                  </div>
                </div>
              ))
            )}
          </div>
        </div>

        {/* Column 2: Message Generator - Interactive Card */}
        <div className="glass p-8 rounded-xl hover:shadow-xl transition-all h-fit">
          <div className="flex items-center gap-2 mb-6">
            <Send size={22} className="text-blue-500" />
            <h2 className="text-xl font-bold text-white">Generate Message</h2>
          </div>
          
          <div className="space-y-4">
            {/* Message Type Selection */}
            <div>
              <label className="block text-sm font-semibold text-white mb-3">Type</label>
              <div className="grid grid-cols-1 gap-2">
                {(['linkedin', 'referral', 'followup'] as const).map(type => (
                  <button
                    key={type}
                    onClick={() => setSelectedType(type)}
                    className={`p-3 rounded-lg font-semibold transition-all text-sm border ${
                      selectedType === type
                        ? 'bg-gradient-to-r from-blue-500 to-purple-500 text-white border-blue-400'
                        : 'bg-dark-700 hover:bg-dark-600 text-gray-400 border-gray-700 hover:border-gray-600'
                    }`}
                  >
                    {type === 'linkedin' && '🔗 LinkedIn'}
                    {type === 'referral' && '🎯 Referral'}
                    {type === 'followup' && '📧 Follow-up'}
                  </button>
                ))}
              </div>
            </div>

            {/* Name Input */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Recipient Name *</label>
              <input
                type="text"
                value={recipientName}
                onChange={(e) => setRecipientName(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && generateTemplate()}
                placeholder="e.g., Sarah"
                className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
              />
            </div>

            {/* Context Input */}
            <div>
              <label className="block text-sm font-semibold text-white mb-2">Context (Optional)</label>
              <input
                type="text"
                value={context}
                onChange={(e) => setContext(e.target.value)}
                onKeyPress={(e) => e.key === 'Enter' && generateTemplate()}
                placeholder="e.g., Met at TechConf 2024"
                className="w-full bg-dark-700 border border-gray-600 rounded-lg px-4 py-2 text-white focus:outline-none focus:border-blue-500 text-sm"
              />
            </div>

            {/* Generate Button */}
            <button
              onClick={generateTemplate}
              disabled={generating || !recipientName.trim()}
              className="w-full bg-gradient-to-r from-blue-500 to-purple-500 hover:shadow-lg text-white px-6 py-3 rounded-lg font-semibold disabled:opacity-50 disabled:cursor-not-allowed transition-all flex items-center justify-center gap-2"
            >
              <Send size={18} />
              {generating ? 'Generating...' : 'Generate'}
            </button>
          </div>
        </div>

        {/* Column 3: AI Suggestions - Smart Card */}
        <div className="glass p-8 rounded-xl hover:shadow-xl transition-all h-fit">
          <div className="flex items-center gap-2 mb-6">
            <TrendingUp size={22} className="text-cyan-500" />
            <h2 className="text-xl font-bold text-white">AI Suggestions</h2>
          </div>
          <div className="space-y-3">
            {[
              { action: 'Follow up with Sarah Johnson', priority: 'HIGH', days: 3, icon: '📌' },
              { action: 'Connect with 2 new engineers at Stripe', priority: 'MEDIUM', days: 0, icon: '💼' },
              { action: 'Send thank-you to Priya Sharma', priority: 'HIGH', days: 0, icon: '🙏' },
              { action: 'Comment on Rahul post', priority: 'LOW', days: 2, icon: '💭' }
            ].map((suggestion, idx) => (
              <div 
                key={idx} 
                className={`p-4 rounded-lg border-l-4 transition-all hover:shadow-md ${
                  suggestion.priority === 'HIGH' 
                    ? 'bg-red-900 bg-opacity-20 border-red-500'
                    : suggestion.priority === 'MEDIUM'
                    ? 'bg-yellow-900 bg-opacity-20 border-yellow-500'
                    : 'bg-gray-700 bg-opacity-20 border-gray-600'
                }`}
              >
                <div className="flex items-start justify-between gap-2">
                  <div className="flex items-start gap-2 flex-1">
                    <span className="text-lg mt-0.5">{suggestion.icon}</span>
                    <div className="flex-1">
                      <p className="text-sm font-medium text-white leading-tight">{suggestion.action}</p>
                      <p className={`text-xs mt-1 ${
                        suggestion.days === 0 ? 'text-red-400 font-semibold' : 'text-gray-500'
                      }`}>
                        {suggestion.days === 0 ? '⚡ Do now' : `In ${suggestion.days} days`}
                      </p>
                    </div>
                  </div>
                  <span className={`text-xs font-bold px-2 py-1 rounded whitespace-nowrap ${
                    suggestion.priority === 'HIGH' ? 'bg-red-600 text-white' :
                    suggestion.priority === 'MEDIUM' ? 'bg-yellow-600 text-white' :
                    'bg-gray-600 text-gray-200'
                  }`}>
                    {suggestion.priority}
                  </span>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Templates Section - Below the 3 Columns */}
      <div className="grid grid-cols-1 lg:grid-cols-3 gap-8">
        {/* Templates List */}
        <div className="lg:col-span-1">
          <div className="glass p-8 rounded-xl">
            <h2 className="text-lg font-bold text-white mb-4 flex items-center gap-2">
              <MessageSquare size={20} /> Generated Templates
            </h2>
            {templates.length === 0 ? (
              <div className="text-center py-8">
                <MessageSquare size={32} className="mx-auto text-gray-600 mb-2" />
                <p className="text-sm text-gray-400">No templates yet</p>
                <p className="text-xs text-gray-500 mt-1">Create one above to get started</p>
              </div>
            ) : (
              <div className="space-y-2 max-h-80 overflow-y-auto">
                {templates.map(template => (
                  <button
                    key={template.id}
                    onClick={() => setSelectedTemplate(template)}
                    className={`w-full text-left p-4 rounded-lg transition-all border ${
                      selectedTemplate?.id === template.id
                        ? 'bg-blue-500 bg-opacity-20 border-blue-500'
                        : 'bg-dark-700 bg-opacity-50 border-gray-700 hover:border-gray-600 hover:bg-opacity-70'
                    }`}
                  >
                    <h3 className="font-semibold text-white text-sm truncate">{template.title}</h3>
                    <p className="text-xs text-gray-400 mt-1">
                      {template.createdAt.toLocaleDateString()}
                    </p>
                  </button>
                ))}
              </div>
            )}
          </div>
        </div>

        {/* Preview */}
        <div className="lg:col-span-2">
          {selectedTemplate ? (
            <div className="glass p-8 rounded-xl">
              <h2 className="text-2xl font-bold text-white mb-4">{selectedTemplate.title}</h2>
              
              <div className="bg-dark-700 bg-opacity-50 p-6 rounded-lg mb-6 border border-gray-700 max-h-40 overflow-y-auto">
                <p className="text-white leading-relaxed whitespace-pre-wrap text-sm">{selectedTemplate.content}</p>
              </div>

              <div className="space-y-3">
                <button
                  onClick={() => copyToClipboard(selectedTemplate.content)}
                  className="w-full bg-blue-500 hover:bg-blue-600 text-white px-6 py-3 rounded-lg font-semibold transition-all flex items-center justify-center gap-2"
                >
                  <Copy size={18} /> Copy to Clipboard
                </button>

                <button
                  onClick={() => deleteTemplate(selectedTemplate.id)}
                  className="w-full bg-red-500 bg-opacity-20 hover:bg-opacity-30 text-red-400 px-6 py-3 rounded-lg font-semibold transition-all"
                >
                  × Delete Template
                </button>
              </div>

              {/* Tips */}
              <div className="mt-6 pt-6 border-t border-gray-700">
                <p className="text-sm font-semibold text-white mb-3">💡 Networking Tips:</p>
                <ul className="text-xs text-gray-400 space-y-2">
                  <li>✓ Personalize before sending</li>
                  <li>✓ Keep it concise and genuine</li>
                  <li>✓ Follow up in 1-2 weeks if no response</li>
                  <li>✓ Always mention how you found them</li>
                  <li>✓ Offer value first, ask for help second</li>
                </ul>
              </div>
            </div>
          ) : (
            <div className="glass p-12 rounded-xl text-center flex items-center justify-center h-64">
              <div>
                <MessageCircle size={48} className="mx-auto text-gray-600 mb-4" />
                <p className="text-gray-400">Generate a message to preview it here</p>
              </div>
            </div>
          )}
        </div>
      </div>
    </div>
  );
};

export default NetworkingAgent;
