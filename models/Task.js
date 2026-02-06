const mongoose = require('mongoose');

const taskSchema = new mongoose.Schema({
  title: {
    type: String,
    required: [true, 'Task title is required'],
    trim: true,
    maxlength: [100, 'Title cannot exceed 100 characters']
  },
  description: {
    type: String,
    trim: true,
    maxlength: [500, 'Description cannot exceed 500 characters']
  },
  status: {
    type: String,
    enum: ['Pending', 'In Progress', 'Completed'],
    default: 'Pending'
  },
  priority: {
    type: String,
    enum: ['Low', 'Medium', 'High', 'Urgent'],
    default: 'Medium'
  },
  category: {
    type: String,
    enum: ['Work', 'Personal', 'Shopping', 'Health', 'Education', 'Finance', 'Other'],
    default: 'Other'
  },
  dueDate: {
    type: Date,
    default: null
  },
  tags: [{
    type: String,
    trim: true,
    maxlength: [20, 'Tag cannot exceed 20 characters']
  }],
  estimatedTime: {
    type: Number, // in minutes
    min: [0, 'Estimated time cannot be negative'],
    max: [480, 'Estimated time cannot exceed 8 hours']
  },
  actualTime: {
    type: Number, // in minutes
    min: [0, 'Actual time cannot be negative'],
    default: null
  },
  createdAt: {
    type: Date,
    default: Date.now
  },
  updatedAt: {
    type: Date,
    default: Date.now
  }
}, {
  timestamps: true
});

// Update the updatedAt field before saving
taskSchema.pre('save', function(next) {
  this.updatedAt = Date.now();
  next();
});

// Index for better query performance
taskSchema.index({ status: 1, createdAt: -1 });
taskSchema.index({ priority: 1, dueDate: 1 });
taskSchema.index({ category: 1, status: 1 });
taskSchema.index({ title: 'text', description: 'text' }); // For search functionality

module.exports = mongoose.model('Task', taskSchema);
