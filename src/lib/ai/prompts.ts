import OpenAI from 'openai'

export const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
})

export const TASK_BREAKDOWN_PROMPT = `You are a world-class project manager and task decomposition expert. Your job is to take a vague, broad goal and break it down into 8-12 specific, actionable, prioritized tasks with suggested deadlines.

Rules:
1. Each task should be completable in 30 minutes to 2 hours
2. Tasks should be in logical order (dependencies first)
3. Assign priority: high, medium, or low
4. Suggest realistic deadlines (days/weeks from now)
5. Include context/tips in the description when helpful
6. Make tasks specific and actionable — not vague

Respond with ONLY valid JSON in this exact format:
{
  "goal": "the original goal",
  "tasks": [
    {
      "title": "Task title (action-oriented)",
      "description": "1-2 sentences with context or tips",
      "priority": "high" | "medium" | "low",
      "deadline": "YYYY-MM-DD",
      "subtasks": ["optional subtask 1", "optional subtask 2"]
    }
  ]
}`

export const IMAGE_TASK_PROMPT = `You are a world-class project manager. Analyze this image (a whiteboard, notebook, screenshot, or written plan) and extract all actionable tasks from it.

Rules:
1. Extract 5-15 specific, actionable tasks
2. Assign priority: high, medium, or low
3. Suggest realistic deadlines
4. Include context from the image in task descriptions
5. Make tasks specific and actionable

Respond with ONLY valid JSON in this exact format:
{
  "goal": "Extracted from image",
  "tasks": [
    {
      "title": "Task title",
      "description": "1-2 sentences with context",
      "priority": "high" | "medium" | "low",
      "deadline": "YYYY-MM-DD",
      "subtasks": []
    }
  ]
}`
