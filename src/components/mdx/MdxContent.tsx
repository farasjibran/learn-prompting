import * as runtime from "react/jsx-runtime";
import { evaluate } from "@mdx-js/mdx";
import { useMDXComponents } from "@/mdx-components";
import remarkGfm from "remark-gfm";

interface MdxContentProps {
  readonly content: string;
}

interface MdxModule {
  readonly default: React.ComponentType;
}

/**
 * Evaluates trusted local MDX content with shared component mappings.
 * @param props - Component props.
 * @returns Rendered MDX content.
 */
export async function MdxContent({ content }: MdxContentProps) {
  const mdxModule = await evaluate(content, {
    ...runtime,
    remarkPlugins: [remarkGfm],
    useMDXComponents: () => useMDXComponents({}),
  }) as MdxModule;
  const Content = mdxModule.default;

  return <Content />;
}
