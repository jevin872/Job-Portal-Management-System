const Job = require('../models/Job');
const Application = require('../models/Application');

exports.getJobs = async (req, res) => {
  try {
    const { search, location, jobType, experienceLevel, page = 1, limit = 10 } = req.query;
    const query = { status: 'active' };

    if (search) query.$text = { $search: search };
    if (location) query.location = new RegExp(location, 'i');
    if (jobType) query.jobType = jobType;
    if (experienceLevel) query.experienceLevel = experienceLevel;

    const skip = (page - 1) * limit;
    const [jobs, total] = await Promise.all([
      Job.find(query).populate('company', 'profile employerProfile').sort('-createdAt').skip(skip).limit(Number(limit)),
      Job.countDocuments(query)
    ]);

    res.json({ jobs, total, pages: Math.ceil(total / limit), currentPage: Number(page) });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.id).populate('company', 'profile employerProfile');
    if (!job) return res.status(404).json({ message: 'Job not found' });

    await Job.findByIdAndUpdate(req.params.id, { $inc: { views: 1 } });
    res.json({ job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.createJob = async (req, res) => {
  try {
    const job = await Job.create({ ...req.body, company: req.user._id });
    res.status(201).json({ job });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, company: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found or unauthorized' });

    const updated = await Job.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    res.json({ job: updated });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.deleteJob = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.id, company: req.user._id });
    if (!job) return res.status(404).json({ message: 'Job not found or unauthorized' });

    await Job.findByIdAndDelete(req.params.id);
    res.json({ message: 'Job deleted' });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getEmployerJobs = async (req, res) => {
  try {
    const jobs = await Job.find({ company: req.user._id }).sort('-createdAt');
    res.json({ jobs });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
