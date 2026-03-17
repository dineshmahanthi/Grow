const Tip = require('../models/Tip');

const getTips = async (req, res) => {
  try {
    const { category, difficulty } = req.query;
    const filter = {};

    if (category) filter.category = category;
    if (difficulty) filter.difficulty = difficulty;

    const tips = await Tip.find(filter).sort({ createdAt: -1 });
    res.json(tips);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching tips', error: err.message });
  }
};

const getTip = async (req, res) => {
  try {
    const tip = await Tip.findById(req.params.id);
    if (!tip) {
      return res.status(404).json({ message: 'Tip not found' });
    }
    res.json(tip);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching tip', error: err.message });
  }
};

const seedTips = async (req, res) => {
  try {
    const tips = [
      // Coding tips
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
      // Aptitude tips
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
      // Interview tips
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
          'Before any interview, research the company\'s products, culture, recent news, competitors and the role requirements. Prepare thoughtful questions to ask the interviewer.',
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
      // Resume tips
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
      // Communication tips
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
          'Practice explaining technical concepts to non-technical people. Write blog posts or teach concepts to peers. The Feynman technique: if you can\'t explain it simply, you don\'t understand it well enough.',
        category: 'communication',
        tags: ['technical-communication', 'teaching', 'clarity'],
        difficulty: 'intermediate',
      },
      // Problem-solving tips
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

    await Tip.deleteMany({});
    const created = await Tip.insertMany(tips);
    res.status(201).json({ message: `${created.length} tips seeded successfully` });
  } catch (err) {
    res.status(500).json({ message: 'Server error seeding tips', error: err.message });
  }
};

module.exports = { getTips, getTip, seedTips };
