import React, { useState, useEffect, useRef } from 'react';
import { Send, Mail, TrendingUp, FileText, Check, X, ChevronDown, Search, Filter, Plus, Trash2, Edit, Download, Upload, Eye, MessageSquare, BarChart3, Settings, Users, Package, DollarSign, Calendar, Clock, Star, AlertCircle, CheckCircle, XCircle, Loader, Menu } from 'lucide-react';

// Mock API calls - Replace with real backend
const mockAPI = {
  async parseRFP(text) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      id: Date.now(),
      title: text.split('\n')[0] || 'Untitled RFP',
      description: text,
      items: [
        { name: 'Laptops', quantity: 20, specifications: 'Intel i7, 16GB RAM, 512GB SSD' }
      ],
      budget: '₹25,00,000',
      deadline: new Date(Date.now() + 14 * 24 * 60 * 60 * 1000).toISOString(),
      status: 'draft',
      createdAt: new Date().toISOString()
    };
  },
  
  async sendEmail(rfpId, vendors) {
    await new Promise(resolve => setTimeout(resolve, 1000));
    return { success: true, sent: vendors.length };
  },
  
  async parseVendorEmail(emailContent) {
    await new Promise(resolve => setTimeout(resolve, 1500));
    return {
      vendorName: 'Tech Solutions Inc',
      totalPrice: Math.floor(Math.random() * 500000 + 1500000),
      deliveryDate: new Date(Date.now() + 7 * 24 * 60 * 60 * 1000).toISOString(),
      terms: '30 days payment, 1 year warranty',
      items: [
        { name: 'Laptop', unitPrice: 95000, quantity: 20 }
      ],
      confidence: 0.95
    };
  },
  
  async getAIRecommendation(proposals) {
    await new Promise(resolve => setTimeout(resolve, 2000));
    return {
      recommended: proposals[0]?.id,
      reasoning: 'Best value for money with fastest delivery time and excellent warranty terms.',
      scores: proposals.map((p, i) => ({
        id: p.id,
        score: 95 - i * 10,
        breakdown: {
          price: 90 - i * 10,
          delivery: 95 - i * 5,
          terms: 90 - i * 8,
          reputation: 85 - i * 7
        }
      }))
    };
  }
};

