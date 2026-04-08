import React, { useState, useEffect } from 'react';
import { motion } from 'framer-motion';
import { FaTrash, FaCheck, FaClock } from 'react-icons/fa';
import './TodoItem.css';

function TodoItem({ todo, onUpdate, onDelete }) {
  const [timeLeft, setTimeLeft] = useState(null);
  const [isRunning, setIsRunning] = useState(false);

  useEffect(() => {
    if (todo.timer && !timeLeft) {
      const total = 
        todo.timer.hours * 3600 + 
        todo.timer.minutes * 60 + 
        todo.timer.seconds;
      setTimeLeft(total);
    }
  }, [todo.timer, timeLeft]);

  useEffect(() => {
    let interval;
    if (isRunning && timeLeft > 0) {
      interval = setInterval(() => {
        setTimeLeft(prev => prev - 1);
      }, 1000);
    } else if (timeLeft === 0) {
      setIsRunning(false);
      alert(`⏰ Time's up for: ${todo.title}`);
    }
    return () => clearInterval(interval);
  }, [isRunning, timeLeft, todo.title]);

  const formatTime = (seconds) => {
    const h = Math.floor(seconds / 3600);
    const m = Math.floor((seconds % 3600) / 60);
    const s = seconds % 60;
    return `${h.toString().padStart(2, '0')}:${m.toString().padStart(2, '0')}:${s.toString().padStart(2, '0')}`;
  };

  const handleToggle = () => {
    onUpdate(todo._id, { completed: !todo.completed });
  };

  const handleDelete = () => {
    if (window.confirm('Are you sure you want to delete this todo?')) {
      onDelete(todo._id);
    }
  };

  return (
    <motion.div
      className={`todo-item ${todo.completed ? 'completed' : ''}`}
      initial={{ opacity: 0, x: -100 }}
      animate={{ opacity: 1, x: 0 }}
      exit={{ opacity: 0, x: 100 }}
      transition={{ duration: 0.3 }}
      layout
    >
      <div className="todo-content">
        <motion.button
          className="checkbox"
          onClick={handleToggle}
          whileHover={{ scale: 1.1 }}
          whileTap={{ scale: 0.9 }}
        >
          {todo.completed && <FaCheck />}
        </motion.button>

        <div className="todo-text">
          <h3>{todo.title}</h3>
          {todo.description && <p>{todo.description}</p>}
          
          {timeLeft !== null && (
            <div className="timer-display">
              <FaClock />
              <span>{formatTime(timeLeft)}</span>
              <button 
                onClick={() => setIsRunning(!isRunning)}
                className="timer-btn"
              >
                {isRunning ? 'Pause' : 'Start'}
              </button>
            </div>
          )}
        </div>
      </div>

      <motion.button
        className="delete-btn"
        onClick={handleDelete}
        whileHover={{ scale: 1.1, rotate: 10 }}
        whileTap={{ scale: 0.9 }}
      >
        <FaTrash />
      </motion.button>
    </motion.div>
  );
}

export default TodoItem;