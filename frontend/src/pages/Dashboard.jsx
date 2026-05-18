import React, { useContext, useState } from 'react';
import { AuthContext } from '../context/AuthContext';
import { LogOut, Users, PlusCircle, LayoutDashboard, BrainCircuit } from 'lucide-react';
import EmployeeRegistrationForm from '../components/EmployeeRegistrationForm';
import EmployeeListPage from '../components/EmployeeListPage';
import AIRecommendationDisplay from '../components/AIRecommendationDisplay';

const Dashboard = () => {
  const { user, logout } = useContext(AuthContext);
  const [activeTab, setActiveTab] = useState('list');
  const [refreshTrigger, setRefreshTrigger] = useState(0);

  const triggerRefresh = () => setRefreshTrigger(prev => prev + 1);

  return (
    <div>
      {/* Header */}
      <header style={{ background: 'white', borderBottom: '1px solid var(--border)', padding: '1rem 2rem' }}>
        <div style={{ maxWidth: '1200px', margin: '0 auto', display: 'flex', justifyContent: 'space-between', alignItems: 'center' }}>
          <div style={{ display: 'flex', alignItems: 'center', gap: '0.75rem' }}>
            <div style={{ background: 'var(--primary)', color: 'white', padding: '0.5rem', borderRadius: '8px' }}>
              <LayoutDashboard size={24} />
            </div>
            <h1 style={{ fontSize: '1.25rem', fontWeight: '700', margin: 0 }}>HR Analytics Hub</h1>
          </div>
          
          <div style={{ display: 'flex', alignItems: 'center', gap: '1.5rem' }}>
            <span style={{ fontWeight: '500', color: 'var(--text-muted)' }}>Welcome, {user?.name}</span>
            <button onClick={logout} className="btn" style={{ background: '#FEE2E2', color: 'var(--danger)', display: 'flex', gap: '0.5rem', padding: '0.5rem 1rem' }}>
              <LogOut size={18} /> Logout
            </button>
          </div>
        </div>
      </header>

      {/* Main Content */}
      <main className="container">
        {/* Navigation Tabs */}
        <div style={{ display: 'flex', gap: '1rem', marginBottom: '2rem', borderBottom: '1px solid var(--border)', paddingBottom: '1rem' }}>
          <button 
            className={`btn ${activeTab === 'list' ? 'btn-primary' : ''}`} 
            style={{ background: activeTab === 'list' ? '' : 'white', color: activeTab === 'list' ? '' : 'var(--text-main)', border: activeTab === 'list' ? '' : '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}
            onClick={() => setActiveTab('list')}
          >
            <Users size={18} /> Directory
          </button>
          <button 
            className={`btn ${activeTab === 'add' ? 'btn-primary' : ''}`}
            style={{ background: activeTab === 'add' ? '' : 'white', color: activeTab === 'add' ? '' : 'var(--text-main)', border: activeTab === 'add' ? '' : '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}
            onClick={() => setActiveTab('add')}
          >
            <PlusCircle size={18} /> Add Employee
          </button>
          <button 
            className={`btn ${activeTab === 'ai' ? 'btn-primary' : ''}`}
            style={{ background: activeTab === 'ai' ? '' : 'white', color: activeTab === 'ai' ? '' : 'var(--text-main)', border: activeTab === 'ai' ? '' : '1px solid var(--border)', display: 'flex', gap: '0.5rem' }}
            onClick={() => setActiveTab('ai')}
          >
            <BrainCircuit size={18} /> AI Insights
          </button>
        </div>

        {/* Tab Content */}
        <div>
          {activeTab === 'list' && <EmployeeListPage refreshTrigger={refreshTrigger} />}
          {activeTab === 'add' && <EmployeeRegistrationForm onSuccess={() => { triggerRefresh(); setActiveTab('list'); }} />}
          {activeTab === 'ai' && <AIRecommendationDisplay />}
        </div>
      </main>
    </div>
  );
};

export default Dashboard;
