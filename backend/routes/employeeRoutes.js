const express = require('express');
const router = express.Router();
const { addEmployee, getEmployees } = require('../controllers/employeeController');
const { protect } = require('../middleware/authMiddleware');

// Using protect middleware to secure routes
router.post('/', protect, addEmployee);
router.get('/', protect, getEmployees);
router.get('/search', protect, getEmployees); // Handled by same controller, checks req.query.department

module.exports = router;
