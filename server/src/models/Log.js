const mongoose = require('mongoose');

const logSchema = mongoose.Schema(
  {
    vehicle: { type: mongoose.Schema.Types.ObjectId, ref: 'Vehicle', required: true },
    type: { type: String, enum: ['entry', 'exit'], required: true },
    timestamp: { type: Date, default: Date.now },
    gate: { type: String, default: 'Main Gate' },
    capturedBy: { type: mongoose.Schema.Types.ObjectId, ref: 'User' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Log', logSchema);
