const Employee = require('../models/Employee');

// @desc    Add new employee
// @route   POST /api/employees
// @access  Private
const addEmployee = async (req, res) => {
  try {
    const { name, email, department, skills, performanceScore, experience } = req.body;

    const employeeExists = await Employee.findOne({ email });
    if (employeeExists) {
      return res.status(400).json({ message: 'Employee with this email already exists' });
    }

    if (performanceScore === undefined || performanceScore === null) {
      return res.status(400).json({ message: 'Performance score is required' });
    }

    const employee = await Employee.create({
      name,
      email,
      department,
      skills,
      performanceScore,
      experience,
    });

    res.status(201).json(employee);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

// @desc    Get all employees or search
// @route   GET /api/employees
// @route   GET /api/employees/search?department=Development
// @access  Private
const getEmployees = async (req, res) => {
  try {
    const { department } = req.query;
    let query = {};
    
    if (department) {
      // Case insensitive search
      query.department = { $regex: department, $options: 'i' };
    }

    // Sort by performance score descending
    const employees = await Employee.find(query).sort({ performanceScore: -1 });
    res.json(employees);
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

module.exports = { addEmployee, getEmployees };
