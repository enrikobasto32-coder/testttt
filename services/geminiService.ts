
import { GoogleGenAI, Type } from "@google/genai";
import { Task } from '../types';

const API_KEY = process.env.API_KEY;

if (!API_KEY) {
  throw new Error("API_KEY environment variable not set");
}

const ai = new GoogleGenAI({ apiKey: API_KEY });

export const summarizeProject = async (tasks: Task[]): Promise<string> => {
  const taskCounts = tasks.reduce((acc, task) => {
    acc[task.status] = (acc[task.status] || 0) + 1;
    return acc;
  }, {} as Record<string, number>);

  const prompt = `
    Summarize the current project status based on the following task counts.
    Provide a brief, high-level overview.

    - To Do: ${taskCounts['To Do'] || 0}
    - In Progress: ${taskCounts['In Progress'] || 0}
    - Done: ${taskCounts['Done'] || 0}
  `;

  try {
    const response = await ai.models.generateContent({
        model: 'gemini-2.5-flash',
        contents: prompt,
    });
    return response.text;
  } catch (error) {
    console.error("Error summarizing project:", error);
    return "Could not summarize the project.";
  }
};


export const suggestNextStep = async (tasks: Task[]): Promise<string> => {
    const inProgressTasks = tasks.filter(t => t.status === 'In Progress').map(t => `- ${t.title}`).join('\n');
    const todoTasks = tasks.filter(t => t.status === 'To Do').map(t => `- ${t.title}`).join('\n');

    const prompt = `
        Given the current state of a software project, suggest the most logical and critical next step to focus on. 
        Consider potential blockers and dependencies.

        Tasks currently in progress:
        ${inProgressTasks.length > 0 ? inProgressTasks : 'None'}

        Tasks in the to-do list:
        ${todoTasks.length > 0 ? todoTasks : 'None'}

        What should be the next priority?
    `;

    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-pro', // Using a more powerful model for reasoning
            contents: prompt,
        });
        return response.text;
    } catch (error) {
        console.error("Error suggesting next step:", error);
        return "Could not suggest the next step.";
    }
}

export const generateSubtasks = async (taskTitle: string, taskDescription: string): Promise<{ title: string }[] | null> => {
    const prompt = `
        Break down the following project task into smaller, actionable subtasks.
        The subtasks should be clear, concise, and represent individual steps to complete the main task.

        Main Task Title: "${taskTitle}"
        Main Task Description: "${taskDescription || 'No description provided.'}"

        Provide the subtasks as a JSON array of objects, where each object has a "title" key.
    `;
    
    try {
        const response = await ai.models.generateContent({
            model: 'gemini-2.5-flash',
            contents: prompt,
            config: {
                responseMimeType: "application/json",
                responseSchema: {
                    type: Type.ARRAY,
                    items: {
                        type: Type.OBJECT,
                        properties: {
                            title: {
                                type: Type.STRING,
                                description: 'The title of the subtask.',
                            },
                        },
                        required: ['title']
                    },
                },
            },
        });
        
        const jsonStr = response.text.trim();
        const subtasks = JSON.parse(jsonStr);
        return subtasks;

    } catch (error) {
        console.error("Error generating subtasks:", error);
        return null;
    }
}
