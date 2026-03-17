const JobDescription = require('../models/JobDescription');
const User = require('../models/User');

const SKILL_KEYWORDS = [
  'javascript', 'python', 'java', 'c++', 'c#', 'ruby', 'php', 'swift', 'kotlin', 'go', 'rust', 'typescript',
  'react', 'angular', 'vue', 'node.js', 'nodejs', 'express', 'django', 'flask', 'spring', 'laravel',
  'mongodb', 'mysql', 'postgresql', 'redis', 'elasticsearch', 'firebase',
  'aws', 'azure', 'gcp', 'docker', 'kubernetes', 'jenkins', 'ci/cd',
  'html', 'css', 'sass', 'tailwind', 'bootstrap',
  'git', 'linux', 'rest api', 'graphql', 'microservices',
  'machine learning', 'deep learning', 'tensorflow', 'pytorch', 'data science', 'nlp',
  'sql', 'nosql', 'data structures', 'algorithms', 'system design',
  'communication', 'teamwork', 'leadership', 'problem solving', 'agile', 'scrum',
];

const extractSkills = (description) => {
  const lower = description.toLowerCase();
  return SKILL_KEYWORDS.filter((skill) => lower.includes(skill));
};

const analyzeJob = async (req, res) => {
  try {
    const { title, description, company } = req.body;

    if (!title || !description) {
      return res.status(400).json({ message: 'Title and description are required' });
    }

    const requiredSkills = extractSkills(description);

    const job = await JobDescription.create({
      userId: req.user.id,
      title,
      description,
      company: company || '',
      requiredSkills,
    });

    res.status(201).json({
      job,
      analysis: {
        totalSkillsFound: requiredSkills.length,
        requiredSkills,
      },
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error analyzing job', error: err.message });
  }
};

const getUserJobs = async (req, res) => {
  try {
    const jobs = await JobDescription.find({ userId: req.user.id }).sort({ createdAt: -1 });
    res.json(jobs);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching jobs', error: err.message });
  }
};

const getJob = async (req, res) => {
  try {
    const job = await JobDescription.findOne({ _id: req.params.id, userId: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json(job);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching job', error: err.message });
  }
};

const deleteJob = async (req, res) => {
  try {
    const job = await JobDescription.findOneAndDelete({ _id: req.params.id, userId: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }
    res.json({ message: 'Job deleted successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error deleting job', error: err.message });
  }
};

const getSkillGap = async (req, res) => {
  try {
    const job = await JobDescription.findOne({ _id: req.params.id, userId: req.user.id });
    if (!job) {
      return res.status(404).json({ message: 'Job not found' });
    }

    const user = await User.findById(req.user.id).select('skills');
    const userSkills = (user.skills || []).map((s) => s.toLowerCase());
    const requiredSkills = job.requiredSkills.map((s) => s.toLowerCase());

    const matchingSkills = requiredSkills.filter((skill) => userSkills.includes(skill));
    const missingSkills = requiredSkills.filter((skill) => !userSkills.includes(skill));
    const matchPercentage =
      requiredSkills.length > 0
        ? Math.round((matchingSkills.length / requiredSkills.length) * 100)
        : 0;

    res.json({
      jobTitle: job.title,
      company: job.company,
      matchingSkills,
      missingSkills,
      matchPercentage,
      totalRequired: requiredSkills.length,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error computing skill gap', error: err.message });
  }
};

module.exports = { analyzeJob, getUserJobs, getJob, deleteJob, getSkillGap };
