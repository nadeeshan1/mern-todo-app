import React, { useState } from 'react';
import { motion } from 'framer-motion';
import './TodoForm.css';

function TodoForm({ onAdd }) {
  const [title, setTitle] = useState('');
  const [description, setDescription] = useState('');
  const [hours, setHours] = useState(0);
  const [minutes, setMinutes] = useState(0);

  const handleSubmit = (e) => {
    e.preventDefault();
    
    if (!title.trim()) return;

    onAdd({
      title,
      description,
      timer: {
        hours: parseInt(hours),
        minutes: parseInt(minutes),
        seconds: 0
      }
    });

    // Reset form
    setTitle('');
    setDescription('');
    setHours(0);
    setMinutes(0);
  };

  return (
    <motion.form 
      className="todo-form"
      onSubmit={handleSubmit}
      initial={{ scale: 0.9 }}
      animate={{ scale: 1 }}
      transition={{ duration: 0.3 }}
    >
      <input
        type="text"
        placeholder="Todo Title..."
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        required
      />
      
      <textarea
        placeholder="Description (optional)..."
        value={description}
        onChange={(e) => setDescription(e.target.value)}
        rows="3"
      />

      <div className="timer-inputs">
        <div className="timer-input">
          <label>Hours</label>
          <input
            type="number"
            min="0"
            value={hours}
            onChange={(e) => setHours(e.target.value)}
          />
        </div>
        <div className="timer-input">
          <label>Minutes</label>
          <input
            type="number"
            min="0"
            max="59"
            value={minutes}
            onChange={(e) => setMinutes(e.target.value)}
          />
        </div>
      </div>

      <motion.button 
        type="submit"
        whileHover={{ scale: 1.05 }}
        whileTap={{ scale: 0.95 }}
      >
        Add Todo
      </motion.button>
    </motion.form>
  );
}

export default TodoForm;