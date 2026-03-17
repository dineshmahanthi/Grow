const ChatMessage = require('../models/ChatMessage');

const RESPONSES = {
  resume: [
    "Great question about resumes! Here are key tips:\n1. **Quantify achievements** – use numbers and percentages.\n2. **Tailor each resume** to the job description using matching keywords.\n3. **Keep it to one page** for early-career roles.\n4. **Lead with action verbs** – Developed, Implemented, Optimized, Designed.\n5. **Include project links** (GitHub, live demo).\n\nWould you like help with a specific section of your resume?",
  ],
  interview: [
    "Preparing for interviews? Here's a solid plan:\n1. **Technical round** – practice DSA daily on LeetCode.\n2. **System Design** – study the System Design Primer on GitHub.\n3. **Behavioral** – prepare STAR-format stories for teamwork, leadership and failures.\n4. **HR round** – research the company, its culture and recent news.\n5. **Mock interviews** – use Pramp or InterviewBit for realistic practice.\n\nWhich type of interview are you preparing for?",
  ],
  roadmap: [
    "Here's a general learning roadmap for placement:\n**Phase 1 (Weeks 1-2):** Build strong fundamentals in your target tech stack.\n**Phase 2 (Weeks 3-4):** Practice intermediate concepts and build mini-projects.\n**Phase 3 (Weeks 5-6):** Advanced topics and a capstone project.\n**Phase 4 (Weeks 7-8):** Mock interviews, DSA revision and company research.\n\nAnalyze a job description in the Jobs section to get a personalized roadmap!",
  ],
  learn: [
    "To maximize learning efficiency:\n1. Use the **Feynman Technique** – teach concepts to others.\n2. **Spaced repetition** – review topics after increasing intervals.\n3. **Project-based learning** – build real things with new skills.\n4. **Active recall** – test yourself instead of passive re-reading.\n5. **Consistency** – 1-2 hours daily beats 10-hour weekend sessions.\n\nWhat skill are you currently focusing on?",
  ],
  salary: [
    "Salary negotiation tips:\n1. **Research market rates** on Glassdoor, Levels.fyi and LinkedIn.\n2. **Never name a number first** – let the employer make the initial offer.\n3. **Negotiate beyond salary** – consider equity, bonus, remote work and learning budget.\n4. **Express enthusiasm** for the role while negotiating – don't make it adversarial.\n5. **Get everything in writing** before making a decision.\n\nWhat type of role are you negotiating for?",
  ],
  package: [
    "To maximize your offer package:\n1. **Have competing offers** if possible – the best leverage is an alternative.\n2. **Know your worth** – research using Glassdoor, Levels.fyi and LinkedIn Salary.\n3. **Negotiate signing bonus** if base salary has a ceiling.\n4. **Ask about growth** – promotion timelines, raise cycles, equity refreshes.\n5. **Compare total compensation**, not just base salary.\n\nWould you like more specific advice on tech vs non-tech packages?",
  ],
  dsa: [
    "DSA preparation strategy:\n1. **Start with basics** – Arrays, Strings, Linked Lists, Stacks, Queues.\n2. **Learn patterns** – Two Pointers, Sliding Window, BFS/DFS, Dynamic Programming.\n3. **LeetCode roadmap** – Blind 75 → NeetCode 150 → company-specific problems.\n4. **Analyze complexity** – always discuss Big-O time and space complexity.\n5. **Practice daily** – 1-2 problems minimum, review solutions after attempting.\n\nWhat data structure or algorithm are you struggling with?",
  ],
  algorithms: [
    "Algorithm mastery tips:\n1. **Understand, don't memorize** – learn the underlying logic of each algorithm.\n2. **Key algorithms to master**: Binary Search, Sorting, BFS, DFS, Dijkstra, Dynamic Programming.\n3. **Draw it out** – visualize algorithms with diagrams before coding.\n4. **Implement from scratch** – avoid using library shortcuts during practice.\n5. **Review top solutions** after solving to learn optimal approaches.\n\nWhich algorithmic topic would you like to dive deeper into?",
  ],
  job: [
    "Job search and placement advice:\n1. **Network actively** – 70% of jobs are filled through referrals.\n2. **LinkedIn optimization** – complete profile, get endorsements, post content.\n3. **Apply broadly** – target 10-15 companies per week at different levels.\n4. **Prepare for each company** – research their tech stack and interview process.\n5. **Follow up** after applications and interviews to show continued interest.\n\nAre you targeting a specific company or role type?",
  ],
  placement: [
    "Placement preparation checklist:\n✅ Strong resume with quantified projects\n✅ DSA proficiency (LeetCode Easy + Medium)\n✅ Core CS fundamentals (OS, DBMS, Networks, OOP)\n✅ At least 2-3 strong projects on GitHub\n✅ Mock interviews on Pramp or InterviewBit\n✅ Company research and culture fit preparation\n\nWhich area would you like to strengthen first?",
  ],
  default: [
    "I'm here to help with your placement preparation! 🚀\n\nI can guide you on:\n- 📝 **Resume building** – how to stand out\n- 💻 **DSA & coding** – patterns and practice strategies\n- 🎯 **Interview prep** – technical and behavioral\n- 🗺️ **Learning roadmaps** – personalized skill paths\n- 💰 **Salary negotiation** – maximize your offer\n- 🏢 **Job placement** – search strategies and networking\n\nWhat would you like help with today?",
  ],
};

