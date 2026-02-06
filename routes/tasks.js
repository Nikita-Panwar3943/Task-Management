const express = require('express');
const router = express.Router();
const Task = require('../models/Task');

// GET /api/tasks - Fetch all tasks
router.get('/', async (req, res) => {
  try {
    const { 
      status, 
      priority, 
      category, 
      page = 1, 
      limit = 10, 
      sort = 'createdAt',
      search,
      dueDate,
      tags
    } = req.query;
    
    // Build filter object
    const filter = {};
    
    if (status && ['Pending', 'In Progress', 'Completed'].includes(status)) {
      filter.status = status;
    }
    
    if (priority && ['Low', 'Medium', 'High', 'Urgent'].includes(priority)) {
      filter.priority = priority;
    }
    
    if (category && ['Work', 'Personal', 'Shopping', 'Health', 'Education', 'Finance', 'Other'].includes(category)) {
      filter.category = category;
    }
    
    if (dueDate) {
      const today = new Date();
      const tomorrow = new Date(today);
      tomorrow.setDate(tomorrow.getDate() + 1);
      
      switch (dueDate) {
        case 'today':
          filter.dueDate = {
            $gte: new Date(today.setHours(0, 0, 0, 0)),
            $lt: new Date(tomorrow.setHours(0, 0, 0, 0))
          };
          break;
        case 'overdue':
          filter.dueDate = { $lt: today };
          filter.status = { $ne: 'Completed' };
          break;
        case 'upcoming':
          filter.dueDate = { $gte: today };
          break;
      }
    }
    
    if (tags) {
      const tagArray = tags.split(',').map(tag => tag.trim());
      filter.tags = { $in: tagArray };
    }
    
    // Search functionality
    if (search) {
      filter.$text = { $search: search };
    }

    // Build sort object
    const sortOrder = sort.startsWith('-') ? -1 : 1;
    const sortField = sort.startsWith('-') ? sort.substring(1) : sort;
    const sortObj = { [sortField]: sortOrder };

    const tasks = await Task.find(filter)
      .sort(sortObj)
      .limit(limit * 1)
      .skip((page - 1) * limit)
      .exec();

    const total = await Task.countDocuments(filter);

    res.status(200).json({
      tasks,
      pagination: {
        currentPage: page,
        totalPages: Math.ceil(total / limit),
        totalTasks: total,
        tasksPerPage: limit
      }
    });
  } catch (error) {
    console.error('Error fetching tasks:', error);
    res.status(500).json({ error: 'Failed to fetch tasks', message: error.message });
  }
});

// GET /api/tasks/:id - Fetch a single task by ID
router.get('/:id', async (req, res) => {
  try {
    const task = await Task.findById(req.params.id);
    
    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json(task);
  } catch (error) {
    console.error('Error fetching task:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }
    res.status(500).json({ error: 'Failed to fetch task', message: error.message });
  }
});

// POST /api/tasks - Create a new task
router.post('/', async (req, res) => {
  try {
    const { 
      title, 
      description, 
      status, 
      priority, 
      category, 
      dueDate, 
      tags, 
      estimatedTime 
    } = req.body;

    // Validation
    if (!title || title.trim() === '') {
      return res.status(400).json({ error: 'Task title is required' });
    }

    if (title.length > 100) {
      return res.status(400).json({ error: 'Title cannot exceed 100 characters' });
    }

    if (description && description.length > 500) {
      return res.status(400).json({ error: 'Description cannot exceed 500 characters' });
    }

    if (status && !['Pending', 'In Progress', 'Completed'].includes(status)) {
      return res.status(400).json({ error: 'Invalid status value' });
    }

    if (priority && !['Low', 'Medium', 'High', 'Urgent'].includes(priority)) {
      return res.status(400).json({ error: 'Invalid priority value' });
    }

    if (category && !['Work', 'Personal', 'Shopping', 'Health', 'Education', 'Finance', 'Other'].includes(category)) {
      return res.status(400).json({ error: 'Invalid category value' });
    }

    if (dueDate) {
      const dueDateObj = new Date(dueDate);
      if (isNaN(dueDateObj.getTime())) {
        return res.status(400).json({ error: 'Invalid due date format' });
      }
    }

    if (estimatedTime && (estimatedTime < 0 || estimatedTime > 480)) {
      return res.status(400).json({ error: 'Estimated time must be between 0 and 480 minutes' });
    }

    const task = new Task({
      title: title.trim(),
      description: description ? description.trim() : '',
      status: status || 'Pending',
      priority: priority || 'Medium',
      category: category || 'Other',
      dueDate: dueDate ? new Date(dueDate) : null,
      tags: tags && Array.isArray(tags) ? tags.map(tag => tag.trim()).filter(tag => tag.length > 0) : [],
      estimatedTime: estimatedTime || null
    });

    const savedTask = await task.save();
    res.status(201).json(savedTask);
  } catch (error) {
    console.error('Error creating task:', error);
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }
    res.status(500).json({ error: 'Failed to create task', message: error.message });
  }
});

