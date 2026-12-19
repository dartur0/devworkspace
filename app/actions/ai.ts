'use server';

import OpenAI from 'openai';

const openai = new OpenAI({
  apiKey: process.env.OPENAI_API_KEY,
});

const MODEL = process.env.OPENAI_MODEL ?? 'gpt-5.6-terra';
const MAX_CODE_LENGTH = 4000;

function normalizeTags(value: unknown): string[] {
  if (!Array.isArray(value)) return [];
  const tags = value
    .filter((t): t is string => typeof t === 'string')
    .map((t) => t.trim().toLowerCase().replace(/^#/, '').replace(/\s+/g, '-'))
    .filter((t) => t.length > 0 && t.length <= 30);
  return [...new Set(tags)].slice(0, 5);
}

export async function generateTagsWithAI(code: string): Promise<string[]> {
  if (!code || code.trim().length === 0) return [];

  try {
    const response = await openai.chat.completions.create({
      model: MODEL,
      messages: [
        {
          role: 'system',
          content:
            'You label code snippets. Return ONLY a JSON array of 3-5 lowercase tags (strings, no # symbol). ' +
            'Include the programming language, the main concept or pattern, and the use case. ' +
            'Example: ["typescript", "debounce", "performance"].',
        },
        { role: 'user', content: code.slice(0, MAX_CODE_LENGTH) },
      ],
    });

    const raw = response.choices[0]?.message?.content ?? '[]';
    const match = raw.match(/\[[\s\S]*\]/);
    return match ? normalizeTags(JSON.parse(match[0])) : [];
  } catch (error) {
    console.error('AI Tag Generation Error:', error);
    return [];
  }
}