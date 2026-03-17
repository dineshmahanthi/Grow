const mongoose = require('mongoose');

const placementDriveSchema = new mongoose.Schema(
  {
    company: { type: String, required: true, trim: true },
    role: { type: String, required: true, trim: true },
    description: { type: String, trim: true },
    eligibility: { type: String, trim: true },
    skillsRequired: [{ type: String, trim: true }],
    location: { type: String, trim: true },
    driveDate: { type: Date, required: true },
    applicationDeadline: { type: Date },
    applicationLink: { type: String, trim: true },
    type: {
      type: String,
      enum: ['on-campus', 'off-campus', 'virtual'],
      default: 'on-campus',
    },
    package: { type: String, trim: true },
    status: {
      type: String,
      enum: ['upcoming', 'ongoing', 'completed'],
      default: 'upcoming',
    },
  },
  { timestamps: true }
);

module.exports = mongoose.model('PlacementDrive', placementDriveSchema);
