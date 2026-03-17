require('dotenv').config();
const mongoose = require('mongoose');
const Resource = require('./models/Resource');
const Tip = require('./models/Tip');
const PlacementDrive = require('./models/PlacementDrive');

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
    title: "JavaScript: The Good Parts",
    url: 'https://www.oreilly.com/library/view/javascript-the-good/9780596517748/',
    type: 'book',
    skill: 'javascript',
    description: "Classic book on JavaScript best practices by Douglas Crockford.",
    platform: "O'Reilly",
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
  // Docker / DevOps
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

const tips = [
  // Coding
  {
    title: 'Practice Daily Coding',
    content:
      'Solve at least 1-2 coding problems daily on platforms like LeetCode or HackerRank. Consistency is key. Start with easy problems and gradually move to medium and hard.',
    category: 'coding',
    tags: ['practice', 'leetcode', 'consistency'],
    difficulty: 'beginner',
  },
  {
    title: 'Understand Big-O Notation',
    content:
      'Always analyze the time and space complexity of your solutions. Interviewers expect you to discuss trade-offs. Common complexities: O(1), O(log n), O(n), O(n log n), O(n²).',
    category: 'coding',
    tags: ['complexity', 'algorithms', 'interview'],
    difficulty: 'intermediate',
  },
  {
    title: 'Master Core Data Structures',
    content:
      'Be thorough with Arrays, Strings, Linked Lists, Stacks, Queues, Trees, Graphs, Hash Maps and Heaps. Most interview problems use combinations of these structures.',
    category: 'coding',
    tags: ['data-structures', 'fundamentals'],
    difficulty: 'beginner',
  },
  {
    title: 'Two-Pointer and Sliding Window Patterns',
    content:
      'Learn common algorithmic patterns like two-pointer, sliding window, fast & slow pointers, and merge intervals. These patterns cover a large portion of coding interview questions.',
    category: 'coding',
    tags: ['patterns', 'algorithms', 'interview'],
    difficulty: 'intermediate',
  },
  {
    title: 'Dynamic Programming Approach',
    content:
      'Break DP problems into subproblems. First identify if a problem has overlapping subproblems and optimal substructure. Start with recursion + memoization before optimizing to tabulation.',
    category: 'coding',
    tags: ['dynamic-programming', 'advanced', 'algorithms'],
    difficulty: 'advanced',
  },
  // Aptitude
  {
    title: 'Speed Math Techniques',
    content:
      'Practice Vedic math techniques for faster calculations. Learn shortcuts for multiplication, percentage calculations and number series. Aim to solve aptitude questions within 30-40 seconds each.',
    category: 'aptitude',
    tags: ['math', 'speed', 'shortcuts'],
    difficulty: 'beginner',
  },
  {
    title: 'Logical Reasoning Practice',
    content:
      'Regularly practice syllogisms, blood relations, direction problems and seating arrangement puzzles. IndiaBix and RS Agarwal are excellent resources for aptitude preparation.',
    category: 'aptitude',
    tags: ['logical-reasoning', 'practice'],
    difficulty: 'intermediate',
  },
  {
    title: 'Time Management in Aptitude Tests',
    content:
      'Never spend more than 90 seconds on a single question. Skip difficult questions and come back. Eliminate wrong options first. Practice with timed mock tests regularly.',
    category: 'aptitude',
    tags: ['time-management', 'strategy', 'exam'],
    difficulty: 'beginner',
  },
  // Interview
  {
    title: 'Use the STAR Method',
    content:
      'Structure behavioral answers using Situation, Task, Action, Result. Prepare 5-6 strong STAR stories covering teamwork, leadership, conflict resolution, failure and success.',
    category: 'interview',
    tags: ['behavioral', 'STAR', 'soft-skills'],
    difficulty: 'beginner',
  },
  {
    title: 'Research the Company Thoroughly',
    content:
      "Before any interview, research the company's products, culture, recent news, competitors and the role requirements. Prepare thoughtful questions to ask the interviewer.",
    category: 'interview',
    tags: ['research', 'preparation', 'company'],
    difficulty: 'beginner',
  },
  {
    title: 'Think Aloud During Technical Interviews',
    content:
      'Verbalize your thought process while solving problems. Interviewers evaluate how you think, not just the final answer. Ask clarifying questions before jumping to code.',
    category: 'interview',
    tags: ['technical', 'communication', 'problem-solving'],
    difficulty: 'intermediate',
  },
  {
    title: 'Prepare for HR Interview Questions',
    content:
      'Common HR questions: "Tell me about yourself", "Why this company?", "Where do you see yourself in 5 years?", "Strengths and weaknesses". Prepare concise, authentic answers for each.',
    category: 'interview',
    tags: ['HR', 'common-questions', 'preparation'],
    difficulty: 'beginner',
  },
  // Resume
  {
    title: 'Quantify Your Achievements',
    content:
      'Use numbers to describe your impact: "Reduced page load time by 40%", "Built a feature used by 10,000+ users", "Improved test coverage from 60% to 90%". Numbers make achievements tangible.',
    category: 'resume',
    tags: ['achievements', 'metrics', 'impact'],
    difficulty: 'beginner',
  },
  {
    title: 'Tailor Resume for Each Application',
    content:
      'Customize your resume keywords to match the job description. Use the same terminology the company uses. ATS systems filter resumes by keyword matching before a human sees them.',
    category: 'resume',
    tags: ['ATS', 'customization', 'keywords'],
    difficulty: 'intermediate',
  },
  {
    title: 'Keep Resume to One Page',
    content:
      'For students and early professionals, keep your resume to one page. Use action verbs to start bullet points: Developed, Implemented, Optimized, Designed, Led, Reduced, Increased.',
    category: 'resume',
    tags: ['format', 'action-verbs', 'concise'],
    difficulty: 'beginner',
  },
  {
    title: 'Showcase Projects Effectively',
    content:
      'For each project, mention: what problem it solved, technologies used, your specific role, and measurable outcomes. Include GitHub links and live demo links where possible.',
    category: 'resume',
    tags: ['projects', 'github', 'portfolio'],
    difficulty: 'beginner',
  },
  // Communication
  {
    title: 'Active Listening in Interviews',
    content:
      'Listen carefully to the complete question before answering. Take a moment to gather your thoughts. If unsure, ask for clarification - it shows maturity and prevents wasted effort.',
    category: 'communication',
    tags: ['listening', 'interview', 'soft-skills'],
    difficulty: 'beginner',
  },
  {
    title: 'Improve Technical Communication',
    content:
      "Practice explaining technical concepts to non-technical people. Write blog posts or teach concepts to peers. The Feynman technique: if you can't explain it simply, you don't understand it well enough.",
    category: 'communication',
    tags: ['technical-communication', 'teaching', 'clarity'],
    difficulty: 'intermediate',
  },
  // Problem-solving
  {
    title: 'Break Down Complex Problems',
    content:
      'Divide large problems into smaller, manageable subproblems. Solve each independently, then combine solutions. This approach applies to both coding problems and real-world engineering challenges.',
    category: 'problem-solving',
    tags: ['decomposition', 'strategy', 'systematic'],
    difficulty: 'beginner',
  },
  {
    title: 'Draw Diagrams and Visualize',
    content:
      'When facing a complex problem, draw diagrams, flowcharts or write pseudocode first. Visualization helps identify edge cases and the overall structure before writing actual code.',
    category: 'problem-solving',
    tags: ['visualization', 'pseudocode', 'planning'],
    difficulty: 'beginner',
  },
  {
    title: 'Test with Edge Cases',
    content:
      'Always test your solution with edge cases: empty inputs, single elements, very large inputs, negative numbers, null values. Edge case thinking impresses interviewers and prevents bugs.',
    category: 'problem-solving',
    tags: ['testing', 'edge-cases', 'debugging'],
    difficulty: 'intermediate',
  },
  {
    title: 'Learn from Failed Approaches',
    content:
      'When an approach fails, analyze why it failed rather than immediately trying something else. Understanding the failure mode often reveals the correct solution and deepens your understanding.',
    category: 'problem-solving',
    tags: ['learning', 'iteration', 'debugging'],
    difficulty: 'intermediate',
  },
];

