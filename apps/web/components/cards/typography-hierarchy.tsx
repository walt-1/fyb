"use client"

import {
  Card,
  CardContent,
  CardHeader,
  CardTitle,
} from "@workspace/ui/components/card"
import { Separator } from "@workspace/ui/components/separator"

const levels = [
  {
    tag: "h1",
    className: "text-4xl font-bold tracking-tight",
    label: "H1",
    sample: "Display heading",
  },
  {
    tag: "h2",
    className: "text-3xl font-semibold tracking-tight",
    label: "H2",
    sample: "Section heading",
  },
  {
    tag: "h3",
    className: "text-2xl font-semibold tracking-tight",
    label: "H3",
    sample: "Subsection heading",
  },
  {
    tag: "h4",
    className: "text-xl font-semibold tracking-tight",
    label: "H4",
    sample: "Card heading",
  },
  {
    tag: "h5",
    className: "text-lg font-medium",
    label: "H5",
    sample: "Group heading",
  },
  {
    tag: "h6",
    className: "text-base font-medium",
    label: "H6",
    sample: "Small heading",
  },
  {
    tag: "p",
    className: "text-base leading-7",
    label: "Body (base)",
    sample:
      "The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.",
  },
  {
    tag: "p",
    className: "text-sm leading-6",
    label: "Body (sm)",
    sample:
      "The quick brown fox jumps over the lazy dog. Pack my box with five dozen liquor jugs.",
  },
  {
    tag: "p",
    className: "text-xs leading-5",
    label: "Caption (xs)",
    sample: "The quick brown fox jumps over the lazy dog.",
  },
  {
    tag: "p",
    className: "text-lg leading-7 text-muted-foreground",
    label: "Lead",
    sample: "A large introductory paragraph used below page headings.",
  },
  {
    tag: "p",
    className: "text-sm text-muted-foreground",
    label: "Muted",
    sample: "Secondary text that provides supporting context.",
  },
  {
    tag: "p",
    className: "text-sm font-semibold",
    label: "Label / Bold",
    sample: "Field label or emphasized text",
  },
  {
    tag: "p",
    className: "text-sm font-medium tabular-nums",
    label: "Tabular nums",
    sample: "$1,234,567.89",
  },
  {
    tag: "blockquote",
    className: "border-l-4 border-border pl-4 italic text-base",
    label: "Blockquote",
    sample: '"Design is not just what it looks like — design is how it works."',
  },
  {
    tag: "code",
    className: "font-mono text-sm bg-muted px-1.5 py-0.5 rounded",
    label: "Inline code",
    sample: "const theme = 'amber'",
  },
  {
    tag: "pre",
    className: "font-mono text-xs bg-muted p-3 rounded-md overflow-x-auto",
    label: "Code block",
    sample: `import { Button } from "@workspace/ui"\n\nexport default function App() {\n  return <Button>Click me</Button>\n}`,
  },
  {
    tag: "a",
    className:
      "text-sm underline underline-offset-4 text-primary hover:text-primary/80",
    label: "Link",
    sample: "View documentation",
  },
  {
    tag: "p",
    className: "text-sm line-through text-muted-foreground",
    label: "Strikethrough",
    sample: "Deprecated option no longer available",
  },
  {
    tag: "p",
    className:
      "text-xs uppercase tracking-widest font-medium text-muted-foreground",
    label: "Overline",
    sample: "Section label",
  },
]

export function TypographyHierarchy() {
  return (
    <Card>
      <CardHeader>
        <CardTitle>Typography</CardTitle>
      </CardHeader>
      <CardContent className="flex flex-col gap-4">
        {levels.map((level, i) => {
          const Tag = level.tag as React.ElementType
          return (
            <div key={level.label}>
              <div className="mb-1.5 flex items-baseline justify-between gap-2">
                <span className="font-mono text-[10px] text-muted-foreground uppercase">
                  {level.label}
                </span>
                <span className="max-w-[180px] truncate text-right font-mono text-[10px] text-muted-foreground">
                  {level.className}
                </span>
              </div>
              <Tag className={level.className}>
                {level.tag === "pre" ? (
                  <code>{level.sample}</code>
                ) : (
                  level.sample
                )}
              </Tag>
              {i < levels.length - 1 && <Separator className="mt-4" />}
            </div>
          )
        })}
      </CardContent>
    </Card>
  )
}