const App = () => {
  const [currentView, setCurrentView] = useState('dashboard');
  const [rfps, setRfps] = useState([]);
  const [vendors, setVendors] = useState([
    { id: 1, name: 'Tech Solutions Inc', email: 'sales@techsolutions.com', rating: 4.5, deals: 23 },
    { id: 2, name: 'Global Supplies Ltd', email: 'contact@globalsupplies.com', rating: 4.2, deals: 18 },
    { id: 3, name: 'Prime Vendors', email: 'info@primevendors.com', rating: 4.8, deals: 31 },
    { id: 4, name: 'Enterprise Hub', email: 'sales@enterprisehub.com', rating: 4.0, deals: 15 },
    { id: 5, name: 'Smart Procurement Co', email: 'team@smartprocurement.com', rating: 4.6, deals: 27 }
  ]);
  const [proposals, setProposals] = useState([]);
  const [selectedRFP, setSelectedRFP] = useState(null);
  const [notification, setNotification] = useState(null);
  const [unreadEmails, setUnreadEmails] = useState(3);
  const [showSettings, setShowSettings] = useState(false);
  const [showNotifications, setShowNotifications] = useState(false);

  const showNotification = (message, type = 'success') => {
    setNotification({ message, type });
    setTimeout(() => setNotification(null), 4000);
  };

  return (
    <div className="min-h-screen bg-gradient-to-br from-slate-50 via-blue-50 to-indigo-50">
      {/* Notification Toast */}
      {notification && (
        <div className={`fixed top-4 right-4 z-50 px-6 py-4 rounded-xl shadow-2xl transform transition-all duration-300 ${
          notification.type === 'success' ? 'bg-gradient-to-r from-green-500 to-emerald-600' : 
          notification.type === 'error' ? 'bg-gradient-to-r from-red-500 to-rose-600' : 
          'bg-gradient-to-r from-blue-500 to-indigo-600'
        } text-white flex items-center gap-3`}>
          {notification.type === 'success' && <CheckCircle className="w-5 h-5" />}
          {notification.type === 'error' && <XCircle className="w-5 h-5" />}
          {notification.type === 'info' && <AlertCircle className="w-5 h-5" />}
          <span className="font-medium">{notification.message}</span>
        </div>
      )}

      {/* Settings Modal */}
      {showSettings && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Settings</h3>
              <button
                onClick={() => setShowSettings(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-4">
              <div className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">Notifications</h4>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Email notifications</span>
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                </label>
              </div>
              <div className="p-4 bg-gray-50 rounded-xl">
                <h4 className="font-semibold text-gray-900 mb-2">AI Settings</h4>
                <label className="flex items-center justify-between">
                  <span className="text-sm text-gray-600">Auto-parse emails</span>
                  <input type="checkbox" className="w-4 h-4" defaultChecked />
                </label>
              </div>
              <button
                onClick={() => setShowSettings(false)}
                className="w-full px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-semibold"
              >
                Save Settings
              </button>
            </div>
          </div>
        </div>
      )}

      {/* Email Notifications Panel */}
      {showNotifications && (
        <div className="fixed inset-0 bg-black bg-opacity-50 z-50 flex items-center justify-center p-4">
          <div className="bg-white rounded-2xl shadow-2xl max-w-md w-full p-6">
            <div className="flex items-center justify-between mb-6">
              <h3 className="text-2xl font-bold text-gray-900">Notifications</h3>
              <button
                onClick={() => setShowNotifications(false)}
                className="p-2 hover:bg-gray-100 rounded-lg transition-colors"
              >
                <X className="w-5 h-5" />
              </button>
            </div>
            <div className="space-y-3">
              <div className="p-4 bg-blue-50 rounded-xl border-l-4 border-blue-600">
                <div className="flex items-start gap-3">
                  <Mail className="w-5 h-5 text-blue-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">New proposal received</p>
                    <p className="text-sm text-gray-600">Tech Solutions Inc sent a proposal</p>
                    <p className="text-xs text-gray-500 mt-1">2 hours ago</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-green-50 rounded-xl border-l-4 border-green-600">
                <div className="flex items-start gap-3">
                  <CheckCircle className="w-5 h-5 text-green-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">RFP sent successfully</p>
                    <p className="text-sm text-gray-600">Sent to 5 vendors</p>
                    <p className="text-xs text-gray-500 mt-1">5 hours ago</p>
                  </div>
                </div>
              </div>
              <div className="p-4 bg-purple-50 rounded-xl border-l-4 border-purple-600">
                <div className="flex items-start gap-3">
                  <TrendingUp className="w-5 h-5 text-purple-600 mt-0.5" />
                  <div>
                    <p className="font-semibold text-gray-900">AI Analysis complete</p>
                    <p className="text-sm text-gray-600">Recommended vendor identified</p>
                    <p className="text-xs text-gray-500 mt-1">1 day ago</p>
                  </div>
                </div>
              </div>
            </div>
            <button
              onClick={() => {
                setUnreadEmails(0);
                setShowNotifications(false);
              }}
              className="w-full mt-4 px-6 py-3 bg-gray-100 text-gray-700 rounded-xl hover:bg-gray-200 transition-all duration-200 font-semibold"
            >
              Mark all as read
            </button>
          </div>
        </div>
      )}

      {/* Sidebar */}
      <Sidebar currentView={currentView} setCurrentView={setCurrentView} />

      {/* Main Content */}
      <div className="ml-0 lg:ml-64 min-h-screen">
        <Header 
          unreadEmails={unreadEmails}
          setShowSettings={setShowSettings}
          setShowNotifications={setShowNotifications}
          currentView={currentView}
          setCurrentView={setCurrentView}
        />
        
        <main className="p-4 md:p-8 max-w-7xl mx-auto">
          {currentView === 'dashboard' && <Dashboard rfps={rfps} proposals={proposals} />}
          {currentView === 'rfp-builder' && <RFPBuilder rfps={rfps} setRfps={setRfps} showNotification={showNotification} setCurrentView={setCurrentView} />}
          {currentView === 'email-dispatch' && <EmailDispatch rfps={rfps} vendors={vendors} showNotification={showNotification} />}
          {currentView === 'email-parser' && <EmailParser proposals={proposals} setProposals={setProposals} showNotification={showNotification} />}
          {currentView === 'comparison' && <ComparisonView proposals={proposals} showNotification={showNotification} />}
          {currentView === 'vendors' && <VendorManagement vendors={vendors} setVendors={setVendors} showNotification={showNotification} />}
        </main>
      </div>
    </div>
  );
};

const Sidebar = ({ currentView, setCurrentView }) => {
  const [isOpen, setIsOpen] = useState(false);

  const menuItems = [
    { id: 'dashboard', icon: BarChart3, label: 'Dashboard', color: 'text-blue-600' },
    { id: 'rfp-builder', icon: MessageSquare, label: 'AI RFP Builder', color: 'text-purple-600' },
    { id: 'email-dispatch', icon: Mail, label: 'Email Dispatch', color: 'text-green-600' },
    { id: 'email-parser', icon: Upload, label: 'Email Parser', color: 'text-orange-600' },
    { id: 'comparison', icon: TrendingUp, label: 'Smart Dashboard', color: 'text-pink-600' },
    { id: 'vendors', icon: Users, label: 'Vendors', color: 'text-indigo-600' }
  ];

  return (
    <>

      {/* Overlay */}
      {isOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsOpen(false)}
        />
      )}

      {/* Sidebar */}
      <aside className={`fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 shadow-xl z-40 transform transition-transform duration-300 ${
        isOpen ? 'translate-x-0' : '-translate-x-full'
      } lg:translate-x-0`}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ProcureAI
              </h1>
              <p className="text-xs text-gray-500">Smart Procurement</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {menuItems.map(item => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                currentView === item.id
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className={`w-5 h-5 ${currentView === item.id ? item.color : ''}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                JD
              </div>
              <div>
                <p className="font-semibold text-sm">John Doe</p>
                <p className="text-xs text-gray-500">Procurement Manager</p>
              </div>
            </div>
          </div>
        </div>
      </aside>
    </>
  );
};

const Header = ({ unreadEmails, setShowSettings, setShowNotifications, currentView, setCurrentView }) => {
  const [isSidebarOpen, setIsSidebarOpen] = useState(false);

  return (
    <>
      {/* Mobile Sidebar Overlay */}
      {isSidebarOpen && (
        <div 
          className="lg:hidden fixed inset-0 bg-black bg-opacity-50 z-30"
          onClick={() => setIsSidebarOpen(false)}
        />
      )}

      {/* Mobile Sidebar */}
      <aside className={`lg:hidden fixed top-0 left-0 h-full w-64 bg-white border-r border-gray-200 shadow-xl z-40 transform transition-transform duration-300 ${
        isSidebarOpen ? 'translate-x-0' : '-translate-x-full'
      }`}>
        <div className="p-6 border-b border-gray-200">
          <div className="flex items-center gap-3">
            <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-xl flex items-center justify-center">
              <Package className="w-6 h-6 text-white" />
            </div>
            <div>
              <h1 className="text-xl font-bold bg-gradient-to-r from-blue-600 to-indigo-600 bg-clip-text text-transparent">
                ProcureAI
              </h1>
              <p className="text-xs text-gray-500">Smart Procurement</p>
            </div>
          </div>
        </div>

        <nav className="p-4 space-y-2">
          {[
            { id: 'dashboard', icon: BarChart3, label: 'Dashboard', color: 'text-blue-600' },
            { id: 'rfp-builder', icon: MessageSquare, label: 'AI RFP Builder', color: 'text-purple-600' },
            { id: 'email-dispatch', icon: Mail, label: 'Email Dispatch', color: 'text-green-600' },
            { id: 'email-parser', icon: Upload, label: 'Email Parser', color: 'text-orange-600' },
            { id: 'comparison', icon: TrendingUp, label: 'Smart Dashboard', color: 'text-pink-600' },
            { id: 'vendors', icon: Users, label: 'Vendors', color: 'text-indigo-600' }
          ].map(item => (
            <button
              key={item.id}
              onClick={() => {
                setCurrentView(item.id);
                setIsSidebarOpen(false);
              }}
              className={`w-full flex items-center gap-3 px-4 py-3 rounded-xl transition-all duration-200 ${
                currentView === item.id
                  ? 'bg-gradient-to-r from-blue-50 to-indigo-50 text-blue-600 shadow-sm'
                  : 'text-gray-600 hover:bg-gray-50'
              }`}
            >
              <item.icon className={`w-5 h-5 ${currentView === item.id ? item.color : ''}`} />
              <span className="font-medium">{item.label}</span>
            </button>
          ))}
        </nav>

        <div className="absolute bottom-0 left-0 right-0 p-4 border-t border-gray-200">
          <div className="bg-gradient-to-br from-blue-50 to-indigo-50 p-4 rounded-xl">
            <div className="flex items-center gap-3 mb-2">
              <div className="w-10 h-10 bg-gradient-to-br from-blue-600 to-indigo-600 rounded-full flex items-center justify-center text-white font-bold">
                JD
              </div>
              <div>
                <p className="font-semibold text-sm">John Doe</p>
                <p className="text-xs text-gray-500">Procurement Manager</p>
              </div>
            </div>
          </div>
        </div>
      </aside>

      <header className="bg-white border-b border-gray-200 shadow-sm sticky top-0 z-20">
        <div className="px-4 md:px-8 py-4 flex items-center gap-4">
          {/* Menu Icon - Left-most position (3 lines icon for sidebar toggle) */}
          <button 
            onClick={() => setIsSidebarOpen(!isSidebarOpen)}
            className="flex-shrink-0 lg:hidden p-2 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <Menu className="w-6 h-6 text-gray-700" />
          </button>
        
        {/* Search Bar */}
        <div className="flex-1 max-w-xl">
          <div className="relative">
            <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
            <input
              type="text"
              placeholder="Search RFPs, vendors, proposals..."
              className="w-full pl-10 pr-4 py-2 border border-gray-200 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
            />
          </div>
        </div>
        
        {/* Action Buttons */}
        <div className="flex items-center gap-2 md:gap-4">
          <button 
            onClick={() => setShowNotifications(true)}
            className="relative p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <Mail className="w-5 h-5" />
            {unreadEmails > 0 && (
              <span className="absolute top-0 right-0 w-5 h-5 bg-red-500 rounded-full text-white text-xs flex items-center justify-center font-bold">
                {unreadEmails}
              </span>
            )}
          </button>
          <button 
            onClick={() => setShowSettings(true)}
            className="p-2 text-gray-600 hover:bg-gray-100 rounded-xl transition-colors"
          >
            <Settings className="w-5 h-5" />
          </button>
        </div>
      </div>
    </header>
    </>
  );
};

const Dashboard = ({ rfps, proposals }) => {
  const stats = [
    { label: 'Active RFPs', value: rfps.filter(r => r.status === 'sent').length, icon: FileText, color: 'from-blue-500 to-blue-600', change: '+12%' },
    { label: 'Proposals Received', value: proposals.length, icon: Mail, color: 'from-green-500 to-green-600', change: '+8%' },
    { label: 'Total Savings', value: '₹37.8L', icon: DollarSign, color: 'from-purple-500 to-purple-600', change: '+23%' },
    { label: 'Avg Response Time', value: '2.3 days', icon: Clock, color: 'from-orange-500 to-orange-600', change: '-15%' }
  ];

  return (
    <div className="space-y-8">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Dashboard Overview</h2>
        <p className="text-gray-600">Monitor your procurement activities and performance metrics</p>
      </div>

      {/* Stats Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-4 gap-6">
        {stats.map((stat, idx) => (
          <div key={idx} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow duration-300">
            <div className="flex items-start justify-between mb-4">
              <div className={`w-12 h-12 bg-gradient-to-br ${stat.color} rounded-xl flex items-center justify-center`}>
                <stat.icon className="w-6 h-6 text-white" />
              </div>
              <span className={`text-sm font-semibold px-2 py-1 rounded-lg ${
                stat.change.startsWith('+') ? 'bg-green-100 text-green-700' : 'bg-red-100 text-red-700'
              }`}>
                {stat.change}
              </span>
            </div>
            <p className="text-gray-600 text-sm mb-1">{stat.label}</p>
            <p className="text-3xl font-bold text-gray-900">{stat.value}</p>
          </div>
        ))}
      </div>

      {/* Recent Activity */}
      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Recent RFPs
          </h3>
          <div className="space-y-3">
            {rfps.slice(0, 5).map((rfp, idx) => (
              <div key={idx} className="flex items-center justify-between p-3 hover:bg-gray-50 rounded-xl transition-colors">
                <div className="flex-1">
                  <p className="font-semibold text-gray-900">{rfp.title}</p>
                  <p className="text-sm text-gray-500">{new Date(rfp.createdAt).toLocaleDateString()}</p>
                </div>
                <span className={`px-3 py-1 rounded-full text-xs font-semibold ${
                  rfp.status === 'sent' ? 'bg-green-100 text-green-700' :
                  rfp.status === 'draft' ? 'bg-gray-100 text-gray-700' :
                  'bg-blue-100 text-blue-700'
                }`}>
                  {rfp.status}
                </span>
              </div>
            ))}
            {rfps.length === 0 && (
              <p className="text-center text-gray-500 py-8">No RFPs created yet</p>
            )}
          </div>
        </div>

        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <TrendingUp className="w-5 h-5 text-green-600" />
            Top Vendors
          </h3>
          <div className="space-y-3">
            {[
              { name: 'Tech Solutions Inc', score: 95, deals: 23 },
              { name: 'Prime Vendors', score: 92, deals: 31 },
              { name: 'Smart Procurement Co', score: 88, deals: 27 },
              { name: 'Global Supplies Ltd', score: 85, deals: 18 },
              { name: 'Enterprise Hub', score: 82, deals: 15 }
            ].map((vendor, idx) => (
              <div key={idx} className="flex items-center gap-4">
                <div className="flex-1">
                  <div className="flex items-center justify-between mb-1">
                    <p className="font-semibold text-gray-900">{vendor.name}</p>
                    <span className="text-sm font-semibold text-blue-600">{vendor.score}</span>
                  </div>
                  <div className="flex items-center gap-2">
                    <div className="flex-1 bg-gray-200 rounded-full h-2">
                      <div 
                        className="bg-gradient-to-r from-blue-500 to-indigo-600 h-2 rounded-full transition-all duration-500"
                        style={{ width: `${vendor.score}%` }}
                      />
                    </div>
                    <span className="text-xs text-gray-500">{vendor.deals} deals</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>
    </div>
  );
};

const RFPBuilder = ({ rfps, setRfps, showNotification, setCurrentView }) => {
  const [messages, setMessages] = useState([
    { role: 'assistant', content: 'Hey there! I\'m here to help you create your RFP quickly. Just tell me what you need - like "We need 20 laptops with i7 processor, 16GB RAM for our dev team" and I\'ll structure everything for you.' }
  ]);
  const [input, setInput] = useState('');
  const [isProcessing, setIsProcessing] = useState(false);
  const [generatedRFP, setGeneratedRFP] = useState(null);
  const messagesEndRef = useRef(null);

  const scrollToBottom = () => {
    messagesEndRef.current?.scrollIntoView({ behavior: 'smooth' });
  };

  useEffect(scrollToBottom, [messages]);

  const handleSend = async () => {
    if (!input.trim() || isProcessing) return;

    const userMessage = { role: 'user', content: input };
    setMessages(prev => [...prev, userMessage]);
    setInput('');
    setIsProcessing(true);

    try {
      const rfpData = await mockAPI.parseRFP(input);
      setGeneratedRFP(rfpData);
      
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: `Great! I've analyzed your request and created an RFP structure. Here's what I understood:\n\n📋 **Title:** ${rfpData.title}\n💰 **Budget:** ${rfpData.budget}\n📅 **Deadline:** ${new Date(rfpData.deadline).toLocaleDateString()}\n\n**Items:**\n${rfpData.items.map(item => `• ${item.quantity}x ${item.name} - ${item.specifications}`).join('\n')}\n\nWould you like to save this RFP or make any changes?`
      }]);
    } catch (error) {
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: 'I encountered an error processing your request. Please try again with more details.'
      }]);
    } finally {
      setIsProcessing(false);
    }
  };

  const handleSaveRFP = () => {
    if (generatedRFP) {
      setRfps(prev => [...prev, generatedRFP]);
      showNotification('RFP saved successfully!', 'success');
      setMessages(prev => [...prev, {
        role: 'assistant',
        content: '✅ Done! Your RFP is saved. Head over to Email Dispatch to send it to vendors.'
      }]);
      setGeneratedRFP(null);
    }
  };

  const suggestions = [
    "Need 20 laptops with i7 processor for office",
    "Looking for ergonomic chairs for 50 employees",
    "Want cloud hosting for 1 year",
    "Need office furniture package for new branch"
  ];

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">AI RFP Builder</h2>
        <p className="text-gray-600">Describe your procurement needs and let AI structure your RFP</p>
      </div>

      <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
        {/* Chat Area */}
        <div className="h-96 md:h-[500px] overflow-y-auto p-6 space-y-4 bg-gradient-to-br from-gray-50 to-blue-50">
          {messages.map((msg, idx) => (
            <div key={idx} className={`flex ${msg.role === 'user' ? 'justify-end' : 'justify-start'}`}>
              <div className={`max-w-xs md:max-w-md lg:max-w-lg px-4 py-3 rounded-2xl shadow-md ${
                msg.role === 'user'
                  ? 'bg-gradient-to-r from-blue-600 to-indigo-600 text-white'
                  : 'bg-white text-gray-800'
              }`}>
                <p className="text-sm whitespace-pre-wrap">{msg.content}</p>
              </div>
            </div>
          ))}
          {isProcessing && (
            <div className="flex justify-start">
              <div className="bg-white px-4 py-3 rounded-2xl shadow-md">
                <Loader className="w-5 h-5 animate-spin text-blue-600" />
              </div>
            </div>
          )}
          <div ref={messagesEndRef} />
        </div>

        {/* Quick Suggestions */}
        {messages.length === 1 && (
          <div className="px-6 py-4 border-t border-gray-200 bg-white">
            <p className="text-sm text-gray-600 mb-3 font-medium">Quick suggestions:</p>
            <div className="flex flex-wrap gap-2">
              {suggestions.map((suggestion, idx) => (
                <button
                  key={idx}
                  onClick={() => setInput(suggestion)}
                  className="px-3 py-2 bg-blue-50 text-blue-700 rounded-lg text-sm hover:bg-blue-100 transition-colors"
                >
                  {suggestion}
                </button>
              ))}
            </div>
          </div>
        )}

        {/* Input Area */}
        <div className="p-4 border-t border-gray-200 bg-white">
          <div className="flex gap-3">
            <input
              type="text"
              value={input}
              onChange={(e) => setInput(e.target.value)}
              onKeyPress={(e) => e.key === 'Enter' && handleSend()}
              placeholder="Tell me what you need to buy..."
              className="flex-1 px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 focus:border-transparent"
              disabled={isProcessing}
            />
            <button
              onClick={handleSend}
              disabled={isProcessing || !input.trim()}
              className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2"
            >
              <Send className="w-5 h-5" />
              <span className="hidden sm:inline">Send</span>
            </button>
          </div>
        </div>

        {/* Action Buttons */}
        {generatedRFP && (
          <div className="p-4 border-t border-gray-200 bg-blue-50 flex gap-3">
            <button
              onClick={handleSaveRFP}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
            >
              <Check className="w-5 h-5" />
              Save RFP
            </button>
            <button
              onClick={() => setGeneratedRFP(null)}
              className="flex-1 px-6 py-3 bg-white border-2 border-gray-300 text-gray-700 rounded-xl hover:bg-gray-50 transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
            >
              <X className="w-5 h-5" />
              Discard
            </button>
          </div>
        )}
      </div>

      {/* Created RFPs List */}
      {rfps.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Your RFPs</h3>
          <div className="space-y-3">
            {rfps.map((rfp) => (
              <div key={rfp.id} className="flex items-center justify-between p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                <div className="flex-1">
                  <h4 className="font-semibold text-gray-900">{rfp.title}</h4>
                  <div className="flex flex-wrap items-center gap-4 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(rfp.createdAt).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {rfp.budget}
                    </span>
                    <span className={`px-2 py-1 rounded-full text-xs font-semibold ${
                      rfp.status === 'sent' ? 'bg-green-100 text-green-700' : 'bg-gray-100 text-gray-700'
                    }`}>
                      {rfp.status}
                    </span>
                  </div>
                </div>
                <button 
                  onClick={() => setCurrentView('email-dispatch')}
                  className="ml-4 px-4 py-2 bg-blue-600 text-white rounded-lg hover:bg-blue-700 transition-colors flex items-center gap-2"
                >
                  <Mail className="w-4 h-4" />
                  Send
                </button>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const EmailDispatch = ({ rfps, vendors, showNotification }) => {
  const [selectedRFP, setSelectedRFP] = useState(null);
  const [selectedVendors, setSelectedVendors] = useState([]);
  const [isSending, setIsSending] = useState(false);
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVendors = vendors.filter(v => 
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleSend = async () => {
    if (!selectedRFP || selectedVendors.length === 0) {
      showNotification('Please select an RFP and at least one vendor', 'error');
      return;
    }

    setIsSending(true);
    try {
      await mockAPI.sendEmail(selectedRFP.id, selectedVendors);
      showNotification(`RFP sent to ${selectedVendors.length} vendors successfully!`, 'success');
      setSelectedVendors([]);
    } catch (error) {
      showNotification('Failed to send emails', 'error');
    } finally {
      setIsSending(false);
    }
  };

  const toggleVendor = (vendorId) => {
    setSelectedVendors(prev =>
      prev.includes(vendorId)
        ? prev.filter(id => id !== vendorId)
        : [...prev, vendorId]
    );
  };

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">Email Dispatch</h2>
        <p className="text-gray-600">Send your RFPs to selected vendors</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* RFP Selection */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <FileText className="w-5 h-5 text-blue-600" />
            Select RFP
          </h3>
          
          {rfps.length === 0 ? (
            <div className="text-center py-12 text-gray-500">
              <FileText className="w-16 h-16 mx-auto mb-4 text-gray-300" />
              <p>No RFPs available</p>
              <p className="text-sm mt-2">Create an RFP first using the AI RFP Builder</p>
            </div>
          ) : (
            <div className="space-y-3 max-h-96 overflow-y-auto">
              {rfps.map((rfp) => (
                <div
                  key={rfp.id}
                  onClick={() => setSelectedRFP(rfp)}
                  className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                    selectedRFP?.id === rfp.id
                      ? 'border-blue-600 bg-blue-50'
                      : 'border-gray-200 hover:border-blue-300'
                  }`}
                >
                  <h4 className="font-semibold text-gray-900">{rfp.title}</h4>
                  <div className="flex flex-wrap gap-3 mt-2 text-sm text-gray-500">
                    <span className="flex items-center gap-1">
                      <Calendar className="w-4 h-4" />
                      {new Date(rfp.createdAt).toLocaleDateString()}
                    </span>
                    <span className="flex items-center gap-1">
                      <DollarSign className="w-4 h-4" />
                      {rfp.budget}
                    </span>
                  </div>
                  {selectedRFP?.id === rfp.id && (
                    <div className="mt-3 flex items-center gap-2 text-blue-600 text-sm font-semibold">
                      <Check className="w-4 h-4" />
                      Selected
                    </div>
                  )}
                </div>
              ))}
            </div>
          )}
        </div>

        {/* Vendor Selection */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Users className="w-5 h-5 text-green-600" />
              Select Vendors
            </h3>
            <span className="text-sm text-gray-500">
              {selectedVendors.length} selected
            </span>
          </div>

          <div className="mb-4">
            <div className="relative">
              <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
              <input
                type="text"
                value={searchTerm}
                onChange={(e) => setSearchTerm(e.target.value)}
                placeholder="Search vendors..."
                className="w-full pl-10 pr-4 py-2 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>

          <div className="space-y-3 max-h-96 overflow-y-auto">
            {filteredVendors.map((vendor) => (
              <div
                key={vendor.id}
                onClick={() => toggleVendor(vendor.id)}
                className={`p-4 border-2 rounded-xl cursor-pointer transition-all ${
                  selectedVendors.includes(vendor.id)
                    ? 'border-green-600 bg-green-50'
                    : 'border-gray-200 hover:border-green-300'
                }`}
              >
                <div className="flex items-start justify-between">
                  <div className="flex-1">
                    <h4 className="font-semibold text-gray-900">{vendor.name}</h4>
                    <p className="text-sm text-gray-500 mt-1">{vendor.email}</p>
                    <div className="flex items-center gap-3 mt-2">
                      <div className="flex items-center gap-1">
                        <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                        <span className="text-sm text-gray-600">{vendor.rating}</span>
                      </div>
                      <span className="text-sm text-gray-500">{vendor.deals} deals</span>
                    </div>
                  </div>
                  {selectedVendors.includes(vendor.id) && (
                    <div className="ml-3 w-6 h-6 bg-green-600 rounded-full flex items-center justify-center">
                      <Check className="w-4 h-4 text-white" />
                    </div>
                  )}
                </div>
              </div>
            ))}
          </div>
        </div>
      </div>

      {/* Send Button */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="flex flex-col sm:flex-row items-center justify-between gap-4">
          <div>
            <p className="text-sm text-gray-600">
              {selectedRFP ? `Ready to send: ${selectedRFP.title}` : 'Select an RFP to continue'}
            </p>
            <p className="text-xs text-gray-500 mt-1">
              {selectedVendors.length} vendor{selectedVendors.length !== 1 ? 's' : ''} selected
            </p>
          </div>
          <button
            onClick={handleSend}
            disabled={!selectedRFP || selectedVendors.length === 0 || isSending}
            className="w-full sm:w-auto px-8 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold"
          >
            {isSending ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Sending...
              </>
            ) : (
              <>
                <Mail className="w-5 h-5" />
                Send RFP to Vendors
              </>
            )}
          </button>
        </div>
      </div>
    </div>
  );
};

