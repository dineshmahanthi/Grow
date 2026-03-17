const LearningRoadmap = require('../models/LearningRoadmap');
const JobDescription = require('../models/JobDescription');
const User = require('../models/User');

const buildPhases = (skillGaps) => {
  const half = Math.ceil(skillGaps.length / 2);
  const coreSkills = skillGaps.slice(0, half);
  const advancedSkills = skillGaps.slice(half);

  return [
    {
      phase: 1,
      title: 'Foundations',
      duration: 'Weeks 1-2',
      topics: coreSkills.length > 0 ? coreSkills : ['Core fundamentals review'],
      resources: [
        'Official documentation for each technology',
        'YouTube crash courses',
        'FreeCodeCamp tutorials',
      ],
    },
    {
      phase: 2,
      title: 'Intermediate Concepts & Practice',
      duration: 'Weeks 3-4',
      topics: [
        ...coreSkills.map((s) => `Intermediate ${s}`),
        'Build small projects per skill',
        'Complete coding exercises on HackerRank',
      ],
      resources: ['Udemy / Coursera courses', 'LeetCode Easy problems', 'GitHub project templates'],
    },
    {
      phase: 3,
      title: 'Advanced Topics & Projects',
      duration: 'Weeks 5-6',
      topics: [
        ...(advancedSkills.length > 0 ? advancedSkills : coreSkills).map((s) => `Advanced ${s}`),
        'Build a capstone project integrating all skills',
        'System design basics',
      ],
      resources: [
        'System Design Primer (GitHub)',
        'LeetCode Medium problems',
        'Grokking the System Design Interview',
      ],
    },
    {
      phase: 4,
      title: 'Interview Preparation & Mock Tests',
      duration: 'Weeks 7-8',
      topics: [
        'Data Structures & Algorithms revision',
        'Mock interviews on Pramp / InterviewBit',
        'Behavioral interview practice (STAR method)',
        'Resume refinement',
        'Company-specific preparation',
      ],
      resources: [
        'Cracking the Coding Interview',
        'LeetCode Hard problems',
        'Pramp.com for mock interviews',
        'Glassdoor company reviews',
      ],
    },
  ];
};

const generateRoadmap = async (req, res) => {
  try {
    const { jobId } = req.body;

    if (!jobId) {
      return res.status(400).json({ message: 'jobId is required' });
    }

    const job = await JobDescription.findOne({ _id: jobId, userId: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const user = await User.findById(req.user.id).select('skills');
    const userSkills = (user.skills || []).map((s) => s.toLowerCase());
    const skillGaps = job.requiredSkills.filter((s) => !userSkills.includes(s.toLowerCase()));

    const phases = buildPhases(skillGaps);

    const roadmap = await LearningRoadmap.create({
      userId: req.user.id,
      jobId: job._id,
      title: `Roadmap for ${job.title}${job.company ? ` at ${job.company}` : ''}`,
      skillGaps,
      phases,
    });

    res.status(201).json(roadmap);
  } catch (err) {
    res.status(500).json({ message: 'Server error generating roadmap', error: err.message });
  }
};

const getUserRoadmaps = async (req, res) => {
  try {
    const roadmaps = await LearningRoadmap.find({ userId: req.user.id })
      .populate('jobId', 'title company')
      .sort({ createdAt: -1 });
    res.json(roadmaps);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching roadmaps', error: err.message });
  }
};

const getRoadmap = async (req, res) => {
  try {
    const roadmap = await LearningRoadmap.findOne({
      _id: req.params.id,
      userId: req.user.id,
    }).populate('jobId', 'title company description');

    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }
    res.json(roadmap);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching roadmap', error: err.message });
  }
};

const updateStatus = async (req, res) => {
  try {
    const { status } = req.body;

    if (!['active', 'completed', 'paused'].includes(status)) {
      return res.status(400).json({ message: 'Invalid status value' });
    }

    const roadmap = await LearningRoadmap.findOneAndUpdate(
      { _id: req.params.id, userId: req.user.id },
      { status },
      { new: true }
    );

    if (!roadmap) {
      return res.status(404).json({ message: 'Roadmap not found' });
    }
    res.json(roadmap);
  } catch (err) {
    res.status(500).json({ message: 'Server error updating roadmap status', error: err.message });
  }
};

module.exports = { generateRoadmap, getUserRoadmaps, getRoadmap, updateStatus };
