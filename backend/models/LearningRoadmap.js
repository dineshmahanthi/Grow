const mongoose = require('mongoose');

const phaseSchema = new mongoose.Schema(
  {
    phase: { type: Number, required: true },
    title: { type: String, required: true },
    duration: { type: String, required: true },
    topics: [{ type: String }],
    resources: [{ type: String }],
  },
  { _id: false }
);

const learningRoadmapSchema = new mongoose.Schema(
  {
    userId: { type: mongoose.Schema.Types.ObjectId, ref: 'User', required: true },
    jobId: { type: mongoose.Schema.Types.ObjectId, ref: 'JobDescription' },
    title: { type: String, trim: true },
    skillGaps: [{ type: String, trim: true }],
    phases: [phaseSchema],
    status: { type: String, enum: ['active', 'completed', 'paused'], default: 'active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('LearningRoadmap', learningRoadmapSchema);