const EmailParser = ({ proposals, setProposals, showNotification }) => {
  const [emailContent, setEmailContent] = useState('');
  const [isParsing, setIsParsing] = useState(false);
  const [parsedData, setParsedData] = useState(null);

  const handleParse = async () => {
    if (!emailContent.trim()) {
      showNotification('Please paste email content', 'error');
      return;
    }

    setIsParsing(true);
    try {
      const data = await mockAPI.parseVendorEmail(emailContent);
      setParsedData(data);
      showNotification('Email parsed successfully!', 'success');
    } catch (error) {
      showNotification('Failed to parse email', 'error');
    } finally {
      setIsParsing(false);
    }
  };

  const handleSave = () => {
    if (parsedData) {
      const proposal = {
        id: Date.now(),
        ...parsedData,
        receivedAt: new Date().toISOString()
      };
      setProposals(prev => [...prev, proposal]);
      showNotification('Proposal saved successfully!', 'success');
      setEmailContent('');
      setParsedData(null);
    }
  };

  const sampleEmail = `From: sales@techsolutions.com
Subject: Re: RFP - Laptop Purchase

Hi Team,

Thanks for the RFP. Here's our quote:

Product: Dell Latitude 5420 Laptops
Quantity: 20 units
Unit Price: ₹95,000
Total: ₹19,00,000

Specs:
- Intel i7-1185G7
- 16GB DDR4 RAM
- 512GB NVMe SSD
- 14" FHD Display

Delivery: 7-10 business days
Payment: Net 30
Warranty: 3 years onsite

Regards,
Tech Solutions Inc.`;

  return (
    <div className="space-y-6">
      <div>
        <h2 className="text-3xl font-bold text-gray-900 mb-2">AI Email Parser</h2>
        <p className="text-gray-600">Parse vendor responses automatically with AI</p>
      </div>

      <div className="grid grid-cols-1 lg:grid-cols-2 gap-6">
        {/* Email Input */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <div className="flex items-center justify-between mb-4">
            <h3 className="text-xl font-bold text-gray-900 flex items-center gap-2">
              <Upload className="w-5 h-5 text-orange-600" />
              Paste Email Content
            </h3>
            <button
              onClick={() => setEmailContent(sampleEmail)}
              className="text-sm text-blue-600 hover:text-blue-700 font-medium"
            >
              Use Sample
            </button>
          </div>

          <textarea
            value={emailContent}
            onChange={(e) => setEmailContent(e.target.value)}
            placeholder="Paste vendor's email here..."
            className="w-full h-64 p-4 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500 resize-none font-mono text-sm"
          />

          <button
            onClick={handleParse}
            disabled={!emailContent.trim() || isParsing}
            className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-orange-600 to-red-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center justify-center gap-2 font-semibold"
          >
            {isParsing ? (
              <>
                <Loader className="w-5 h-5 animate-spin" />
                Parsing with AI...
              </>
            ) : (
              <>
                <Eye className="w-5 h-5" />
                Parse with AI
              </>
            )}
          </button>
        </div>

        {/* Parsed Data */}
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4 flex items-center gap-2">
            <CheckCircle className="w-5 h-5 text-green-600" />
            Extracted Data
          </h3>

          {!parsedData ? (
            <div className="h-64 flex items-center justify-center text-gray-400">
              <div className="text-center">
                <FileText className="w-16 h-16 mx-auto mb-4" />
                <p>Parsed data will appear here</p>
              </div>
            </div>
          ) : (
            <div className="space-y-4">
              <div className="p-4 bg-gradient-to-br from-green-50 to-emerald-50 rounded-xl border border-green-200">
                <div className="flex items-center justify-between mb-2">
                  <span className="text-sm font-semibold text-gray-600">Confidence Score</span>
                  <span className="text-lg font-bold text-green-600">{Math.round(parsedData.confidence * 100)}%</span>
                </div>
                <div className="w-full bg-green-200 rounded-full h-2">
                  <div 
                    className="bg-gradient-to-r from-green-500 to-emerald-600 h-2 rounded-full transition-all duration-500"
                    style={{ width: `${parsedData.confidence * 100}%` }}
                  />
                </div>
              </div>

              <div className="space-y-3">
                <InfoRow label="Vendor" value={parsedData.vendorName} icon={Users} />
                <InfoRow label="Total Price" value={`${parsedData.totalPrice.toLocaleString()}`} icon={DollarSign} />
                <InfoRow label="Delivery Date" value={new Date(parsedData.deliveryDate).toLocaleDateString()} icon={Calendar} />
                <InfoRow label="Terms" value={parsedData.terms} icon={FileText} />
              </div>

              {parsedData.items && parsedData.items.length > 0 && (
                <div className="mt-4">
                  <h4 className="font-semibold text-gray-900 mb-2">Items</h4>
                  <div className="space-y-2">
                    {parsedData.items.map((item, idx) => (
                      <div key={idx} className="p-3 bg-gray-50 rounded-lg">
                        <div className="flex justify-between items-start">
                          <span className="font-medium text-gray-900">{item.name}</span>
                          <span className="text-sm text-gray-600">${item.unitPrice} × {item.quantity}</span>
                        </div>
                      </div>
                    ))}
                  </div>
                </div>
              )}

              <button
                onClick={handleSave}
                className="w-full mt-4 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center justify-center gap-2 font-semibold"
              >
                <Check className="w-5 h-5" />
                Save Proposal
              </button>
            </div>
          )}
        </div>
      </div>

      {/* Saved Proposals */}
      {proposals.length > 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Saved Proposals</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-4">
            {proposals.map((proposal) => (
              <div key={proposal.id} className="p-4 border border-gray-200 rounded-xl hover:shadow-md transition-shadow">
                <div className="flex items-start justify-between mb-3">
                  <h4 className="font-semibold text-gray-900">{proposal.vendorName}</h4>
                  <span className="px-2 py-1 bg-green-100 text-green-700 rounded-lg text-xs font-semibold">
                    {Math.round(proposal.confidence * 100)}%
                  </span>
                </div>
                <div className="space-y-2 text-sm">
                  <div className="flex justify-between">
                    <span className="text-gray-600">Price:</span>
                    <span className="font-semibold text-gray-900">₹{(proposal.totalPrice / 100000).toFixed(2)}L</span>
                  </div>
                  <div className="flex justify-between">
                    <span className="text-gray-600">Delivery:</span>
                    <span className="text-gray-900">{new Date(proposal.deliveryDate).toLocaleDateString()}</span>
                  </div>
                </div>
              </div>
            ))}
          </div>
        </div>
      )}
    </div>
  );
};

