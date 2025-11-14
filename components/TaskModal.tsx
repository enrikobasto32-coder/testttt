
import React, { useState } from 'react';
import { Task } from '../types';
import { XIcon } from './icons/XIcon';
import { SparklesIcon } from './icons/SparklesIcon';

interface TaskModalProps {
  task: Task;
  onClose: () => void;
  onUpdate: (task: Task) => void;
  onDelete: (taskId: string) => void;
  onGenerateSubtasks: (parentTask: Task) => Promise<boolean>;
}

export const TaskModal: React.FC<TaskModalProps> = ({ task, onClose, onUpdate, onDelete, onGenerateSubtasks }) => {
  const [title, setTitle] = useState(task.title);
  const [description, setDescription] = useState(task.description);
  const [isGenerating, setIsGenerating] = useState(false);
  const [showSuccess, setShowSuccess] = useState(false);
  const [showError, setShowError] = useState(false);

  const handleSave = () => {
    onUpdate({ ...task, title, description });
  };

  const handleSubtaskGeneration = async () => {
    setIsGenerating(true);
    setShowSuccess(false);
    setShowError(false);
    const success = await onGenerateSubtasks(task);
    if(success) {
        setShowSuccess(true);
        setTimeout(() => setShowSuccess(false), 3000);
    } else {
        setShowError(true);
        setTimeout(() => setShowError(false), 3000);
    }
    setIsGenerating(false);
  };


  return (
    <div 
      className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm"
      onClick={onClose}
    >
      <div 
        className="bg-zinc-800 rounded-xl shadow-2xl w-full max-w-lg m-4 border border-zinc-700 relative"
        onClick={(e) => e.stopPropagation()}
      >
        <button onClick={onClose} className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors">
          <XIcon className="w-6 h-6" />
        </button>

        <div className="p-8">
            <input
                type="text"
                value={title}
                onChange={(e) => setTitle(e.target.value)}
                className="w-full bg-transparent text-2xl font-bold text-white focus:outline-none mb-2"
            />

            <textarea
                value={description}
                onChange={(e) => setDescription(e.target.value)}
                rows={5}
                placeholder="Add a description..."
                className="w-full bg-zinc-900/50 p-3 rounded-md text-zinc-300 focus:outline-none focus:ring-2 focus:ring-violet-500 border border-zinc-700 resize-none"
            />
        </div>
        
        <div className="px-8 pb-8 flex flex-col sm:flex-row justify-between items-center gap-4">
            <button
                onClick={handleSubtaskGeneration}
                disabled={isGenerating}
                className="w-full sm:w-auto flex items-center justify-center gap-2 px-4 py-2 text-sm font-medium text-white bg-violet-600 rounded-md hover:bg-violet-700 transition-colors disabled:bg-violet-900 disabled:cursor-not-allowed"
            >
                {isGenerating ? (
                    <>
                        <svg className="animate-spin -ml-1 mr-3 h-5 w-5 text-white" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                        Generating...
                    </>
                ) : (
                    <>
                        <SparklesIcon className="w-5 h-5" />
                        Generate Subtasks
                    </>
                )}
            </button>
            <div className="flex items-center gap-2">
                <button
                    onClick={() => onDelete(task.id)}
                    className="px-4 py-2 text-sm font-medium text-red-400 hover:bg-red-500/10 rounded-md transition-colors"
                >
                    Delete
                </button>
                <button
                    onClick={handleSave}
                    className="px-4 py-2 text-sm font-medium text-white bg-zinc-700 hover:bg-zinc-600 rounded-md transition-colors"
                >
                    Save Changes
                </button>
            </div>
        </div>
        {showSuccess && <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-green-500 text-white px-4 py-1 rounded-full text-sm">Subtasks generated!</div>}
        {showError && <div className="absolute bottom-4 left-1/2 -translate-x-1/2 bg-red-500 text-white px-4 py-1 rounded-full text-sm">Failed to generate subtasks.</div>}
      </div>
    </div>
  );
};