const placementDrives = [
  {
    company: 'Google',
    role: 'Software Engineer (SWE)',
    description:
      'Join Google as a Software Engineer and work on products used by billions of people. Focus areas include backend systems, infrastructure, and large-scale distributed systems.',
    eligibility: 'B.Tech/M.Tech CS or related. CGPA >= 7.0. 2024/2025 batch.',
    skillsRequired: ['algorithms', 'data structures', 'system design', 'python', 'java', 'c++'],
    location: 'Bangalore, India',
    driveDate: new Date('2025-09-15'),
    applicationDeadline: new Date('2025-08-31'),
    applicationLink: 'https://careers.google.com',
    type: 'on-campus',
    package: '40-60 LPA',
    status: 'upcoming',
  },
  {
    company: 'Microsoft',
    role: 'Software Development Engineer (SDE)',
    description:
      'Build and ship features for Microsoft products including Azure, Office 365, and Windows. Work with cutting-edge cloud and AI technologies.',
    eligibility: 'B.Tech/M.Tech CS or related. CGPA >= 6.5. 2024/2025 batch.',
    skillsRequired: ['c#', 'c++', 'algorithms', 'data structures', 'system design', 'azure'],
    location: 'Hyderabad, India',
    driveDate: new Date('2025-09-22'),
    applicationDeadline: new Date('2025-09-07'),
    applicationLink: 'https://careers.microsoft.com',
    type: 'on-campus',
    package: '35-55 LPA',
    status: 'upcoming',
  },
  {
    company: 'Amazon',
    role: 'SDE-1',
    description:
      'Work on one of the largest e-commerce and cloud platforms in the world. Build scalable services that handle millions of requests per second.',
    eligibility: 'B.Tech/M.Tech CS or related. CGPA >= 6.0. All batches welcome.',
    skillsRequired: ['java', 'python', 'algorithms', 'data structures', 'system design', 'aws'],
    location: 'Bangalore / Hyderabad, India',
    driveDate: new Date('2025-10-05'),
    applicationDeadline: new Date('2025-09-20'),
    applicationLink: 'https://amazon.jobs',
    type: 'virtual',
    package: '30-45 LPA',
    status: 'upcoming',
  },
  {
    company: 'Flipkart',
    role: 'Software Development Engineer',
    description:
      "India's homegrown e-commerce giant. Work on high-scale systems serving 300M+ customers. Great exposure to large-scale backend and ML systems.",
    eligibility: 'B.Tech CS or related. CGPA >= 6.5. 2025 batch.',
    skillsRequired: ['java', 'python', 'algorithms', 'data structures', 'sql', 'system design'],
    location: 'Bangalore, India',
    driveDate: new Date('2025-10-18'),
    applicationDeadline: new Date('2025-10-04'),
    applicationLink: 'https://www.flipkartcareers.com',
    type: 'on-campus',
    package: '28-42 LPA',
    status: 'upcoming',
  },
  {
    company: 'Infosys',
    role: 'Systems Engineer',
    description:
      'Infosys mass hiring for Systems Engineer role. Work across diverse clients in banking, retail and technology domains. Great for freshers.',
    eligibility: 'B.Tech/BCA/MCA any branch. CGPA >= 6.0. 2025 batch.',
    skillsRequired: ['java', 'python', 'sql', 'communication', 'teamwork'],
    location: 'Pan India',
    driveDate: new Date('2025-08-10'),
    applicationDeadline: new Date('2025-07-31'),
    applicationLink: 'https://www.infosys.com/careers',
    type: 'virtual',
    package: '3.6-6.5 LPA',
    status: 'upcoming',
  },
  {
    company: 'Razorpay',
    role: 'Software Development Engineer',
    description:
      "India's leading payments platform. Build robust, reliable financial infrastructure. Fast-paced startup environment with high ownership culture.",
    eligibility: 'B.Tech CS or related. Strong DSA and system design. 2023-2025 batch.',
    skillsRequired: ['go', 'python', 'javascript', 'system design', 'sql', 'microservices'],
    location: 'Bangalore, India',
    driveDate: new Date('2025-11-01'),
    applicationDeadline: new Date('2025-10-18'),
    applicationLink: 'https://razorpay.com/jobs',
    type: 'off-campus',
    package: '25-45 LPA',
    status: 'upcoming',
  },
];

const seed = async () => {
  const MONGODB_URI = process.env.MONGODB_URI || 'mongodb://localhost:27017/learn-grow-ai';

  try {
    await mongoose.connect(MONGODB_URI);
    console.log('Connected to MongoDB');

    await Resource.deleteMany({});
    const createdResources = await Resource.insertMany(resources);
    console.log(`✅ Seeded ${createdResources.length} resources`);

    await Tip.deleteMany({});
    const createdTips = await Tip.insertMany(tips);
    console.log(`✅ Seeded ${createdTips.length} tips`);

    await PlacementDrive.deleteMany({});
    const createdDrives = await PlacementDrive.insertMany(placementDrives);
    console.log(`✅ Seeded ${createdDrives.length} placement drives`);

    console.log('\n🎉 Database seeded successfully!');
    process.exit(0);
  } catch (err) {
    console.error('❌ Seed error:', err.message);
    process.exit(1);
  }
};

seed();
