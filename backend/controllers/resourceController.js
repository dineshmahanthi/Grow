const Resource = require('../models/Resource');

const getResources = async (req, res) => {
  try {
    const { skill, type, difficulty } = req.query;
    const filter = {};

    if (skill) filter.skill = { $regex: skill, $options: 'i' };
    if (type) filter.type = type;
    if (difficulty) filter.difficulty = difficulty;

    const resources = await Resource.find(filter).sort({ createdAt: -1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching resources', error: err.message });
  }
};

const getResourcesBySkill = async (req, res) => {
  try {
    const { skill } = req.params;
    const resources = await Resource.find({
      $or: [
        { skill: { $regex: skill, $options: 'i' } },
        { tags: { $elemMatch: { $regex: skill, $options: 'i' } } },
      ],
    }).sort({ difficulty: 1 });
    res.json(resources);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching resources by skill', error: err.message });
  }
};

const seedResources = async (req, res) => {
  try {
    const resources = [
      // JavaScript
      {
        title: 'JavaScript Full Course - Beginner to Pro',
        url: 'https://www.youtube.com/watch?v=EerdGm-ehJQ',
        type: 'video',
        skill: 'javascript',
        description: 'Complete JavaScript course covering all fundamentals and modern features.',
        platform: 'YouTube',
        difficulty: 'beginner',
        tags: ['javascript', 'web', 'programming'],
      },
      {
        title: 'JavaScript: The Good Parts',
        url: 'https://www.oreilly.com/library/view/javascript-the-good/9780596517748/',
        type: 'book',
        skill: 'javascript',
        description: 'Classic book on JavaScript best practices by Douglas Crockford.',
        platform: 'O\'Reilly',
        difficulty: 'intermediate',
        tags: ['javascript', 'best-practices'],
      },
      {
        title: 'JavaScript30 - 30 Day Vanilla JS Challenge',
        url: 'https://javascript30.com',
        type: 'course',
        skill: 'javascript',
        description: 'Build 30 things in 30 days with vanilla JavaScript.',
        platform: 'JavaScript30',
        difficulty: 'intermediate',
        tags: ['javascript', 'projects', 'hands-on'],
      },
      // Python
      {
        title: 'Python for Everybody Specialization',
        url: 'https://www.coursera.org/specializations/python',
        type: 'course',
        skill: 'python',
        description: 'Learn Python from the ground up with Dr. Chuck on Coursera.',
        platform: 'Coursera',
        difficulty: 'beginner',
        tags: ['python', 'programming', 'data'],
      },
      {
        title: 'Automate the Boring Stuff with Python',
        url: 'https://automatetheboringstuff.com',
        type: 'book',
        skill: 'python',
        description: 'Free online book for practical Python programming.',
        platform: 'Online',
        difficulty: 'beginner',
        tags: ['python', 'automation', 'scripting'],
      },
      {
        title: 'Python Backend Development with Django',
        url: 'https://www.udemy.com/course/python-and-django-full-stack-web-developer-bootcamp/',
        type: 'course',
        skill: 'python',
        description: 'Full stack web development with Python and Django.',
        platform: 'Udemy',
        difficulty: 'intermediate',
        tags: ['python', 'django', 'backend'],
      },
      // React
      {
        title: 'React Official Tutorial',
        url: 'https://react.dev/learn',
        type: 'article',
        skill: 'react',
        description: 'Official React documentation and tutorial.',
        platform: 'React Docs',
        difficulty: 'beginner',
        tags: ['react', 'frontend', 'javascript'],
      },
      {
        title: 'Complete React Developer in 2024',
        url: 'https://www.udemy.com/course/complete-react-developer-zero-to-mastery/',
        type: 'course',
        skill: 'react',
        description: 'Comprehensive React course including Redux, Hooks and more.',
        platform: 'Udemy',
        difficulty: 'intermediate',
        tags: ['react', 'redux', 'hooks'],
      },
      {
        title: 'React Patterns and Best Practices',
        url: 'https://reactpatterns.com',
        type: 'article',
        skill: 'react',
        description: 'Common React patterns and component best practices.',
        platform: 'Online',
        difficulty: 'advanced',
        tags: ['react', 'patterns', 'best-practices'],
      },
      // Node.js
      {
        title: 'Node.js Crash Course',
        url: 'https://www.youtube.com/watch?v=fBNz5xF-Kx4',
        type: 'video',
        skill: 'node.js',
        description: 'Quick introduction to Node.js, npm and Express.',
        platform: 'YouTube',
        difficulty: 'beginner',
        tags: ['nodejs', 'backend', 'javascript'],
      },
      {
        title: 'Node.js Design Patterns',
        url: 'https://www.nodejsdesignpatterns.com',
        type: 'book',
        skill: 'node.js',
        description: 'Master Node.js design patterns and advanced concepts.',
        platform: 'Online',
        difficulty: 'advanced',
        tags: ['nodejs', 'design-patterns', 'backend'],
      },
      // DSA
      {
        title: 'Data Structures and Algorithms - freeCodeCamp',
        url: 'https://www.freecodecamp.org/learn/javascript-algorithms-and-data-structures/',
        type: 'course',
        skill: 'data structures',
        description: 'Free comprehensive DSA course with JavaScript.',
        platform: 'freeCodeCamp',
        difficulty: 'beginner',
        tags: ['dsa', 'algorithms', 'javascript'],
      },
      {
        title: 'LeetCode - Practice DSA Problems',
        url: 'https://leetcode.com',
        type: 'practice',
        skill: 'algorithms',
        description: 'Platform for practicing coding interview problems.',
        platform: 'LeetCode',
        difficulty: 'intermediate',
        tags: ['dsa', 'interview', 'competitive-programming'],
      },
      {
        title: 'Cracking the Coding Interview',
        url: 'https://www.crackingthecodinginterview.com',
        type: 'book',
        skill: 'algorithms',
        description: 'The definitive guide for technical interview preparation.',
        platform: 'Book',
        difficulty: 'intermediate',
        tags: ['interview', 'dsa', 'algorithms'],
      },
      // System Design
      {
        title: 'System Design Primer',
        url: 'https://github.com/donnemartin/system-design-primer',
        type: 'article',
        skill: 'system design',
        description: 'Comprehensive guide to system design interviews.',
        platform: 'GitHub',
        difficulty: 'advanced',
        tags: ['system-design', 'architecture', 'scalability'],
      },
      {
        title: 'Grokking the System Design Interview',
        url: 'https://www.educative.io/courses/grokking-the-system-design-interview',
        type: 'course',
        skill: 'system design',
        description: 'Ace system design interviews with real-world examples.',
        platform: 'Educative',
        difficulty: 'advanced',
        tags: ['system-design', 'interview', 'architecture'],
      },
      // SQL
      {
        title: 'SQL Tutorial - Mode Analytics',
        url: 'https://mode.com/sql-tutorial/',
        type: 'article',
        skill: 'sql',
        description: 'Interactive SQL tutorial covering basic to advanced queries.',
        platform: 'Mode',
        difficulty: 'beginner',
        tags: ['sql', 'database', 'data'],
      },
      {
        title: 'SQLZoo - Interactive SQL Practice',
        url: 'https://sqlzoo.net',
        type: 'practice',
        skill: 'sql',
        description: 'Interactive SQL exercises and quizzes.',
        platform: 'SQLZoo',
        difficulty: 'intermediate',
        tags: ['sql', 'practice', 'database'],
      },
      // MongoDB
      {
        title: 'MongoDB University Free Courses',
        url: 'https://learn.mongodb.com',
        type: 'course',
        skill: 'mongodb',
        description: 'Official MongoDB courses for all skill levels.',
        platform: 'MongoDB University',
        difficulty: 'beginner',
        tags: ['mongodb', 'nosql', 'database'],
      },
      // Docker & DevOps
      {
        title: 'Docker for Beginners',
        url: 'https://www.youtube.com/watch?v=fqMOX6JJhGo',
        type: 'video',
        skill: 'docker',
        description: 'Beginner-friendly introduction to Docker containers.',
        platform: 'YouTube',
        difficulty: 'beginner',
        tags: ['docker', 'devops', 'containers'],
      },
      {
        title: 'AWS Cloud Practitioner Essentials',
        url: 'https://aws.amazon.com/training/digital/aws-cloud-practitioner-essentials/',
        type: 'course',
        skill: 'aws',
        description: 'Official AWS free course for cloud fundamentals.',
        platform: 'AWS',
        difficulty: 'beginner',
        tags: ['aws', 'cloud', 'devops'],
      },
      // TypeScript
      {
        title: 'TypeScript Handbook',
        url: 'https://www.typescriptlang.org/docs/handbook/intro.html',
        type: 'article',
        skill: 'typescript',
        description: 'Official TypeScript handbook and documentation.',
        platform: 'TypeScript Docs',
        difficulty: 'intermediate',
        tags: ['typescript', 'javascript', 'types'],
      },
      // Git
      {
        title: 'Pro Git Book',
        url: 'https://git-scm.com/book/en/v2',
        type: 'book',
        skill: 'git',
        description: 'Free comprehensive guide to Git version control.',
        platform: 'Online',
        difficulty: 'beginner',
        tags: ['git', 'version-control', 'devops'],
      },
    ];

    await Resource.deleteMany({});
    const created = await Resource.insertMany(resources);
    res.status(201).json({ message: `${created.length} resources seeded successfully` });
  } catch (err) {
    res.status(500).json({ message: 'Server error seeding resources', error: err.message });
  }
};

module.exports = { getResources, getResourcesBySkill, seedResources };
