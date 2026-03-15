"use client";

import { Button } from "@/components/ui/button";
import * as Leaderboard from "@/components/ui/leaderboard-row";
import { ToggleLabel, ToggleRoot, ToggleWrapper } from "@/components/ui/toggle";
import { useState } from "react";

export default function Home() {
  const [code, setCode] = useState("");

  const variants = ["primary", "secondary", "ghost", "danger"] as const;
  const sizes = ["sm", "md", "lg"] as const;

  return (
    <main className="flex flex-col items-center pt-20 pb-20 w-full font-mono gap-12">
      {/* Hero Section */}
      <section className="flex flex-col items-center gap-3 text-center">
        <div className="flex items-center gap-4">
          <span className="text-accent-green text-4xl font-bold">$</span>
          <h1 className="text-text-primary text-4xl font-bold tracking-tight">
            paste your code. get roasted.
          </h1>
        </div>
        <p className="text-text-secondary text-[14px]">
          {
            "// drop your code below and we'll rate it — brutally honest or full roast mode"
          }
        </p>
      </section>

      {/* Code Input Area */}
      <section className="w-full max-w-[780px] flex flex-col gap-6">
        {/* Editor Box */}
        <div className="flex flex-col w-full h-[360px] border border-border-primary bg-bg-input rounded-none overflow-hidden shadow-[0_4px_0_rgba(0,0,0,0.25)]">
          {/* Editor Header */}
          <div className="flex items-center gap-3 h-10 px-4 border-b border-border-primary bg-bg-surface shrink-0">
            <div className="flex items-center gap-2">
              <div className="w-2.5 h-2.5 rounded-full bg-accent-red" />
              <div className="w-2.5 h-2.5 rounded-full bg-accent-amber" />
              <div className="w-2.5 h-2.5 rounded-full bg-accent-green" />
            </div>
          </div>

          {/* Editor Body */}
          <div className="flex flex-1 overflow-hidden">
            {/* Line Numbers (Fake for static view) */}
            <div className="w-12 border-r border-border-primary bg-bg-surface flex flex-col items-end py-4 px-3 text-text-tertiary text-[13px] select-none shrink-0">
              <span>1</span>
            </div>
            {/* Textarea */}
            <textarea
              className="flex-1 bg-transparent text-text-primary p-4 text-[13px] outline-none resize-none placeholder:text-text-tertiary"
              placeholder="function validate() { ... }"
              spellCheck="false"
              value={code}
              onChange={(e) => setCode(e.target.value)}
            />
          </div>
        </div>

        {/* Actions Bar */}
        <div className="flex items-center justify-between w-full">
          <div className="flex items-center gap-4">
            <ToggleWrapper>
              <ToggleRoot defaultChecked />
              <ToggleLabel>roast mode</ToggleLabel>
            </ToggleWrapper>
            <span className="text-text-tertiary text-[12px]">
              {"// maximum sarcasm enabled"}
            </span>
          </div>
          <Button variant="primary" size="md" disabled={!code.trim()}>
            roast_my_code
          </Button>
        </div>
      </section>

      {/* Stats Hint */}
      <div className="flex items-center gap-2 text-text-tertiary text-[12px] mt-2 mb-8">
        <span>2,847 codes roasted</span>
        <span className="font-bold">·</span>
        <span>avg score: 4.2/10</span>
      </div>

      {/* Leaderboard Preview */}
      <section className="w-full flex flex-col gap-6 mt-8">
        <div className="flex items-center justify-between">
          <div className="flex flex-col gap-2">
            <div className="flex items-center gap-2">
              <span className="text-accent-green font-bold">{"//"}</span>
              <h2 className="text-text-primary text-[14px] font-bold uppercase tracking-widest">
                leaderboard
              </h2>
            </div>
            <p className="text-text-tertiary text-[13px]">
              {"// the worst code on the internet, ranked by shame"}
            </p>
          </div>
          <Button variant="secondary" size="sm" className="h-8">
            view all
          </Button>
        </div>

        <div className="flex flex-col w-full border border-border-primary bg-bg-surface">
          <div className="flex items-center gap-6 px-5 py-3 border-b border-border-primary text-[11px] text-text-tertiary uppercase tracking-widest bg-[#0A0A0A]">
            <span className="w-10">rank</span>
            <span className="w-15">score</span>
            <span className="flex-1">snippet</span>
            <span className="w-25 text-right">language</span>
          </div>

          <Leaderboard.LeaderboardRowRoot>
            <Leaderboard.LeaderboardRowRank>#01</Leaderboard.LeaderboardRowRank>
            <Leaderboard.LeaderboardRowScore value={1.2} />
            <Leaderboard.LeaderboardRowCode>
              if (true === true) return true; else return false;
            </Leaderboard.LeaderboardRowCode>
            <Leaderboard.LeaderboardRowLanguage>
              JavaScript
            </Leaderboard.LeaderboardRowLanguage>
          </Leaderboard.LeaderboardRowRoot>

          <Leaderboard.LeaderboardRowRoot>
            <Leaderboard.LeaderboardRowRank>#02</Leaderboard.LeaderboardRowRank>
            <Leaderboard.LeaderboardRowScore value={2.8} />
            <Leaderboard.LeaderboardRowCode>
              const isEven = num =&gt; num % 2 === 0 ? true : num % 2 !== 0 ?
              false : "maybe";
            </Leaderboard.LeaderboardRowCode>
            <Leaderboard.LeaderboardRowLanguage>
              TypeScript
            </Leaderboard.LeaderboardRowLanguage>
          </Leaderboard.LeaderboardRowRoot>

          <Leaderboard.LeaderboardRowRoot className="border-b-0">
            <Leaderboard.LeaderboardRowRank>#03</Leaderboard.LeaderboardRowRank>
            <Leaderboard.LeaderboardRowScore value={3.5} />
            <Leaderboard.LeaderboardRowCode>
              try &#123; doSomething() &#125; catch (e) &#123; {"/* ignore */"}{" "}
              &#125;
            </Leaderboard.LeaderboardRowCode>
            <Leaderboard.LeaderboardRowLanguage>
              Java
            </Leaderboard.LeaderboardRowLanguage>
          </Leaderboard.LeaderboardRowRoot>
        </div>

        <div className="text-center w-full mt-2 text-text-tertiary text-[12px]">
          showing top 3 of 2,847 ·{" "}
          <span className="cursor-pointer hover:text-text-primary transition-colors">
            view full leaderboard {">>"}
          </span>
        </div>
      </section>
    </main>
  );
}
