import React, { useState, useEffect } from 'react';
import API from '../api';
import { Search } from 'lucide-react';
import { toast } from 'react-toastify';

const EmployeeListPage = ({ refreshTrigger }) => {
  const [employees, setEmployees] = useState([]);
  const [loading, setLoading] = useState(true);
  const [searchTerm, setSearchTerm] = useState('');

  const fetchEmployees = async (dept = '') => {
    setLoading(true);
    try {
      const url = dept ? `/employees/search?department=${dept}` : '/employees';
      const res = await API.get(url);
      setEmployees(res.data);
    } catch (error) {
      toast.error('Failed to fetch employees');
    } finally {
      setLoading(false);
    }
  };

  useEffect(() => {
    fetchEmployees();
  }, [refreshTrigger]);

  const handleSearch = (e) => {
    e.preventDefault();
    fetchEmployees(searchTerm);
  };

  return (
    <div className="card">
      <div style={{ display: 'flex', justifyContent: 'space-between', alignItems: 'center', marginBottom: '1.5rem', flexWrap: 'wrap', gap: '1rem' }}>
        <h2 style={{ fontSize: '1.25rem' }}>Employee Directory</h2>
        
        <form onSubmit={handleSearch} style={{ display: 'flex', gap: '0.5rem' }}>
          <div style={{ position: 'relative' }}>
            <Search size={18} style={{ position: 'absolute', left: '10px', top: '50%', transform: 'translateY(-50%)', color: 'var(--text-muted)' }} />
            <input 
              type="text" 
              className="input-control" 
              style={{ paddingLeft: '2.5rem', minWidth: '250px' }}
              placeholder="Search by department..."
              value={searchTerm}
              onChange={(e) => setSearchTerm(e.target.value)}
            />
          </div>
          <button type="submit" className="btn btn-secondary">Filter</button>
          {searchTerm && (
             <button type="button" className="btn" onClick={() => { setSearchTerm(''); fetchEmployees(''); }}>Clear</button>
          )}
        </form>
      </div>

      {loading ? (
        <div style={{ textAlign: 'center', padding: '2rem' }}>Loading employees...</div>
      ) : employees.length === 0 ? (
        <div style={{ textAlign: 'center', padding: '2rem', color: 'var(--text-muted)' }}>No employees found.</div>
      ) : (
        <div className="table-container">
          <table>
            <thead>
              <tr>
                <th>Name</th>
                <th>Department</th>
                <th>Performance</th>
                <th>Experience</th>
                <th>Skills</th>
              </tr>
            </thead>
            <tbody>
              {employees.map(emp => (
                <tr key={emp._id}>
                  <td style={{ fontWeight: '500' }}>
                    {emp.name}
                    <div style={{ fontSize: '0.8rem', color: 'var(--text-muted)' }}>{emp.email}</div>
                  </td>
                  <td>
                    <span className="badge">{emp.department}</span>
                  </td>
                  <td>
                    <div style={{ display: 'flex', alignItems: 'center', gap: '0.5rem' }}>
                      <div style={{ width: '60px', height: '6px', background: '#E5E7EB', borderRadius: '3px', overflow: 'hidden' }}>
                        <div style={{ height: '100%', background: emp.performanceScore >= 80 ? 'var(--secondary)' : emp.performanceScore >= 50 ? '#F59E0B' : 'var(--danger)', width: `${emp.performanceScore}%` }}></div>
                      </div>
                      <span style={{ fontSize: '0.85rem', fontWeight: '500' }}>{emp.performanceScore}/100</span>
                    </div>
                  </td>
                  <td>{emp.experience} yrs</td>
                  <td>
                    <div style={{ display: 'flex', gap: '0.25rem', flexWrap: 'wrap', maxWidth: '200px' }}>
                      {emp.skills.slice(0, 3).map((skill, i) => (
                        <span key={i} style={{ background: '#F3F4F6', padding: '0.1rem 0.4rem', borderRadius: '4px', fontSize: '0.75rem', color: 'var(--text-muted)' }}>{skill}</span>
                      ))}
                      {emp.skills.length > 3 && <span style={{ fontSize: '0.75rem', color: 'var(--text-muted)' }}>+{emp.skills.length - 3}</span>}
                    </div>
                  </td>
                </tr>
              ))}
            </tbody>
          </table>
        </div>
      )}
    </div>
  );
};

export default EmployeeListPage;
