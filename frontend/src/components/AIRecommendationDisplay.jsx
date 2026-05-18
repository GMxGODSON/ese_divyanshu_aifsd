import React, { useState, useEffect } from 'react';
import API from '../api';
import { toast } from 'react-toastify';
import { Sparkles, Loader } from 'lucide-react';

const AIRecommendationDisplay = () => {
  const [employees, setEmployees] = useState([]);
  const [selectedIds, setSelectedIds] = useState([]);
  const [aiFeedback, setAiFeedback] = useState('');
  const [loading, setLoading] = useState(false);
  const [fetchingEmp, setFetchingEmp] = useState(true);

  useEffect(() => {
    const fetchEmps = async () => {
      try {
        const res = await API.get('/employees');
        setEmployees(res.data);
      } catch (err) {
        toast.error('Failed to load employees for AI analysis');
      } finally {
        setFetchingEmp(false);
      }
    };
    fetchEmps();
  }, []);

  const handleSelect = (id) => {
    setSelectedIds(prev => 
      prev.includes(id) ? prev.filter(e => e !== id) : [...prev, id]
    );
  };

  const handleGenerate = async () => {
    if (selectedIds.length === 0) {
      toast.warn('Please select at least one employee');
      return;
    }
    setLoading(true);
    setAiFeedback('');
    try {
      const res = await API.post('/ai/recommend', { employeeIds: selectedIds });
      setAiFeedback(res.data.recommendations);
    } catch (error) {
      toast.error(error.response?.data?.message || 'AI generation failed');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="grid grid-2">
      {/* Left side: Selection */}
      <div className="card">
        <h3 style={{ marginBottom: '1rem', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          Select Employees for Analysis
        </h3>
        <p style={{ fontSize: '0.9rem', color: 'var(--text-muted)', marginBottom: '1rem' }}>
          Select one or multiple employees to generate AI-powered insights, promotion recommendations, and training feedback.
        </p>
        
        {fetchingEmp ? (
          <p>Loading...</p>
        ) : (
          <div style={{ maxHeight: '400px', overflowY: 'auto', border: '1px solid var(--border)', borderRadius: '8px' }}>
            {employees.map(emp => (
              <div 
                key={emp._id} 
                style={{ 
                  display: 'flex', alignItems: 'center', padding: '1rem', borderBottom: '1px solid var(--border)',
                  background: selectedIds.includes(emp._id) ? '#EEF2FF' : 'transparent',
                  cursor: 'pointer'
                }}
                onClick={() => handleSelect(emp._id)}
              >
                <input 
                  type="checkbox" 
                  checked={selectedIds.includes(emp._id)} 
                  onChange={() => {}} 
                  style={{ marginRight: '1rem', width: '1.2rem', height: '1.2rem' }}
                />
                <div>
                  <div style={{ fontWeight: '500' }}>{emp.name}</div>
                  <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{emp.department} | Score: {emp.performanceScore}</div>
                </div>
              </div>
            ))}
          </div>
        )}

        <button 
          onClick={handleGenerate} 
          className="btn btn-primary" 
          style={{ width: '100%', marginTop: '1.5rem', display: 'flex', gap: '0.5rem' }}
          disabled={loading || selectedIds.length === 0}
        >
          {loading ? <Loader className="animate-spin" size={18} /> : <Sparkles size={18} />}
          {loading ? 'Generating Insights...' : 'Generate AI Report'}
        </button>
      </div>

      {/* Right side: AI Output */}
      <div className="card" style={{ background: 'linear-gradient(to bottom, #FAFAFA, white)' }}>
        <h3 style={{ marginBottom: '1rem', color: 'var(--primary)', display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
          <Sparkles size={20} /> AI Recommendations
        </h3>
        
        <div style={{ minHeight: '300px', padding: '1.5rem', background: 'white', borderRadius: '8px', border: '1px solid var(--border)', whiteSpace: 'pre-wrap', lineHeight: '1.6', fontSize: '0.95rem' }}>
          {loading ? (
            <div style={{ display: 'flex', flexDirection: 'column', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)' }}>
              <Loader size={32} style={{ animation: 'spin 1s linear infinite', marginBottom: '1rem', color: 'var(--primary)' }} />
              Analyzing employee data...
            </div>
          ) : aiFeedback ? (
            aiFeedback
          ) : (
            <div style={{ display: 'flex', alignItems: 'center', justifyContent: 'center', height: '100%', color: 'var(--text-muted)', fontStyle: 'italic' }}>
              Results will appear here. Select employees and click generate.
            </div>
          )}
        </div>
      </div>

      <style jsx>{`
        @keyframes spin {
          0% { transform: rotate(0deg); }
          100% { transform: rotate(360deg); }
        }
        .animate-spin { animation: spin 1s linear infinite; }
      `}</style>
    </div>
  );
};

export default AIRecommendationDisplay;