const generateResponse = (message) => {
  const lower = message.toLowerCase();

  if (lower.includes('resume') || lower.includes('cv')) return RESPONSES.resume[0];
  if (lower.includes('interview')) return RESPONSES.interview[0];
  if (lower.includes('roadmap')) return RESPONSES.roadmap[0];
  if (lower.includes('learn') || lower.includes('study')) return RESPONSES.learn[0];
  if (lower.includes('salary')) return RESPONSES.salary[0];
  if (lower.includes('package') || lower.includes('ctc') || lower.includes('compensation'))
    return RESPONSES.package[0];
  if (
    lower.includes('dsa') ||
    lower.includes('data structure') ||
    lower.includes('data structures')
  )
    return RESPONSES.dsa[0];
  if (lower.includes('algorithm')) return RESPONSES.algorithms[0];
  if (lower.includes('placement') || lower.includes('campus')) return RESPONSES.placement[0];
  if (lower.includes('job') || lower.includes('career')) return RESPONSES.job[0];

  return RESPONSES.default[0];
};

const sendMessage = async (req, res) => {
  try {
    const { sessionId, content } = req.body;

    if (!sessionId || !content) {
      return res.status(400).json({ message: 'sessionId and content are required' });
    }

    const userMessage = await ChatMessage.create({
      userId: req.user.id,
      sessionId,
      role: 'user',
      content,
    });

    const responseContent = generateResponse(content);

    const assistantMessage = await ChatMessage.create({
      userId: req.user.id,
      sessionId,
      role: 'assistant',
      content: responseContent,
    });

    res.status(201).json({
      userMessage,
      assistantMessage,
    });
  } catch (err) {
    res.status(500).json({ message: 'Server error sending message', error: err.message });
  }
};

const getHistory = async (req, res) => {
  try {
    const { sessionId } = req.params;
    const messages = await ChatMessage.find({
      userId: req.user.id,
      sessionId,
    }).sort({ createdAt: 1 });
    res.json(messages);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching chat history', error: err.message });
  }
};

const clearHistory = async (req, res) => {
  try {
    const { sessionId } = req.params;
    await ChatMessage.deleteMany({ userId: req.user.id, sessionId });
    res.json({ message: 'Chat history cleared successfully' });
  } catch (err) {
    res.status(500).json({ message: 'Server error clearing chat history', error: err.message });
  }
};

module.exports = { sendMessage, getHistory, clearHistory };
