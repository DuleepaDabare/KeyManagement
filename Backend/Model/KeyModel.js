const mongoose = require('mongoose');
const Schema = mongoose.Schema;

const keySchema = new Schema({
  keyNumber: {
    type: String,
    required: true,
    unique: true
  },
  slotNumber: {
    type: String,
    required: true
  },
  available: {
    type: Boolean,
    required: true,
    default: true
  },
  currentlyHandlingPerson: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    default: null
  },
  lastHandlingPerson: {
    type: Schema.Types.ObjectId,
    ref: 'User',
    default: null
  }
});

module.exports = mongoose.model('Key', keySchema);
