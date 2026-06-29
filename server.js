require('dotenv').config();
const express = require('express');
const mongoose = require('mongoose');
const path = require('path');
const fs = require('fs');

// Load models
const Question = require('./models/Question');
const LearningTopic = require('./models/LearningTopic');

const app = express();
const PORT = process.env.PORT || 3000;
const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://127.0.0.1:27017/python_interview_prep';

// Middleware
app.use(express.json());
app.use(express.urlencoded({ extended: true }));
app.use(express.static(path.join(__dirname, 'public')));

// Template Engine
app.set('view engine', 'ejs');
app.set('views', path.join(__dirname, 'views'));

// Fallback Data Loader
let fallbackData = { questions: [], learningTopics: [] };
const fallbackPath = path.join(__dirname, 'data', 'fallback.json');
if (fs.existsSync(fallbackPath)) {
  try {
    fallbackData = JSON.parse(fs.readFileSync(fallbackPath, 'utf8'));
    console.log('Successfully loaded offline fallback dataset.');
  } catch (err) {
    console.error('Error parsing fallback data file:', err);
  }
}

// Connect to MongoDB
let isDbConnected = false;
mongoose.connect(MONGODB_URI, {
  serverSelectionTimeoutMS: 3000 // Timeout quickly if no local DB
})
  .then(() => {
    isDbConnected = true;
    console.log(`Successfully connected to MongoDB at ${MONGODB_URI}`);
  })
  .catch(err => {
    console.error('MongoDB database connection failed. Falling back to local offline JSON dataset.');
    console.error(`Connection Error details: ${err.message}`);
  });

// Helper to verify connection state
const isConnected = () => {
  return mongoose.connection.readyState === 1 && isDbConnected;
};

// --- Page Routes ---

// @route   GET /
// @desc    Dashboard homepage displaying quick stats
app.get('/', async (req, res) => {
  try {
    let stats = {};
    
    if (isConnected()) {
      const totalQuestions = await Question.countDocuments();
      const easyCount = await Question.countDocuments({ difficulty: 'Easy' });
      const mediumCount = await Question.countDocuments({ difficulty: 'Medium' });
      const hardCount = await Question.countDocuments({ difficulty: 'Hard' });
      const totalTopics = await LearningTopic.countDocuments();
      stats = { totalQuestions, easyCount, mediumCount, hardCount, totalTopics };
    } else {
      const q = fallbackData.questions || [];
      stats = {
        totalQuestions: q.length,
        easyCount: q.filter(item => item.difficulty === 'Easy').length,
        mediumCount: q.filter(item => item.difficulty === 'Medium').length,
        hardCount: q.filter(item => item.difficulty === 'Hard').length,
        totalTopics: (fallbackData.learningTopics || []).length
      };
    }

    res.render('index', {
      title: 'Dashboard',
      activePage: 'home',
      stats
    });
  } catch (error) {
    console.error('Error fetching dashboard stats:', error);
    res.status(500).send('Internal Server Error');
  }
});

// @route   GET /questions
// @desc    Interview Questions page, filterable by difficulty
app.get('/questions', async (req, res) => {
  try {
    const selectedDifficulty = req.query.difficulty;
    let questions = [];

    if (isConnected()) {
      let query = {};
      if (selectedDifficulty && ['Easy', 'Medium', 'Hard'].includes(selectedDifficulty)) {
        query.difficulty = selectedDifficulty;
      }
      questions = await Question.find(query).sort({ createdAt: -1 });
    } else {
      questions = fallbackData.questions || [];
      if (selectedDifficulty && ['Easy', 'Medium', 'Hard'].includes(selectedDifficulty)) {
        questions = questions.filter(q => q.difficulty === selectedDifficulty);
      }
    }

    res.render('questions', {
      title: 'Interview Questions',
      activePage: 'questions',
      questions,
      selectedDifficulty: selectedDifficulty || null
    });
  } catch (error) {
    console.error('Error loading questions page:', error);
    res.status(500).send('Internal Server Error');
  }
});

// @route   GET /learning
// @desc    Learning Center page displaying topics and active code viewport
app.get('/learning', async (req, res) => {
  try {
    let topics = [];
    
    if (isConnected()) {
      topics = await LearningTopic.find().sort({ order: 1 });
    } else {
      topics = fallbackData.learningTopics || [];
      topics = [...topics].sort((a, b) => (a.order || 0) - (b.order || 0));
    }

    const selectedTopicSlug = req.query.topic;
    let selectedTopic = null;
    
    if (topics.length > 0) {
      if (selectedTopicSlug) {
        selectedTopic = topics.find(t => t.slug === selectedTopicSlug.toLowerCase()) || topics[0];
      } else {
        selectedTopic = topics[0];
      }
    }

    res.render('learning', {
      title: 'Learning Center',
      activePage: 'learning',
      topics,
      selectedTopic
    });
  } catch (error) {
    console.error('Error loading learning page:', error);
    res.status(500).send('Internal Server Error');
  }
});

// --- API Routes (Express JSON Routes) ---

// @route   GET /api/questions
// @desc    Get all questions with optional difficulty filtering
app.get('/api/questions', async (req, res) => {
  try {
    const { difficulty } = req.query;
    let questions = [];

    if (isConnected()) {
      let query = {};
      if (difficulty && ['Easy', 'Medium', 'Hard'].includes(difficulty)) {
        query.difficulty = difficulty;
      }
      questions = await Question.find(query);
    } else {
      questions = fallbackData.questions || [];
      if (difficulty && ['Easy', 'Medium', 'Hard'].includes(difficulty)) {
        questions = questions.filter(q => q.difficulty === difficulty);
      }
    }
    res.json({ success: true, count: questions.length, dbConnected: isConnected(), data: questions });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/questions/:id
// @desc    Get single question by database ID
app.get('/api/questions/:id', async (req, res) => {
  try {
    let question = null;

    if (isConnected()) {
      question = await Question.findById(req.params.id);
    } else {
      question = (fallbackData.questions || []).find(q => q._id === req.params.id);
    }

    if (!question) {
      return res.status(404).json({ success: false, error: 'Question not found' });
    }
    res.json({ success: true, dbConnected: isConnected(), data: question });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/topics
// @desc    Get list of all learning topics
app.get('/api/topics', async (req, res) => {
  try {
    let topics = [];

    if (isConnected()) {
      topics = await LearningTopic.find().sort({ order: 1 });
    } else {
      topics = fallbackData.learningTopics || [];
      topics = [...topics].sort((a, b) => (a.order || 0) - (b.order || 0));
    }
    res.json({ success: true, count: topics.length, dbConnected: isConnected(), data: topics });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// @route   GET /api/topics/:slug
// @desc    Get a single learning topic by slug identifier
app.get('/api/topics/:slug', async (req, res) => {
  try {
    let topic = null;
    const searchSlug = req.params.slug.toLowerCase();

    if (isConnected()) {
      topic = await LearningTopic.findOne({ slug: searchSlug });
    } else {
      topic = (fallbackData.learningTopics || []).find(t => t.slug === searchSlug);
    }

    if (!topic) {
      return res.status(404).json({ success: false, error: 'Topic not found' });
    }
    res.json({ success: true, dbConnected: isConnected(), data: topic });
  } catch (error) {
    res.status(500).json({ success: false, error: error.message });
  }
});

// Start Server
app.listen(PORT, () => {
  console.log(`Server is running on http://localhost:${PORT}`);
});
