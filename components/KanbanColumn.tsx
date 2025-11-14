
import React, { useState } from 'react';
import { TaskCard } from './TaskCard';
import { NewTaskForm } from './NewTaskForm';
import { Task, Status } from '../types';

interface KanbanColumnProps {
  status: Status;
  tasks: Task[];
  onAddTask: (title: string, description: string, status: Status) => void;
  onStatusChange: (taskId: string, newStatus: Status) => void;
  onTaskClick: (task: Task) => void;
}

const statusConfig: Record<Status, { color: string, title: string }> = {
    'To Do': { color: 'bg-blue-500', title: 'To Do' },
    'In Progress': { color: 'bg-yellow-500', title: 'In Progress' },
    'Done': { color: 'bg-green-500', title: 'Done' },
};


export const KanbanColumn: React.FC<KanbanColumnProps> = ({ status, tasks, onAddTask, onStatusChange, onTaskClick }) => {
  const [isDraggingOver, setIsDraggingOver] = useState(false);

  const handleDragOver = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    setIsDraggingOver(true);
  };

  const handleDragLeave = () => {
    setIsDraggingOver(false);
  };

  const handleDrop = (e: React.DragEvent<HTMLDivElement>) => {
    e.preventDefault();
    const taskId = e.dataTransfer.getData('taskId');
    if (taskId) {
      onStatusChange(taskId, status);
    }
    setIsDraggingOver(false);
  };
  
  const config = statusConfig[status];

  return (
    <div 
      className={`flex flex-col bg-zinc-800/50 rounded-lg p-4 transition-colors duration-300 ${isDraggingOver ? 'bg-zinc-700/50' : ''}`}
      onDragOver={handleDragOver}
      onDragLeave={handleDragLeave}
      onDrop={handleDrop}
    >
      <div className="flex items-center gap-3 mb-4 pb-2 border-b-2 border-zinc-700">
        <div className={`w-3 h-3 rounded-full ${config.color}`} />
        <h2 className="font-bold text-lg text-zinc-200">{config.title}</h2>
        <span className="ml-auto text-sm font-medium bg-zinc-700 text-zinc-300 rounded-full px-2 py-0.5">
          {tasks.length}
        </span>
      </div>

      <div className="flex flex-col gap-4 overflow-y-auto min-h-[200px] flex-grow">
        {tasks.map((task) => (
          <TaskCard key={task.id} task={task} onClick={() => onTaskClick(task)} />
        ))}
      </div>
      
      {status === 'To Do' && (
        <div className="mt-4">
           <NewTaskForm onAddTask={(title, description) => onAddTask(title, description, 'To Do')} />
        </div>
      )}
    </div>
  );
};