// PUT /api/tasks/:id - Update an existing task
router.put('/:id', async (req, res) => {
  try {
    const { 
      title, 
      description, 
      status, 
      priority, 
      category, 
      dueDate, 
      tags, 
      estimatedTime,
      actualTime 
    } = req.body;
    const updateData = {};

    // Validation and field updates
    if (title !== undefined) {
      if (!title || title.trim() === '') {
        return res.status(400).json({ error: 'Task title is required' });
      }
      if (title.length > 100) {
        return res.status(400).json({ error: 'Title cannot exceed 100 characters' });
      }
      updateData.title = title.trim();
    }

    if (description !== undefined) {
      if (description && description.length > 500) {
        return res.status(400).json({ error: 'Description cannot exceed 500 characters' });
      }
      updateData.description = description ? description.trim() : '';
    }

    if (status !== undefined) {
      if (!['Pending', 'In Progress', 'Completed'].includes(status)) {
        return res.status(400).json({ error: 'Invalid status value' });
      }
      updateData.status = status;
    }

    if (priority !== undefined) {
      if (!['Low', 'Medium', 'High', 'Urgent'].includes(priority)) {
        return res.status(400).json({ error: 'Invalid priority value' });
      }
      updateData.priority = priority;
    }

    if (category !== undefined) {
      if (!['Work', 'Personal', 'Shopping', 'Health', 'Education', 'Finance', 'Other'].includes(category)) {
        return res.status(400).json({ error: 'Invalid category value' });
      }
      updateData.category = category;
    }

    if (dueDate !== undefined) {
      if (dueDate) {
        const dueDateObj = new Date(dueDate);
        if (isNaN(dueDateObj.getTime())) {
          return res.status(400).json({ error: 'Invalid due date format' });
        }
        updateData.dueDate = dueDateObj;
      } else {
        updateData.dueDate = null;
      }
    }

    if (tags !== undefined) {
      if (Array.isArray(tags)) {
        updateData.tags = tags.map(tag => tag.trim()).filter(tag => tag.length > 0);
      } else {
        updateData.tags = [];
      }
    }

    if (estimatedTime !== undefined) {
      if (estimatedTime < 0 || estimatedTime > 480) {
        return res.status(400).json({ error: 'Estimated time must be between 0 and 480 minutes' });
      }
      updateData.estimatedTime = estimatedTime;
    }

    if (actualTime !== undefined) {
      if (actualTime < 0) {
        return res.status(400).json({ error: 'Actual time cannot be negative' });
      }
      updateData.actualTime = actualTime;
    }

    if (Object.keys(updateData).length === 0) {
      return res.status(400).json({ error: 'No valid fields to update' });
    }

    const task = await Task.findByIdAndUpdate(
      req.params.id,
      updateData,
      { new: true, runValidators: true }
    );

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json(task);
  } catch (error) {
    console.error('Error updating task:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }
    if (error.name === 'ValidationError') {
      const errors = Object.values(error.errors).map(err => err.message);
      return res.status(400).json({ error: 'Validation failed', details: errors });
    }
    res.status(500).json({ error: 'Failed to update task', message: error.message });
  }
});

// DELETE /api/tasks/:id - Delete a task
router.delete('/:id', async (req, res) => {
  try {
    const task = await Task.findByIdAndDelete(req.params.id);

    if (!task) {
      return res.status(404).json({ error: 'Task not found' });
    }

    res.status(200).json({ 
      message: 'Task deleted successfully',
      deletedTask: task
    });
  } catch (error) {
    console.error('Error deleting task:', error);
    if (error.name === 'CastError') {
      return res.status(400).json({ error: 'Invalid task ID format' });
    }
    res.status(500).json({ error: 'Failed to delete task', message: error.message });
  }
});

// DELETE /api/tasks - Delete multiple tasks (bulk delete)
router.delete('/', async (req, res) => {
  try {
    const { taskIds } = req.body;

    if (!taskIds || !Array.isArray(taskIds) || taskIds.length === 0) {
      return res.status(400).json({ error: 'Task IDs array is required' });
    }

    const result = await Task.deleteMany({ _id: { $in: taskIds } });

    res.status(200).json({
      message: 'Tasks deleted successfully',
      deletedCount: result.deletedCount
    });
  } catch (error) {
    console.error('Error deleting tasks:', error);
    res.status(500).json({ error: 'Failed to delete tasks', message: error.message });
  }
});

module.exports = router;
