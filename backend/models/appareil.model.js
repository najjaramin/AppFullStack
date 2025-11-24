const mongoose = require('mongoose');

const appareilSchema = new mongoose.Schema({
  name: { 
    type: String, 
    required: true,
    trim: true
  },
  status: { 
    type: String, 
    required: true,
    enum: ['allumé', 'éteint'],
    default: 'éteint'
  }
}, {
  timestamps: true
});

module.exports = mongoose.model('Appareil', appareilSchema);
