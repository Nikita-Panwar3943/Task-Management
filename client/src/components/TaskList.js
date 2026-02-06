import React, { useState } from 'react';
import { Edit2, Trash2, CheckCircle, Clock, AlertCircle, Calendar, Tag, Flag, ChevronDown, ChevronUp } from 'lucide-react';

const TaskList = ({ tasks, onEdit, onDelete, onUpdate }) => {
  const [updatingTasks, setUpdatingTasks] = useState(new Set());
  const [expandedTasks, setExpandedTasks] = useState(new Set());

  const getStatusIcon = (status) => {
    switch (status) {
      case 'Completed':
        return <CheckCircle size={16} className="text-green-600" />;
      case 'In Progress':
        return <Clock size={16} className="text-blue-600" />;
      default:
        return <AlertCircle size={16} className="text-yellow-600" />;
    }
  };

  const getPriorityIcon = (priority) => {
    switch (priority) {
      case 'Urgent':
        return <Flag size={14} className="text-red-600" />;
      case 'High':
        return <Flag size={14} className="text-orange-600" />;
      case 'Medium':
        return <Flag size={14} className="text-yellow-600" />;
      default:
        return <Flag size={14} className="text-blue-600" />;
    }
  };

  const getStatusColor = (status) => {
    switch (status) {
      case 'Completed':
        return 'status-completed';
      case 'In Progress':
        return 'status-in-progress';
      default:
        return 'status-pending';
    }
  };

  const getPriorityColor = (priority) => {
    switch (priority) {
      case 'Urgent':
        return 'priority-urgent';
      case 'High':
        return 'priority-high';
      case 'Medium':
        return 'priority-medium';
      default:
        return 'priority-low';
    }
  };

  const getCategoryColor = (category) => {
    switch (category) {
      case 'Work':
        return 'category-work';
      case 'Personal':
        return 'category-personal';
      case 'Shopping':
        return 'category-shopping';
      case 'Health':
        return 'category-health';
      case 'Education':
        return 'category-education';
      case 'Finance':
        return 'category-finance';
      default:
        return 'category-other';
    }
  };

  const isOverdue = (dueDate, status) => {
    if (!dueDate || status === 'Completed') return false;
    return new Date(dueDate) < new Date();
  };

  const formatDate = (dateString) => {
    const date = new Date(dateString);
    return date.toLocaleDateString('en-US', {
      month: 'short',
      day: 'numeric',
      year: 'numeric'
    });
  };

  const formatTime = (minutes) => {
    if (!minutes) return '';
    if (minutes < 60) return `${minutes}m`;
    const hours = Math.floor(minutes / 60);
    const mins = minutes % 60;
    return `${hours}h ${mins}m`;
  };

  const handleStatusChange = async (taskId, newStatus) => {
    setUpdatingTasks(prev => new Set(prev).add(taskId));
    try {
      await onUpdate(taskId, { status: newStatus });
    } finally {
      setUpdatingTasks(prev => {
        const newSet = new Set(prev);
        newSet.delete(taskId);
        return newSet;
      });
    }
  };

  const handleDelete = async (taskId) => {
    if (window.confirm('Are you sure you want to delete this task?')) {
      await onDelete(taskId);
    }
  };

  const toggleTaskExpansion = (taskId) => {
    setExpandedTasks(prev => {
      const newSet = new Set(prev);
      if (newSet.has(taskId)) {
        newSet.delete(taskId);
      } else {
        newSet.add(taskId);
      }
      return newSet;
    });
  };

  if (tasks.length === 0) {
    return (
      <div className="text-center py-12">
        <div className="text-gray-400 mb-4">
          <AlertCircle size={48} className="mx-auto" />
        </div>
        <h3 className="text-lg font-medium text-gray-900 mb-2 dark:text-gray-100">No tasks found</h3>
        <p className="text-gray-600 dark:text-gray-400">Create your first task to get started!</p>
      </div>
    );
  }

  return (
    <div className="space-y-4">
      {tasks.map((task) => (
        <div
          key={task._id}
          className="card task-card fade-in dark:bg-gray-800 dark:border-gray-700"
        >
          <div className="flex items-start justify-between">
            <div className="flex-1 min-w-0">
              {/* Main task info */}
              <div className="flex items-center gap-3 mb-2">
                <h3 className="text-lg font-medium text-gray-900 truncate dark:text-gray-100">
                  {task.title}
                </h3>
                
                {/* Status Badge */}
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getStatusColor(task.status)}`}>
                  {getStatusIcon(task.status)}
                  {task.status}
                </span>
                
                {/* Priority Badge */}
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getPriorityColor(task.priority)}`}>
                  {getPriorityIcon(task.priority)}
                  {task.priority}
                </span>
                
                {/* Category Badge */}
                <span className={`inline-flex items-center gap-1 px-2 py-1 rounded-full text-xs font-medium ${getCategoryColor(task.category)}`}>
                  {task.category}
                </span>
              </div>
              
              {/* Description */}
              {task.description && (
                <p className="text-gray-600 mb-3 line-clamp-2 dark:text-gray-300">
                  {task.description}
                </p>
              )}

              {/* Tags */}
              {task.tags && task.tags.length > 0 && (
                <div className="flex flex-wrap gap-1 mb-3">
                  {task.tags.map((tag, index) => (
                    <span
                      key={index}
                      className="task-tag flex items-center gap-1"
                    >
                      <Tag size={10} />
                      {tag}
                    </span>
                  ))}
                </div>
              )}

              {/* Meta information */}
              <div className="flex items-center gap-4 text-sm text-gray-500 dark:text-gray-400 mb-3">
                <div>
                  Created: {formatDate(task.createdAt)}
                </div>
                {task.updatedAt !== task.createdAt && (
                  <div>
                    Updated: {formatDate(task.updatedAt)}
                  </div>
                )}
              </div>

              {/* Due date and time info */}
              {(task.dueDate || task.estimatedTime) && (
                <div className="flex items-center gap-4 text-sm mb-3">
                  {task.dueDate && (
                    <div className={`flex items-center gap-1 ${isOverdue(task.dueDate, task.status) ? 'text-red-600 font-medium' : 'text-gray-600 dark:text-gray-400'}`}>
                      <Calendar size={14} />
                      Due: {formatDate(task.dueDate)}
                      {isOverdue(task.dueDate, task.status) && (
                        <span className="text-xs bg-red-100 text-red-800 px-1 rounded dark:bg-red-900 dark:text-red-200">
                          OVERDUE
                        </span>
                      )}
                    </div>
                  )}
                  {task.estimatedTime && (
                    <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <Clock size={14} />
                      Est: {formatTime(task.estimatedTime)}
                    </div>
                  )}
                  {task.actualTime && (
                    <div className="flex items-center gap-1 text-gray-600 dark:text-gray-400">
                      <Clock size={14} />
                      Actual: {formatTime(task.actualTime)}
                    </div>
                  )}
                </div>
              )}

              {/* Expand/Collapse button for additional details */}
              {(task.tags && task.tags.length > 0) || task.description || task.dueDate || task.estimatedTime ? (
                <button
                  onClick={() => toggleTaskExpansion(task._id)}
                  className="text-xs text-primary-600 hover:text-primary-700 dark:text-primary-400 dark:hover:text-primary-300 flex items-center gap-1"
                >
                  {expandedTasks.has(task._id) ? (
                    <>
                      <ChevronUp size={14} />
                      Show less
                    </>
                  ) : (
                    <>
                      <ChevronDown size={14} />
                      Show more
                    </>
                  )}
                </button>
              ) : null}
            </div>

            {/* Action buttons */}
            <div className="flex items-center gap-2 ml-4">
              {/* Status Change Dropdown */}
              <select
                value={task.status}
                onChange={(e) => handleStatusChange(task._id, e.target.value)}
                disabled={updatingTasks.has(task._id)}
                className="select text-sm w-auto"
              >
                <option value="Pending">Pending</option>
                <option value="In Progress">In Progress</option>
                <option value="Completed">Completed</option>
              </select>

              {/* Edit Button */}
              <button
                onClick={() => onEdit(task)}
                className="p-2 text-gray-600 hover:text-primary-600 hover:bg-primary-50 rounded-lg transition-colors dark:text-gray-400 dark:hover:text-primary-400 dark:hover:bg-primary-900"
                title="Edit task"
              >
                <Edit2 size={16} />
              </button>

              {/* Delete Button */}
              <button
                onClick={() => handleDelete(task._id)}
                className="p-2 text-gray-600 hover:text-red-600 hover:bg-red-50 rounded-lg transition-colors dark:text-gray-400 dark:hover:text-red-400 dark:hover:bg-red-900"
                title="Delete task"
              >
                <Trash2 size={16} />
              </button>
            </div>
          </div>

          {/* Expanded content */}
          {expandedTasks.has(task._id) && (
            <div className="mt-4 pt-4 border-t border-gray-200 dark:border-gray-700">
              <div className="grid grid-cols-1 md:grid-cols-2 gap-4 text-sm">
                <div>
                  <span className="font-medium text-gray-700 dark:text-gray-300">Task ID:</span>
                  <span className="ml-2 text-gray-600 dark:text-gray-400 font-mono text-xs">
                    {task._id}
                  </span>
                </div>
                {task.createdAt && (
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Created:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">
                      {new Date(task.createdAt).toLocaleString()}
                    </span>
                  </div>
                )}
                {task.updatedAt && task.updatedAt !== task.createdAt && (
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Last Updated:</span>
                    <span className="ml-2 text-gray-600 dark:text-gray-400">
                      {new Date(task.updatedAt).toLocaleString()}
                    </span>
                  </div>
                )}
                {task.dueDate && (
                  <div>
                    <span className="font-medium text-gray-700 dark:text-gray-300">Due Date:</span>
                    <span className={`ml-2 ${isOverdue(task.dueDate, task.status) ? 'text-red-600 font-medium' : 'text-gray-600 dark:text-gray-400'}`}>
                      {new Date(task.dueDate).toLocaleString()}
                    </span>
                  </div>
                )}
              </div>
            </div>
          )}
        </div>
      ))}
    </div>
  );
};

export default TaskList;
