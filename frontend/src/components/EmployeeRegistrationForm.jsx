import React, { useState } from 'react';
import API from '../api';
import { toast } from 'react-toastify';

const EmployeeRegistrationForm = ({ onSuccess }) => {
  const [formData, setFormData] = useState({
    name: '',
    email: '',
    department: '',
    skills: '',
    performanceScore: '',
    experience: ''
  });
  const [loading, setLoading] = useState(false);

  const handleChange = (e) => {
    setFormData({ ...formData, [e.target.name]: e.target.value });
  };

  const handleSubmit = async (e) => {
    e.preventDefault();
    setLoading(true);
    try {
      const payload = {
        ...formData,
        skills: formData.skills.split(',').map(s => s.trim()).filter(s => s),
        performanceScore: Number(formData.performanceScore),
        experience: Number(formData.experience)
      };

      await API.post('/employees', payload);
      toast.success('Employee added successfully!');
      setFormData({ name: '', email: '', department: '', skills: '', performanceScore: '', experience: '' });
      if (onSuccess) onSuccess();
    } catch (error) {
      toast.error(error.response?.data?.message || 'Failed to add employee');
    } finally {
      setLoading(false);
    }
  };

  return (
    <div className="card">
      <h2 style={{ marginBottom: '1.5rem', fontSize: '1.25rem' }}>Register New Employee</h2>
      <form onSubmit={handleSubmit} className="grid grid-2">
        <div className="input-group">
          <label>Full Name</label>
          <input type="text" name="name" className="input-control" value={formData.name} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Email Address</label>
          <input type="email" name="email" className="input-control" value={formData.email} onChange={handleChange} required />
        </div>
        <div className="input-group">
          <label>Department</label>
          <select name="department" className="input-control" value={formData.department} onChange={handleChange} required>
            <option value="">Select Department</option>
            <option value="Engineering">Engineering</option>
            <option value="Sales">Sales</option>
            <option value="Marketing">Marketing</option>
            <option value="HR">HR</option>
            <option value="Design">Design</option>
          </select>
        </div>
        <div className="input-group">
          <label>Skills (comma separated)</label>
          <input type="text" name="skills" className="input-control" value={formData.skills} onChange={handleChange} placeholder="React, Node.js, MongoDB" required />
        </div>
        <div className="input-group">
          <label>Performance Score (0-100)</label>
          <input type="number" name="performanceScore" className="input-control" value={formData.performanceScore} onChange={handleChange} min="0" max="100" required />
        </div>
        <div className="input-group">
          <label>Years of Experience</label>
          <input type="number" name="experience" className="input-control" value={formData.experience} onChange={handleChange} min="0" required />
        </div>
        <div style={{ gridColumn: '1 / -1', marginTop: '1rem' }}>
          <button type="submit" className="btn btn-primary" disabled={loading}>
            {loading ? 'Adding...' : 'Save Employee Details'}
          </button>
        </div>
      </form>
    </div>
  );
};

export default EmployeeRegistrationForm;