const InfoRow = ({ label, value, icon: Icon }) => (
  <div className="flex items-center justify-between p-3 bg-gray-50 rounded-lg">
    <div className="flex items-center gap-2 text-gray-600">
      <Icon className="w-4 h-4" />
      <span className="text-sm font-medium">{label}</span>
    </div>
    <span className="text-sm font-semibold text-gray-900">{value}</span>
  </div>
);

const ComparisonView = ({ proposals, showNotification }) => {
  const [recommendation, setRecommendation] = useState(null);
  const [isAnalyzing, setIsAnalyzing] = useState(false);

  const analyzeProposals = async () => {
    if (proposals.length === 0) {
      showNotification('No proposals to analyze', 'error');
      return;
    }

    setIsAnalyzing(true);
    try {
      const result = await mockAPI.getAIRecommendation(proposals);
      setRecommendation(result);
      showNotification('Analysis complete!', 'success');
    } catch (error) {
      showNotification('Failed to analyze proposals', 'error');
    } finally {
      setIsAnalyzing(false);
    }
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Smart Dashboard</h2>
          <p className="text-gray-600">AI-powered comparison and vendor recommendations</p>
        </div>
        <button
          onClick={analyzeProposals}
          disabled={proposals.length === 0 || isAnalyzing}
          className="px-6 py-3 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 disabled:opacity-50 disabled:cursor-not-allowed flex items-center gap-2 font-semibold"
        >
          {isAnalyzing ? (
            <>
              <Loader className="w-5 h-5 animate-spin" />
              Analyzing...
            </>
          ) : (
            <>
              <TrendingUp className="w-5 h-5" />
              AI Analysis
            </>
          )}
        </button>
      </div>

      {proposals.length === 0 ? (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <BarChart3 className="w-20 h-20 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Proposals Yet</h3>
          <p className="text-gray-600">Parse vendor emails to start comparing offers</p>
        </div>
      ) : (
        <>
          {/* AI Recommendation */}
          {recommendation && (
            <div className="bg-gradient-to-br from-purple-600 to-pink-600 rounded-2xl shadow-xl p-6 text-white">
              <div className="flex items-start gap-4">
                <div className="w-12 h-12 bg-white bg-opacity-20 rounded-xl flex items-center justify-center flex-shrink-0">
                  <Star className="w-6 h-6 text-white" />
                </div>
                <div className="flex-1">
                  <h3 className="text-xl font-bold mb-2">Our Recommendation</h3>
                  <p className="text-white text-opacity-90 mb-4">{recommendation.reasoning}</p>
                  <div className="flex items-center gap-2">
                    <span className="px-4 py-2 bg-white bg-opacity-20 rounded-lg font-semibold">
                      Recommended: {proposals.find(p => p.id === recommendation.recommended)?.vendorName}
                    </span>
                  </div>
                </div>
              </div>
            </div>
          )}

          {/* Proposals Grid */}
          <div className="grid grid-cols-1 lg:grid-cols-2 xl:grid-cols-3 gap-6">
            {proposals.map((proposal) => {
              const score = recommendation?.scores.find(s => s.id === proposal.id);
              const isRecommended = recommendation?.recommended === proposal.id;

              return (
                <div
                  key={proposal.id}
                  className={`bg-white rounded-2xl shadow-lg p-6 transition-all duration-300 ${
                    isRecommended ? 'ring-4 ring-purple-600 transform scale-105' : 'hover:shadow-xl'
                  }`}
                >
                  {isRecommended && (
                    <div className="mb-4 px-3 py-2 bg-gradient-to-r from-purple-600 to-pink-600 text-white rounded-lg text-sm font-bold flex items-center gap-2">
                      <Star className="w-4 h-4 fill-white" />
                      Top Pick
                    </div>
                  )}

                  <div className="flex items-start justify-between mb-4">
                    <div>
                      <h3 className="text-lg font-bold text-gray-900">{proposal.vendorName}</h3>
                      <p className="text-sm text-gray-500 mt-1">
                        Received {new Date(proposal.receivedAt).toLocaleDateString()}
                      </p>
                    </div>
                    {score && (
                      <div className="text-right">
                        <div className="text-2xl font-bold text-purple-600">{score.score}</div>
                        <div className="text-xs text-gray-500">AI Score</div>
                      </div>
                    )}
                  </div>

                  <div className="space-y-3 mb-4">
                    <div className="p-3 bg-green-50 rounded-lg">
                      <span className="text-sm text-gray-600 flex items-center gap-2 mb-1">
                        <DollarSign className="w-4 h-4" />
                        Total Price
                      </span>
                      <p className="text-lg font-bold text-green-700">₹{(proposal.totalPrice / 100000).toFixed(2)}L</p>
                    </div>

                    <div className="flex items-center justify-between p-3 bg-blue-50 rounded-lg">
                      <span className="text-sm text-gray-600 flex items-center gap-2">
                        <Calendar className="w-4 h-4" />
                        Delivery
                      </span>
                      <span className="font-semibold text-blue-700">
                        {new Date(proposal.deliveryDate).toLocaleDateString('en-IN')}
                      </span>
                    </div>

                    <div className="p-3 bg-gray-50 rounded-lg">
                      <span className="text-sm text-gray-600 flex items-center gap-2 mb-1">
                        <FileText className="w-4 h-4" />
                        Terms
                      </span>
                      <p className="text-sm text-gray-900">{proposal.terms}</p>
                    </div>
                  </div>

                  {score && (
                    <div className="space-y-2">
                      <h4 className="text-sm font-semibold text-gray-700 mb-2">Detailed Scores</h4>
                      {Object.entries(score.breakdown).map(([key, value]) => (
                        <div key={key} className="flex items-center gap-2">
                          <span className="text-xs text-gray-600 capitalize w-20">{key}:</span>
                          <div className="flex-1 bg-gray-200 rounded-full h-2">
                            <div
                              className="bg-gradient-to-r from-purple-500 to-pink-500 h-2 rounded-full transition-all duration-500"
                              style={{ width: `${value}%` }}
                            />
                          </div>
                          <span className="text-xs font-semibold text-gray-700 w-8">{value}</span>
                        </div>
                      ))}
                    </div>
                  )}
                </div>
              );
            })}
          </div>

          {/* Comparison Table */}
          <div className="bg-white rounded-2xl shadow-lg overflow-hidden">
            <div className="p-6 border-b border-gray-200">
              <h3 className="text-xl font-bold text-gray-900">Side-by-Side Comparison</h3>
            </div>
            <div className="overflow-x-auto">
              <table className="w-full">
                <thead className="bg-gray-50">
                  <tr>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Vendor
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Price
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Delivery
                    </th>
                    <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                      Terms
                    </th>
                    {recommendation && (
                      <th className="px-6 py-3 text-left text-xs font-semibold text-gray-600 uppercase tracking-wider">
                        AI Score
                      </th>
                    )}
                  </tr>
                </thead>
                <tbody className="divide-y divide-gray-200">
                  {proposals.map((proposal) => {
                    const score = recommendation?.scores.find(s => s.id === proposal.id);
                    const isRecommended = recommendation?.recommended === proposal.id;

                    return (
                      <tr key={proposal.id} className={isRecommended ? 'bg-purple-50' : 'hover:bg-gray-50'}>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <div className="flex items-center gap-2">
                            <span className="font-medium text-gray-900">{proposal.vendorName}</span>
                            {isRecommended && (
                              <Star className="w-4 h-4 text-purple-600 fill-purple-600" />
                            )}
                          </div>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap">
                          <span className="font-semibold text-gray-900">
                            ₹{(proposal.totalPrice / 100000).toFixed(2)}L
                          </span>
                        </td>
                        <td className="px-6 py-4 whitespace-nowrap text-sm text-gray-600">
                          {new Date(proposal.deliveryDate).toLocaleDateString('en-IN')}
                        </td>
                        <td className="px-6 py-4 text-sm text-gray-600 max-w-xs truncate">
                          {proposal.terms}
                        </td>
                        {recommendation && (
                          <td className="px-6 py-4 whitespace-nowrap">
                            <span className="px-3 py-1 bg-purple-100 text-purple-700 rounded-lg font-bold text-sm">
                              {score?.score}
                            </span>
                          </td>
                        )}
                      </tr>
                    );
                  })}
                </tbody>
              </table>
            </div>
          </div>
        </>
      )}
    </div>
  );
};

