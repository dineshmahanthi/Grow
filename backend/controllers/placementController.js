const PlacementDrive = require('../models/PlacementDrive');

const getDrives = async (req, res) => {
  try {
    const { status, type } = req.query;
    const filter = {};

    if (status) filter.status = status;
    if (type) filter.type = type;

    const drives = await PlacementDrive.find(filter).sort({ driveDate: 1 });
    res.json(drives);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching drives', error: err.message });
  }
};

const getDrive = async (req, res) => {
  try {
    const drive = await PlacementDrive.findById(req.params.id);
    if (!drive) {
      return res.status(404).json({ message: 'Placement drive not found' });
    }
    res.json(drive);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching drive', error: err.message });
  }
};

const getUpcoming = async (req, res) => {
  try {
    const drives = await PlacementDrive.find({
      status: 'upcoming',
      driveDate: { $gte: new Date() },
    }).sort({ driveDate: 1 });
    res.json(drives);
  } catch (err) {
    res.status(500).json({ message: 'Server error fetching upcoming drives', error: err.message });
  }
};

module.exports = { getDrives, getDrive, getUpcoming };
