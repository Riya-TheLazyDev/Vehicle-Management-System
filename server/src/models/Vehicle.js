const mongoose = require('mongoose');

const vehicleSchema = mongoose.Schema(
  {
    plateNumber: { type: String, required: true, unique: true },
    ownerName: { type: String, required: true },
    type: { type: String, enum: ['car', 'bike', 'truck', 'other'], default: 'car' },
    status: { type: String, enum: ['active', 'inactive', 'blacklisted'], default: 'active' },
  },
  { timestamps: true }
);

module.exports = mongoose.model('Vehicle', vehicleSchema);
