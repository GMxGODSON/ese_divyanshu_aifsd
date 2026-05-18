const axios = require('axios');
const Employee = require('../models/Employee');

// @desc    Generate AI Recommendation
// @route   POST /api/ai/recommend
// @access  Private
const generateRecommendation = async (req, res) => {
  try {
    const { employeeIds } = req.body; // Array of employee IDs to evaluate
    
    if (!employeeIds || employeeIds.length === 0) {
      return res.status(400).json({ message: 'Please provide employee IDs' });
    }

    // Fetch employee details from DB
    const employees = await Employee.find({ _id: { $in: employeeIds } });

    if (employees.length === 0) {
      return res.status(404).json({ message: 'No employees found' });
    }

    // Prepare data for the prompt
    const employeeData = employees.map(emp => ({
      name: emp.name,
      department: emp.department,
      skills: emp.skills.join(', '),
      performanceScore: emp.performanceScore,
      experienceYears: emp.experience
    }));

    const prompt = `You are an expert HR AI assistant. Review the following employee data and provide a brief, professional evaluation.
    For high performers (score > 80): Recommend them for promotion if they have enough experience.
    For low performers (score < 60): Provide improvement feedback and training suggestions.
    For employees with missing or few skills: Recommend skill enhancement.
    If multiple employees are provided, rank them based on their profile.
    
    Employee Data:
    ${JSON.stringify(employeeData, null, 2)}
    
    Return the output in a clean format, highlighting key points.`;

    const apiKey = process.env.OPENROUTER_API_KEY;
    
    if (!apiKey || apiKey === 'your_openrouter_api_key_here') {
       return res.status(500).json({ message: 'AI functionality is currently unavailable (API Key missing)'});
    }

    // Using OpenRouter / OpenAI compatible API
    const response = await axios.post(
      'https://openrouter.ai/api/v1/chat/completions',
      {
        model: 'openai/gpt-3.5-turbo', // Or any free model from OpenRouter like 'google/gemma-7b-it:free'
        messages: [{ role: 'user', content: prompt }]
      },
      {
        headers: {
          'Authorization': `Bearer ${apiKey}`,
          'HTTP-Referer': 'http://localhost:5000', 
          'Content-Type': 'application/json'
        }
      }
    );

    const aiFeedback = response.data.choices[0].message.content;

    res.json({ recommendations: aiFeedback });

  } catch (error) {
    console.error('AI Error:', error.response ? error.response.data : error.message);
    res.status(500).json({ message: 'Failed to generate AI recommendation' });
  }
};

module.exports = { generateRecommendation };
