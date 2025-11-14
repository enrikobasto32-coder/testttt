
import React, { useState } from 'react';
import { PlusIcon } from './icons/PlusIcon';

interface NewTaskFormProps {
  onAddTask: (title: string, description: string) => void;
}

export const NewTaskForm: React.FC<NewTaskFormProps> = ({ onAddTask }) => {
  const [isEditing, setIsEditing] = useState(false);
  const [title, setTitle] = useState('');

  const handleSubmit = (e: React.FormEvent) => {
    e.preventDefault();
    if (title.trim()) {
      onAddTask(title.trim(), ''); // Empty description for new tasks via this form
      setTitle('');
      setIsEditing(false);
    }
  };

  if (!isEditing) {
    return (
      <button
        onClick={() => setIsEditing(true)}
        className="flex items-center justify-center w-full gap-2 px-3 py-2 text-sm text-zinc-400 hover:text-white hover:bg-zinc-700/50 rounded-md transition-colors"
      >
        <PlusIcon className="w-4 h-4" />
        Add new task
      </button>
    );
  }

  return (
    <form onSubmit={handleSubmit} className="w-full">
      <input
        autoFocus
        value={title}
        onChange={(e) => setTitle(e.target.value)}
        onBlur={() => { if(!title.trim()) setIsEditing(false)}}
        placeholder="Enter task title..."
        className="w-full p-2 bg-zinc-900 border border-zinc-700 rounded-md focus:outline-none focus:ring-2 focus:ring-violet-500"
      />
      <div className="flex items-center justify-end gap-2 mt-2">
         <button 
            type="button" 
            onClick={() => setIsEditing(false)}
            className="px-3 py-1 text-sm rounded-md text-zinc-300 hover:bg-zinc-700"
        >
            Cancel
        </button>
        <button 
            type="submit"
            className="px-3 py-1 text-sm bg-violet-600 hover:bg-violet-700 rounded-md text-white"
        >
            Add
        </button>
      </div>
    </form>
  );
};
