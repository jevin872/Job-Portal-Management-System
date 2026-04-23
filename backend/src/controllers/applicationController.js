const Application = require('../models/Application');
const Job = require('../models/Job');

exports.applyJob = async (req, res) => {
  try {
    const job = await Job.findById(req.params.jobId);
    if (!job || job.status !== 'active') return res.status(404).json({ message: 'Job not available' });

    const existing = await Application.findOne({ job: req.params.jobId, applicant: req.user._id });
    if (existing) return res.status(400).json({ message: 'Already applied to this job' });

    const application = await Application.create({
      job: req.params.jobId,
      applicant: req.user._id,
      coverLetter: req.body.coverLetter,
      resume: req.body.resume
    });

    await Job.findByIdAndUpdate(req.params.jobId, { $push: { applications: application._id } });
    res.status(201).json({ application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getMyApplications = async (req, res) => {
  try {
    const applications = await Application.find({ applicant: req.user._id })
      .populate('job', 'title location jobType company')
      .populate({ path: 'job', populate: { path: 'company', select: 'profile employerProfile' } })
      .sort('-createdAt');
    res.json({ applications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.getJobApplications = async (req, res) => {
  try {
    const job = await Job.findOne({ _id: req.params.jobId, company: req.user._id });
    if (!job) return res.status(403).json({ message: 'Unauthorized' });

    const applications = await Application.find({ job: req.params.jobId })
      .populate('applicant', 'profile skills experience education resume')
      .sort('-createdAt');
    res.json({ applications });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};

exports.updateApplicationStatus = async (req, res) => {
  try {
    const application = await Application.findById(req.params.id).populate('job');
    if (!application) return res.status(404).json({ message: 'Application not found' });

    const job = await Job.findOne({ _id: application.job._id, company: req.user._id });
    if (!job) return res.status(403).json({ message: 'Unauthorized' });

    application.status = req.body.status;
    application.notes = req.body.notes;
    await application.save();

    res.json({ application });
  } catch (error) {
    res.status(500).json({ message: error.message });
  }
};
