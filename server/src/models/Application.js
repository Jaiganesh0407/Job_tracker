const mongoose = require('mongoose');

const STATUSES = ['Wishlist', 'Applied', 'Interview', 'Offer', 'Rejected'];

const applicationSchema = new mongoose.Schema(
  {
    company: { type: String, required: [true, 'Company is required'], trim: true, maxlength: 100 },
    role: { type: String, required: [true, 'Role is required'], trim: true, maxlength: 100 },
    status: { type: String, enum: { values: STATUSES, message: 'Invalid status: {VALUE}' }, default: 'Wishlist' },
    link: {
      type: String,
      trim: true,
      validate: { validator: (v) => !v || /^https?:\/\/.+/i.test(v), message: 'Link must start with http:// or https://' },
    },
    appliedDate: { type: Date, default: Date.now },
    notes: { type: String, trim: true, maxlength: [1000, 'Notes cannot exceed 1000 characters'] },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Application', applicationSchema);
module.exports.STATUSES = STATUSES;
