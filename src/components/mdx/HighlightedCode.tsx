import { codeToHtml } from "shiki";

interface HighlightedCodeProps {
  readonly code: string;
  readonly language: string;
}

/**
 * Renders server-side Shiki highlighted code.
 * @param props - Component props.
 * @returns Highlighted HTML code block.
 */
export async function HighlightedCode({
  code,
  language,
}: HighlightedCodeProps) {
  const html = await codeToHtml(code, {
    lang: language,
    theme: "github-light",
  });

  return (
    <div
      className="overflow-x-auto text-body-sm [&_pre]:!m-0 [&_pre]:!bg-transparent [&_pre]:!p-0"
      dangerouslySetInnerHTML={{ __html: html }}
    />
  );
}
