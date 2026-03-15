import { Badge } from "@/components/ui/badge";
import {
  Card,
  CardDescription,
  CardHeader,
  CardTitle,
} from "@/components/ui/card";
import {
  CodeBlockBody,
  CodeBlockHeader,
  CodeBlockRoot,
} from "@/components/ui/code-block";
import { DiffLine } from "@/components/ui/diff-line";
import { ScoreRing } from "@/components/ui/score-ring";
import { Calendar, Share2 } from "lucide-react";

export const metadata = {
  title: "Roast Result - DevRoast",
};

export default async function RoastResultPage({
  params,
}: {
  params: Promise<{ id: string }>;
}) {
  const { id } = await params;

  // Mock data representing the static state for now
  const mockData = {
    score: 3.5,
    verdict:
      "this code looks like it was written during a power outage... in 2005.",
    language: "JavaScript",
    createdAt: "March 15, 2026",
    code: `function calculateTotal(items) {
  // the var keyword is function-scoped rather than block-scoped
  var total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`,
    details: [
      {
        id: "detail-1",
        title: "using var instead of const/let",
        description:
          "the var keyword is function-scoped rather than block-scoped, which can lead to unexpected behavior and bugs. modern javascript uses const for immutable bindings and let for mutable ones.",
        severity: "critical" as const,
      },
      {
        id: "detail-2",
        title: "manual loop instead of reduce",
        description:
          "modern javascript provides high-order functions like reduce to sum arrays, making the code more declarative and less prone to off-by-one errors.",
        severity: "warning" as const,
      },
    ],
    diff: [
      {
        type: "context" as const,
        content: "function calculateTotal(items) {",
        id: "diff-1",
      },
      { type: "removed" as const, content: "  var total = 0;", id: "diff-2" },
      {
        type: "removed" as const,
        content: "  for (let i = 0; i < items.length; i++) {",
        id: "diff-3",
      },
      {
        type: "removed" as const,
        content: "    total += items[i].price;",
        id: "diff-4",
      },
      { type: "removed" as const, content: "  }", id: "diff-5" },
      {
        type: "added" as const,
        content:
          "  return items.reduce((total, item) => total + item.price, 0);",
        id: "diff-6",
      },
      { type: "context" as const, content: "}", id: "diff-7" },
    ],
  };

  return (
    <main className="flex flex-col gap-10 py-10 w-full font-mono pb-20">
      {/* Score Hero */}
      <section className="flex flex-wrap items-center gap-12">
        <ScoreRing score={mockData.score} />

        <div className="flex flex-col gap-4 flex-1">
          <Badge variant="warning">brutal roast</Badge>
          <h1 className="text-text-primary text-2xl font-normal leading-relaxed italic">
            "{mockData.verdict}"
          </h1>

          <div className="flex items-center gap-6 text-text-tertiary text-xs">
            <div className="flex items-center gap-2">
              <Calendar className="w-3.5 h-3.5" />
              <span>{mockData.createdAt}</span>
            </div>
            <div className="flex items-center gap-2">
              <span className="text-accent-green font-bold">{"#"}</span>
              <span>ID: {id.slice(0, 8)}...</span>
            </div>
          </div>

          <div className="flex items-center gap-3 pt-2">
            <button
              type="button"
              className="flex items-center gap-2 px-3 py-1.5 border border-border-primary bg-bg-input text-text-secondary text-[11px] hover:text-text-primary hover:bg-bg-elevated transition-colors"
            >
              <Share2 className="w-3 h-3" />
              share_result
            </button>
          </div>
        </div>
      </section>

      <div className="h-px bg-border-primary w-full" />

      {/* Submitted Code Section */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-2">
          <span className="text-accent-green font-bold">{"//"}</span>
          <h2 className="text-text-primary text-[14px] font-bold uppercase tracking-widest">
            your_submission
          </h2>
        </div>

        <CodeBlockRoot className="max-w-none">
          <CodeBlockHeader>
            <span className="text-[12px] font-mono text-text-tertiary">
              {mockData.language.toLowerCase()}.js
            </span>
          </CodeBlockHeader>
          <CodeBlockBody
            code={mockData.code}
            lang={mockData.language.toLowerCase()}
          />
        </CodeBlockRoot>
      </section>

      <div className="h-px bg-border-primary w-full" />

      {/* Detailed Analysis Section */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <span className="text-accent-green font-bold">{"//"}</span>
          <h2 className="text-text-primary text-[14px] font-bold uppercase tracking-widest">
            detailed_analysis
          </h2>
        </div>

        <div className="grid grid-cols-1 md:grid-cols-2 gap-5">
          {mockData.details.map((detail) => (
            <Card key={detail.id}>
              <CardHeader>
                <Badge variant={detail.severity} className="w-fit">
                  {detail.severity}
                </Badge>
              </CardHeader>
              <CardTitle>{detail.title}</CardTitle>
              <CardDescription>{detail.description}</CardDescription>
            </Card>
          ))}
        </div>
      </section>

      <div className="h-px bg-border-primary w-full" />

      {/* Suggested Fix Section */}
      <section className="flex flex-col gap-6">
        <div className="flex items-center gap-2">
          <span className="text-accent-green font-bold">{"//"}</span>
          <h2 className="text-text-primary text-[14px] font-bold uppercase tracking-widest">
            suggested_fix
          </h2>
        </div>

        <div className="flex flex-col border border-border-primary bg-bg-surface overflow-hidden">
          <div className="flex items-center gap-3 h-10 px-4 border-b border-border-primary">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-accent-red" />
              <div className="w-2.5 h-2.5 rounded-full bg-accent-amber" />
              <div className="w-2.5 h-2.5 rounded-full bg-accent-green" />
            </div>
            <div className="flex-1" />
            <span className="text-[12px] font-mono text-text-tertiary">
              refactored.js
            </span>
          </div>
          <div className="flex flex-col py-2">
            {mockData.diff.map((line) => (
              <DiffLine key={line.id} type={line.type}>
                {line.content}
              </DiffLine>
            ))}
          </div>
        </div>
      </section>
    </main>
  );
}
