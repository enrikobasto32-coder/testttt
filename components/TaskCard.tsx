
import React from 'react';
import { Task } from '../types';

interface TaskCardProps {
  task: Task;
  onClick: () => void;
}

export const TaskCard: React.FC<TaskCardProps> = ({ task, onClick }) => {
  const handleDragStart = (e: React.DragEvent<HTMLDivElement>) => {
    e.dataTransfer.setData('taskId', task.id);
  };

  return (
    <div
      draggable
      onDragStart={handleDragStart}
      onClick={onClick}
      className="bg-zinc-800 p-4 rounded-lg shadow-md cursor-grab active:cursor-grabbing hover:bg-zinc-700/80 transition-all duration-200 border border-zinc-700"
    >
      <h3 className="font-semibold text-zinc-100">{task.title}</h3>
      <p className="text-sm text-zinc-400 mt-1 truncate">{task.description}</p>
    </div>
  );
};
