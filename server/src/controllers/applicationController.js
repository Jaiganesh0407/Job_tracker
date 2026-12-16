const Application = require('../models/Application');
const { STATUSES } = require('../models/Application');

const notFound = (res) => res.status(404).json({ message: 'Application not found' });

// GET /api/applications?status=Applied&search=google
exports.list = async (req, res, next) => {
  try {
    const { status, search } = req.query;
    const filter = {};
    if (status) filter.status = status;
    if (search) {
      const rx = new RegExp(String(search).replace(/[.*+?^${}()|[\]\\]/g, '\\$&'), 'i');
      filter.$or = [{ company: rx }, { role: rx }];
    }
    res.json(await Application.find(filter).sort({ appliedDate: -1 }));
  } catch (err) {
    next(err);
  }
};

// GET /api/applications/stats
exports.stats = async (req, res, next) => {
  try {
    const rows = await Application.aggregate([{ $group: { _id: '$status', count: { $sum: 1 } } }]);
    const stats = Object.fromEntries(STATUSES.map((s) => [s, 0]));
    rows.forEach((r) => (stats[r._id] = r.count));
    res.json(stats);
  } catch (err) {
    next(err);
  }
};

exports.create = async (req, res, next) => {
  try {
    res.status(201).json(await Application.create(req.body));
  } catch (err) {
    next(err);
  }
};

exports.update = async (req, res, next) => {
  try {
    const doc = await Application.findByIdAndUpdate(req.params.id, req.body, { new: true, runValidators: true });
    doc ? res.json(doc) : notFound(res);
  } catch (err) {
    next(err);
  }
};

exports.remove = async (req, res, next) => {
  try {
    const doc = await Application.findByIdAndDelete(req.params.id);
    doc ? res.status(204).end() : notFound(res);
  } catch (err) {
    next(err);
  }
};
