
import React from 'react';
import { KanbanColumn } from './KanbanColumn';
import { Task, Status } from '../types';

interface KanbanBoardProps {
  tasks: Task[];
  statuses: Status[];
  onAddTask: (title: string, description: string, status: Status) => void;
  onStatusChange: (taskId: string, newStatus: Status) => void;
  onTaskClick: (task: Task) => void;
}

export const KanbanBoard: React.FC<KanbanBoardProps> = ({ tasks, statuses, onAddTask, onStatusChange, onTaskClick }) => {
  return (
    <div className="grid grid-cols-1 md:grid-cols-3 gap-6">
      {statuses.map((status) => (
        <KanbanColumn
          key={status}
          status={status}
          tasks={tasks.filter((task) => task.status === status)}
          onAddTask={onAddTask}
          onStatusChange={onStatusChange}
          onTaskClick={onTaskClick}
        />
      ))}
    </div>
  );
};
