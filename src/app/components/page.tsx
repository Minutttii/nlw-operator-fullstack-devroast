import { Badge } from "@/components/ui/badge";
import { Button } from "@/components/ui/button";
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
import * as Leaderboard from "@/components/ui/leaderboard-row";
import { ScoreRing } from "@/components/ui/score-ring";
import { ToggleLabel, ToggleRoot, ToggleWrapper } from "@/components/ui/toggle";

export default async function ComponentsShowcase() {
  const variants = ["primary", "secondary", "ghost", "danger"] as const;
  const sizes = ["sm", "md", "lg"] as const;

  const sampleCode = `function calculateTotal(items) {
  // the var keyword is function-scoped rather than block-scoped
  var total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`;

  return (
    <main className="min-h-screen p-20 bg-bg-page text-text-primary font-mono selection:bg-accent-green selection:text-bg-page">
      <header className="mb-20">
        <h1 className="text-2xl font-bold text-accent-green mb-2">
          {"// components"}
        </h1>
        <p className="text-text-secondary text-sm italic">
          Biblioteca de componentes UI do DevRoast
        </p>
      </header>

      <section className="space-y-32 pb-40">
        {/* $ Button Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-1">$ Button</h2>
            <p className="text-[10px] text-text-tertiary uppercase tracking-[0.2em]">
              src/components/ui/button.tsx
            </p>
          </div>

          <div className="space-y-16">
            <div>
              <p className="text-[10px] text-text-secondary mb-6 uppercase tracking-[0.2em]">
                VARIANTES
              </p>
              <div className="flex flex-wrap gap-6">
                <Button variant="primary">primary</Button>
                <Button variant="secondary">secondary</Button>
                <Button variant="ghost">ghost</Button>
                <Button variant="danger">danger</Button>
              </div>
            </div>

            <div>
              <p className="text-[10px] text-text-secondary mb-6 uppercase tracking-[0.2em]">
                TAMANHOS E MATRIZ
              </p>
              <div className="space-y-6">
                {variants.map((v) => (
                  <div
                    key={v}
                    className="grid grid-cols-[100px_1fr] items-center gap-8"
                  >
                    <span className="text-[11px] text-text-tertiary uppercase tracking-widest">
                      {v}
                    </span>
                    <div className="flex gap-4 items-end">
                      {sizes.map((s) => (
                        <Button key={s} variant={v} size={s}>
                          {v}_{s}
                        </Button>
                      ))}
                    </div>
                  </div>
                ))}
              </div>
            </div>
          </div>
        </div>

        {/* $ Badge Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-1">$ Badge</h2>
            <p className="text-[10px] text-text-tertiary uppercase tracking-[0.2em]">
              src/components/ui/badge.tsx
            </p>
          </div>
          <div className="flex flex-wrap gap-12">
            <Badge variant="critical">critical</Badge>
            <Badge variant="warning">warning</Badge>
            <Badge variant="good">good</Badge>
          </div>
        </div>

        {/* $ Toggle Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-1">$ Toggle</h2>
            <p className="text-[10px] text-text-tertiary uppercase tracking-[0.2em]">
              src/components/ui/toggle.tsx
            </p>
          </div>
          <div className="flex flex-wrap gap-16">
            <ToggleWrapper>
              <ToggleRoot defaultChecked />
              <ToggleLabel>roast mode</ToggleLabel>
            </ToggleWrapper>

            <ToggleWrapper>
              <ToggleRoot />
              <ToggleLabel>roast mode</ToggleLabel>
            </ToggleWrapper>
          </div>
        </div>

        {/* $ Card Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-1">$ Card</h2>
            <p className="text-[10px] text-text-tertiary uppercase tracking-[0.2em]">
              src/components/ui/card.tsx
            </p>
          </div>
          <Card className="max-w-[480px]">
            <CardHeader>
              <Badge variant="critical" className="w-fit">
                critical
              </Badge>
            </CardHeader>
            <CardTitle>using var instead of const/let</CardTitle>
            <CardDescription>
              the var keyword is function-scoped rather than block-scoped, which
              can lead to unexpected behavior and bugs. modern javascript uses
              const for immutable bindings and let for mutable ones.
            </CardDescription>
          </Card>
        </div>

        {/* $ Code Block Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-1">$ CodeBlock</h2>
            <p className="text-[10px] text-text-tertiary uppercase tracking-[0.2em]">
              src/components/ui/code-block.tsx
            </p>
          </div>
          <CodeBlockRoot>
            <CodeBlockHeader>
              <span className="text-[12px] font-mono text-text-tertiary">
                calculate.js
              </span>
            </CodeBlockHeader>
            <CodeBlockBody code={sampleCode} lang="javascript" />
          </CodeBlockRoot>
        </div>

        {/* $ Diff Line Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-1">$ DiffLine</h2>
            <p className="text-[10px] text-text-tertiary uppercase tracking-[0.2em]">
              src/components/ui/diff-line.tsx
            </p>
          </div>
          <div className="max-w-[560px] border border-border-primary overflow-hidden">
            <DiffLine type="context">
              function calculateTotal(items) &#123;
            </DiffLine>
            <DiffLine type="removed">var total = 0;</DiffLine>
            <DiffLine type="added">let total = 0;</DiffLine>
            <DiffLine type="context">
              for (let i = 0; i &lt; items.length; i++) &#123;
            </DiffLine>
          </div>
        </div>

        {/* $ Table Row Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-1">$ TableRow</h2>
            <p className="text-[10px] text-text-tertiary uppercase tracking-[0.2em]">
              src/components/ui/leaderboard-row.tsx
            </p>
          </div>
          <div className="max-w-[800px] border-t border-border-primary">
            <Leaderboard.LeaderboardRowRoot>
              <Leaderboard.LeaderboardRowRank>
                #01
              </Leaderboard.LeaderboardRowRank>
              <Leaderboard.LeaderboardRowScore value={9.8} />
              <Leaderboard.LeaderboardRowCode>
                const sum = (a, b) =&gt; a + b;
              </Leaderboard.LeaderboardRowCode>
              <Leaderboard.LeaderboardRowLanguage>
                JavaScript
              </Leaderboard.LeaderboardRowLanguage>
            </Leaderboard.LeaderboardRowRoot>
            <Leaderboard.LeaderboardRowRoot>
              <Leaderboard.LeaderboardRowRank>
                #02
              </Leaderboard.LeaderboardRowRank>
              <Leaderboard.LeaderboardRowScore value={5.2} />
              <Leaderboard.LeaderboardRowCode>
                function test() &#123; var x = 10; &#125;
              </Leaderboard.LeaderboardRowCode>
              <Leaderboard.LeaderboardRowLanguage>
                TypeScript
              </Leaderboard.LeaderboardRowLanguage>
            </Leaderboard.LeaderboardRowRoot>
          </div>
        </div>

        {/* $ Score Ring Section */}
        <div>
          <div className="mb-12">
            <h2 className="text-xl font-bold mb-1">$ ScoreRing</h2>
            <p className="text-[10px] text-text-tertiary uppercase tracking-[0.2em]">
              src/components/ui/score-ring.tsx
            </p>
          </div>
          <div className="flex gap-20 items-center">
            <ScoreRing score={9.2} />
            <ScoreRing score={4.5} />
            <ScoreRing score={1.2} />
          </div>
        </div>
      </section>

      <footer className="mt-40 pt-16 border-t border-border-primary">
        <div className="text-lg font-bold text-accent-green mb-4">
          $ roast_my_code
        </div>
        <p className="text-[11px] text-text-tertiary leading-relaxed max-w-2xl">
          This showcase serves as a visual test for our UI components. The
          styles above are strictly following the{" "}
          <strong>DEVELOPMENT_GUIDELINES.md</strong>.
        </p>
      </footer>
    </main>
  );
}
