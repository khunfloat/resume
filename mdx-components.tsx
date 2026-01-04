import Link from "next/link";
import { ComponentPropsWithoutRef } from "react";
import { highlight } from "sugar-high";

type HeadingProps = ComponentPropsWithoutRef<"h1">;
type ParagraphProps = ComponentPropsWithoutRef<"p">;
type ListProps = ComponentPropsWithoutRef<"ul">;
type ListItemProps = ComponentPropsWithoutRef<"li">;
type AnchorProps = ComponentPropsWithoutRef<"a">;
type BlockquoteProps = ComponentPropsWithoutRef<"blockquote">;

export const components = {
  h1: (props: HeadingProps) => (
    <h1
      className="mt-8 mb-4 text-2xl font-semibold tracking-tight text-foreground"
      {...props}
    />
  ),

  h2: (props: HeadingProps) => (
    <h2
      className="mt-8 mb-3 text-lg font-semibold text-foreground"
      {...props}
    />
  ),

  h3: (props: HeadingProps) => (
    <h3 className="mt-6 mb-2 text-md font-medium text-foreground" {...props} />
  ),

  h4: (props: HeadingProps) => (
    <h4 className="mt-4 mb-2 font-medium text-foreground text-md" {...props} />
  ),

  p: (props: ParagraphProps) => (
    <p className="my-3 leading-relaxed text-foreground text-sm" {...props} />
  ),

  ul: (props: ListProps) => (
    <ul
      className="my-3 list-disc pl-5 space-y-1 text-foreground text-sm"
      {...props}
    />
  ),

  ol: (props: ListProps) => (
    <ol
      className="my-3 list-decimal pl-5 space-y-1 text-foreground text-sm"
      {...props}
    />
  ),

  li: (props: ListItemProps) => <li className="leading-relaxed" {...props} />,

  strong: (props: ComponentPropsWithoutRef<"strong">) => (
    <strong className="font-medium text-foreground text-sm" {...props} />
  ),

  em: (props: ComponentPropsWithoutRef<"em">) => (
    <em className="italic text-foreground text-sm" {...props} />
  ),

  a: ({ href, children, ...props }: AnchorProps) => {
    const className =
      "text-blue-500 hover:text-blue-600 underline underline-offset-2 text-sm";

    if (href?.startsWith("/")) {
      return (
        <Link href={href} className={className} {...props}>
          {children}
        </Link>
      );
    }

    return (
      <a
        href={href}
        target="_blank"
        rel="noopener noreferrer"
        className={className}
        {...props}
      >
        {children}
      </a>
    );
  },

  code: ({ children, ...props }: ComponentPropsWithoutRef<"code">) => {
    const html = highlight(children as string);

    return (
      <code
        className="rounded px-1 py-0.5 font-mono text-sm bg-accent"
        dangerouslySetInnerHTML={{ __html: html }}
        {...props}
      />
    );
  },

  pre: ({ children }: ComponentPropsWithoutRef<"pre">) => (
    <pre className="my-4 overflow-x-auto rounded-lg bg-card p-4 text-sm">
      {children}
    </pre>
  ),

  hr: () => <hr className="my-6 border-0 border-t border-accent" />,

  blockquote: (props: BlockquoteProps) => (
    <blockquote
      className="my-4 border-l-4 border-accent pl-4 text-muted-foreground text-sm"
      {...props}
    />
  ),
};

declare global {
  type MDXProvidedComponents = typeof components;
}

export function useMDXComponents(): MDXProvidedComponents {
  return components;
}
