
import React, { useState } from 'react';
import { Task } from '../types';
import { SparklesIcon } from './icons/SparklesIcon';
import { XIcon } from './icons/XIcon';

interface AiAssistantProps {
  tasks: Task[];
  onSummarize: (tasks: Task[]) => Promise<string>;
  onSuggestNextStep: (tasks: Task[]) => Promise<string>;
}

export const AiAssistant: React.FC<AiAssistantProps> = ({ tasks, onSummarize, onSuggestNextStep }) => {
    const [isOpen, setIsOpen] = useState(false);
    const [isLoading, setIsLoading] = useState(false);
    const [result, setResult] = useState<string | null>(null);
    const [actionTitle, setActionTitle] = useState('');

    const handleAction = async (action: 'summarize' | 'suggest') => {
        setIsLoading(true);
        setResult(null);
        try {
            if (action === 'summarize') {
                setActionTitle('Project Summary');
                const summary = await onSummarize(tasks);
                setResult(summary);
            } else if (action === 'suggest') {
                setActionTitle('Suggested Next Step');
                const suggestion = await onSuggestNextStep(tasks);
                setResult(suggestion);
            }
        } catch (error) {
            console.error('AI Assistant Error:', error);
            setResult('Sorry, something went wrong.');
        } finally {
            setIsLoading(false);
        }
    };
    
    const closePopup = () => {
      setIsOpen(false);
      setResult(null);
    }
    
    if(!isOpen) {
        return (
             <button
                onClick={() => setIsOpen(true)}
                className="flex items-center gap-2 px-4 py-2 font-semibold text-white bg-violet-600 rounded-lg shadow-lg hover:bg-violet-700 transition-all duration-200 transform hover:scale-105"
            >
                <SparklesIcon className="w-5 h-5" />
                AI Assistant
            </button>
        )
    }

    return (
        <div className="fixed inset-0 z-50 flex items-center justify-center bg-black/60 backdrop-blur-sm" onClick={closePopup}>
            <div 
                className="bg-zinc-800 rounded-xl shadow-2xl w-full max-w-md m-4 border border-zinc-700 p-6 relative"
                onClick={(e) => e.stopPropagation()}
            >
                <button onClick={closePopup} className="absolute top-4 right-4 text-zinc-500 hover:text-white transition-colors">
                    <XIcon className="w-6 h-6" />
                </button>
                <div className="flex items-center gap-3 mb-4">
                    <SparklesIcon className="w-6 h-6 text-violet-400" />
                    <h2 className="text-xl font-bold">AI Assistant</h2>
                </div>

                {isLoading ? (
                    <div className="flex justify-center items-center h-32">
                        <svg className="animate-spin h-8 w-8 text-violet-400" xmlns="http://www.w3.org/2000/svg" fill="none" viewBox="0 0 24 24">
                            <circle className="opacity-25" cx="12" cy="12" r="10" stroke="currentColor" strokeWidth="4"></circle>
                            <path className="opacity-75" fill="currentColor" d="M4 12a8 8 0 018-8V0C5.373 0 0 5.373 0 12h4zm2 5.291A7.962 7.962 0 014 12H0c0 3.042 1.135 5.824 3 7.938l3-2.647z"></path>
                        </svg>
                    </div>
                ) : result ? (
                    <div>
                        <h3 className="font-semibold text-lg mb-2 text-zinc-200">{actionTitle}</h3>
                        <p className="text-zinc-300 bg-zinc-900/50 p-3 rounded-md border border-zinc-700 whitespace-pre-wrap">{result}</p>
                    </div>
                ) : (
                    <div className="flex flex-col gap-3">
                        <p className="text-zinc-400 text-sm">What can I help you with?</p>
                        <button onClick={() => handleAction('summarize')} className="w-full text-left p-3 bg-zinc-700/50 hover:bg-zinc-700 rounded-md transition-colors">
                            Summarize Project Status
                        </button>
                        <button onClick={() => handleAction('suggest')} className="w-full text-left p-3 bg-zinc-700/50 hover:bg-zinc-700 rounded-md transition-colors">
                            Suggest Next Step
                        </button>
                    </div>
                )}
            </div>
        </div>
    );
};
