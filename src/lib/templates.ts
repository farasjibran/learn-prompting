import { PromptTemplate, TEMPLATES } from "content/templates/templates-data";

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