const VendorManagement = ({ vendors, setVendors, showNotification }) => {
  const [isAdding, setIsAdding] = useState(false);
  const [newVendor, setNewVendor] = useState({ name: '', email: '', rating: 4.0 });
  const [searchTerm, setSearchTerm] = useState('');

  const filteredVendors = vendors.filter(v =>
    v.name.toLowerCase().includes(searchTerm.toLowerCase()) ||
    v.email.toLowerCase().includes(searchTerm.toLowerCase())
  );

  const handleAdd = () => {
    if (!newVendor.name || !newVendor.email) {
      showNotification('Name and email are required!', 'error');
      return;
    }

    const vendor = {
      id: Date.now(),
      ...newVendor,
      deals: 0
    };

    setVendors(prev => [...prev, vendor]);
    showNotification('Vendor added!', 'success');
    setNewVendor({ name: '', email: '', rating: 4.0 });
    setIsAdding(false);
  };

  const handleDelete = (id) => {
    setVendors(prev => prev.filter(v => v.id !== id));
    showNotification('Vendor removed', 'success');
  };

  return (
    <div className="space-y-6">
      <div className="flex flex-col sm:flex-row items-start sm:items-center justify-between gap-4">
        <div>
          <h2 className="text-3xl font-bold text-gray-900 mb-2">Vendor Management</h2>
          <p className="text-gray-600">Manage your vendor database</p>
        </div>
        <button
          onClick={() => setIsAdding(!isAdding)}
          className="px-6 py-3 bg-gradient-to-r from-blue-600 to-indigo-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 flex items-center gap-2 font-semibold"
        >
          <Plus className="w-5 h-5" />
          Add Vendor
        </button>
      </div>

      {/* Add Vendor Form */}
      {isAdding && (
        <div className="bg-white rounded-2xl shadow-lg p-6">
          <h3 className="text-xl font-bold text-gray-900 mb-4">Add New Vendor</h3>
          <div className="grid grid-cols-1 md:grid-cols-2 gap-4">
            <input
              type="text"
              placeholder="Vendor Name"
              value={newVendor.name}
              onChange={(e) => setNewVendor(prev => ({ ...prev, name: e.target.value }))}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <input
              type="email"
              placeholder="Email Address"
              value={newVendor.email}
              onChange={(e) => setNewVendor(prev => ({ ...prev, email: e.target.value }))}
              className="px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
            />
            <div>
              <label className="block text-sm text-gray-600 mb-2">Initial Rating</label>
              <input
                type="number"
                min="1"
                max="5"
                step="0.1"
                value={newVendor.rating}
                onChange={(e) => setNewVendor(prev => ({ ...prev, rating: parseFloat(e.target.value) }))}
                className="w-full px-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
              />
            </div>
          </div>
          <div className="flex gap-3 mt-4">
            <button
              onClick={handleAdd}
              className="flex-1 px-6 py-3 bg-gradient-to-r from-green-600 to-emerald-600 text-white rounded-xl hover:shadow-lg transition-all duration-200 font-semibold"
            >
              Add Vendor
            </button>
            <button
              onClick={() => setIsAdding(false)}
              className="flex-1 px-6 py-3 bg-gray-200 text-gray-700 rounded-xl hover:bg-gray-300 transition-all duration-200 font-semibold"
            >
              Cancel
            </button>
          </div>
        </div>
      )}

      {/* Search */}
      <div className="bg-white rounded-2xl shadow-lg p-6">
        <div className="relative">
          <Search className="absolute left-3 top-1/2 transform -translate-y-1/2 w-5 h-5 text-gray-400" />
          <input
            type="text"
            value={searchTerm}
            onChange={(e) => setSearchTerm(e.target.value)}
            placeholder="Search vendors by name or email..."
            className="w-full pl-10 pr-4 py-3 border border-gray-300 rounded-xl focus:outline-none focus:ring-2 focus:ring-blue-500"
          />
        </div>
      </div>

      {/* Vendors Grid */}
      <div className="grid grid-cols-1 md:grid-cols-2 lg:grid-cols-3 gap-6">
        {filteredVendors.map((vendor) => (
          <div key={vendor.id} className="bg-white rounded-2xl shadow-lg p-6 hover:shadow-xl transition-shadow">
            <div className="flex items-start justify-between mb-4">
              <div className="flex-1">
                <h3 className="text-lg font-bold text-gray-900 mb-1">{vendor.name}</h3>
                <p className="text-sm text-gray-500">{vendor.email}</p>
              </div>
              <button
                onClick={() => handleDelete(vendor.id)}
                className="p-2 text-red-600 hover:bg-red-50 rounded-lg transition-colors"
              >
                <Trash2 className="w-5 h-5" />
              </button>
            </div>

            <div className="space-y-3">
              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Rating</span>
                <div className="flex items-center gap-1">
                  <Star className="w-4 h-4 text-yellow-500 fill-yellow-500" />
                  <span className="font-semibold text-gray-900">{vendor.rating.toFixed(1)}</span>
                </div>
              </div>

              <div className="flex items-center justify-between">
                <span className="text-sm text-gray-600">Deals Completed</span>
                <span className="font-semibold text-gray-900">{vendor.deals}</span>
              </div>

              <div className="pt-3 border-t border-gray-200">
                <div className="flex gap-2">
                  <button className="flex-1 px-4 py-2 bg-blue-50 text-blue-700 rounded-lg hover:bg-blue-100 transition-colors text-sm font-medium">
                    <Edit className="w-4 h-4 inline mr-1" />
                    Edit
                  </button>
                  <button className="flex-1 px-4 py-2 bg-green-50 text-green-700 rounded-lg hover:bg-green-100 transition-colors text-sm font-medium">
                    <Mail className="w-4 h-4 inline mr-1" />
                    Contact
                  </button>
                </div>
              </div>
            </div>
          </div>
        ))}
      </div>

      {filteredVendors.length === 0 && (
        <div className="bg-white rounded-2xl shadow-lg p-12 text-center">
          <Users className="w-20 h-20 mx-auto mb-4 text-gray-300" />
          <h3 className="text-xl font-bold text-gray-900 mb-2">No Vendors Found</h3>
          <p className="text-gray-600">
            {searchTerm ? 'Try a different search term' : 'Add your first vendor to get started'}
          </p>
        </div>
      )}
    </div>
  );
};

export default App;