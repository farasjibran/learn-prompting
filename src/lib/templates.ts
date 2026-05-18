export interface PromptTemplate {
  id: string;
  title: string;
  category: string;
  prompt: string;
  description: string;
  tokenCount: number;
  relatedModule?: string;
}

export const TEMPLATES: readonly PromptTemplate[] = [
  {
    id: "writing-blog-post",
    title: "Blog Post Writer",
    category: "Writing",
    prompt: `Role: Expert blog writer
Task: Write a 800-word blog post about [TOPIC]
Tone: Conversational but authoritative
Structure: Hook → 3 key points → actionable conclusion
Constraints: Use short paragraphs, include 1 data point per section, avoid jargon`,
    description: "Template untuk menulis blog post yang terstruktur dan engaging.",
    tokenCount: 58,
    relatedModule: "fundamentals/output-formatting",
  },
  {
    id: "coding-debug",
    title: "Code Debugger",
    category: "Coding",
    prompt: `Role: Senior [LANGUAGE] developer
Task: Analyze the code below and identify the bug
Input: [PASTE CODE]
Output format:
1. Bug location (line/function)
2. Root cause explanation
3. Fixed code with comment on what changed
Constraints: Only fix the bug, do not refactor`,
    description: "Template untuk debugging code dengan penjelasan root cause.",
    tokenCount: 72,
    relatedModule: "fundamentals/instruction-clarity",
  },
  {
    id: "analysis-summarize",
    title: "Document Summarizer",
    category: "Analysis",
    prompt: `Task: Summarize the following text
Input: [PASTE TEXT]
Output:
- 1-sentence TL;DR
- 3 key bullet points
- 1 actionable insight
Length: Max 150 words total
Language: Bahasa Indonesia`,
    description: "Template untuk merangkum dokumen panjang menjadi poin-poin kunci.",
    tokenCount: 65,
    relatedModule: "token-optimization/few-shot-compression",
  },
  {
    id: "token-system-prompt",
    title: "System Prompt Template",
    category: "Token Optimization",
    prompt: `System: You are a concise AI assistant. Always respond in under 200 words. Use bullet points for lists. Never repeat the user's question.

User: [YOUR QUESTION]`,
    description: "Contoh pemisahan system prompt dari user input untuk menghemat token.",
    tokenCount: 45,
    relatedModule: "token-optimization/system-vs-user-prompt",
  },
  {
    id: "writing-email",
    title: "Professional Email",
    category: "Writing",
    prompt: `Task: Write a professional email
Context: [SITUATION]
Recipient: [ROLE/NAME]
Purpose: [GOAL]
Tone: Professional, concise
Length: 3-4 paragraphs
Include: Clear subject line, call-to-action, polite closing`,
    description: "Template untuk menulis email profesional yang ringkas.",
    tokenCount: 62,
    relatedModule: "fundamentals/context-setting",
  },
  {
    id: "coding-api-docs",
    title: "API Documentation Generator",
    category: "Coding",
    prompt: `Task: Generate API documentation
Input: [PASTE ENDPOINT CODE OR DESCRIPTION]
Output format per endpoint:
## [METHOD] /[path]
- **Description**: One-line purpose
- **Params**: name, type, required?
- **Response**: status code + JSON shape
- **Example**: curl command`,
    description: "Template untuk membuat dokumentasi API dari code endpoint.",
    tokenCount: 85,
    relatedModule: "advanced/multi-step-workflows",
  },
  {
    id: "analysis-data-insights",
    title: "Data Insights Extractor",
    category: "Analysis",
    prompt: `Role: Data analyst
Task: Analyze the dataset description below
Input: [DATASET DESCRIPTION OR CSV SAMPLE]
Deliver:
1. 3 most interesting patterns
2. 1 potential anomaly
3. 2 recommended next analyses
Format: Bullet points only, no filler text`,
    description: "Template untuk mengekstrak insight dari dataset.",
    tokenCount: 78,
    relatedModule: "advanced/chain-of-thought",
  },
  {
    id: "token-few-shot",
    title: "Few-Shot Classifier",
    category: "Token Optimization",
    prompt: `Classify sentiment: positive, negative, neutral

Input: "Produk ini sangat bagus!" → Output: positive
Input: "Kecewa dengan pelayanannya." → Output: negative
Input: "Barang sudah sampai." → Output: neutral
Input: "[YOUR TEXT]" → Output:`,
    description: "Few-shot example untuk klasifikasi sentimen dengan token minimal.",
    tokenCount: 52,
    relatedModule: "token-optimization/few-shot-compression",
  },
];

const CATEGORIES = [...new Set(TEMPLATES.map((t) => t.category))];

export function getCategories(): readonly string[] {
  return CATEGORIES;
}

export function getTemplatesByCategory(
  category: string,
): readonly PromptTemplate[] {
  if (category === "all") {
    return TEMPLATES;
  }
  return TEMPLATES.filter((template) => template.category === category);
}

export function getTemplateById(id: string): PromptTemplate | undefined {
  return TEMPLATES.find((template) => template.id === id);
}
