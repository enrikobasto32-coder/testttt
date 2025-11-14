
import React, { useState, useEffect, useCallback } from 'react';
import { KanbanBoard } from './components/KanbanBoard';
import { AiAssistant } from './components/AiAssistant';
import { TaskModal } from './components/TaskModal';
import { Task, Status } from './types';
import { STATUSES } from './constants';
import { generateSubtasks, summarizeProject, suggestNextStep } from './services/geminiService';
import { SparklesIcon } from './components/icons/SparklesIcon';

// Mock initial data
const initialTasks: Task[] = [
  { id: '1', title: 'Design Landing Page', description: 'Create mockups and wireframes for the new landing page.', status: 'To Do' },
  { id: '2', title: 'Develop API Endpoints', description: 'Set up Node.js server and create necessary API endpoints for user authentication.', status: 'To Do' },
  { id: '3', title: 'Setup React Environment', description: 'Initialize a new React project with TypeScript and Tailwind CSS.', status: 'In Progress' },
  { id: '4', title: 'Component Library Integration', description: 'Integrate a UI component library like ShadCN or MUI.', status: 'In Progress' },
  { id: '5', title: 'Deploy Staging Environment', description: 'Configure CI/CD pipeline and deploy the app to a staging server.', status: 'Done' },
  { id: '6', title: 'User Testing & Feedback', description: 'Conduct user testing sessions and gather feedback for improvements.', status: 'Done' },
];

const App: React.FC = () => {
  const [tasks, setTasks] = useState<Task[]>(initialTasks);
  const [selectedTask, setSelectedTask] = useState<Task | null>(null);
  const [isModalOpen, setIsModalOpen] = useState(false);

  const handleAddTask = (title: string, description: string, status: Status) => {
    const newTask: Task = {
      id: `${Date.now()}`,
      title,
      description,
      status,
    };
    setTasks((prevTasks) => [...prevTasks, newTask]);
  };
  
  const handleUpdateTask = (updatedTask: Task) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) => (task.id === updatedTask.id ? updatedTask : task))
    );
    closeModal();
  };

  const handleDeleteTask = (taskId: string) => {
    setTasks((prevTasks) => prevTasks.filter((task) => task.id !== taskId));
    closeModal();
  };
  
  const handleStatusChange = (taskId: string, newStatus: Status) => {
    setTasks((prevTasks) =>
      prevTasks.map((task) =>
        task.id === taskId ? { ...task, status: newStatus } : task
      )
    );
  };

  const openModal = (task: Task) => {
    setSelectedTask(task);
    setIsModalOpen(true);
  };

  const closeModal = () => {
    setSelectedTask(null);
    setIsModalOpen(false);
  };

  const handleGenerateSubtasks = async (parentTask: Task) => {
    const newSubtasks = await generateSubtasks(parentTask.title, parentTask.description);
    if (newSubtasks) {
      const formattedSubtasks: Task[] = newSubtasks.map((sub, index) => ({
        id: `${Date.now()}-${index}`,
        title: sub.title,
        description: `Subtask for: "${parentTask.title}"`,
        status: 'To Do',
      }));
      setTasks(prev => [...prev, ...formattedSubtasks]);
      return true;
    }
    return false;
  };

  return (
    <div className="min-h-screen w-full bg-zinc-900 text-white p-4 sm:p-6 lg:p-8 font-sans">
      <header className="flex flex-col sm:flex-row justify-between items-center mb-8 gap-4">
        <div className="flex items-center gap-3">
          <SparklesIcon className="w-8 h-8 text-violet-400" />
          <h1 className="text-3xl font-bold text-zinc-100">Gemini Project Manager</h1>
        </div>
        <AiAssistant 
          tasks={tasks}
          onSummarize={summarizeProject}
          onSuggestNextStep={suggestNextStep}
        />
      </header>
      
      <main>
        <KanbanBoard 
          tasks={tasks}
          statuses={STATUSES}
          onAddTask={handleAddTask}
          onStatusChange={handleStatusChange}
          onTaskClick={openModal}
        />
      </main>

      {isModalOpen && selectedTask && (
        <TaskModal 
          task={selectedTask} 
          onClose={closeModal} 
          onUpdate={handleUpdateTask}
          onDelete={handleDeleteTask}
          onGenerateSubtasks={handleGenerateSubtasks}
        />
      )}
    </div>
  );
};

export default App;
