import { CodeBlockBody, CodeBlockRoot } from "@/components/ui/code-block";
import {
  LeaderboardRowCode,
  LeaderboardRowLanguage,
  LeaderboardRowRank,
  LeaderboardRowRoot,
  LeaderboardRowScore,
} from "@/components/ui/leaderboard-row";

export const metadata = {
  title: "Leaderboard - DevRoast",
  description: "The most roasted code on the internet.",
};

const MOCK_LEADERBOARD = [
  {
    rank: "#01",
    score: 9.8,
    language: "JavaScript",
    code: `function calculateTotal(items) {
  var total = 0;
  for (let i = 0; i < items.length; i++) {
    total += items[i].price;
  }
  return total;
}`,
  },
  {
    rank: "#02",
    score: 8.5,
    language: "TypeScript",
    code: `const isEven = (num: number) => {
  if (num % 2 === 0) {
    return true;
  } else {
    return false;
  }
};`,
  },
  {
    rank: "#03",
    score: 7.2,
    language: "Python",
    code: `def get_user_data(id):
    user = db.query("SELECT * FROM users WHERE id = " + id)
    return user`,
  },
  {
    rank: "#04",
    score: 5.4,
    language: "PHP",
    code: `<?php
$conn = mysqli_connect("localhost", "root", "", "db");
$sql = "SELECT * FROM users";
$result = mysqli_query($conn, $sql);
?>`,
  },
  {
    rank: "#05",
    score: 4.2,
    language: "Java",
    code: `public class Main {
    public static void main(String[] args) {
        System.out.println("Hello World");
    }
}`,
  },
];

export default async function LeaderboardPage() {
  return (
    <main className="flex flex-col gap-10 py-10 w-full font-mono">
      {/* Hero Section */}
      <section className="flex flex-col gap-4">
        <div className="flex items-center gap-3">
          <span className="text-accent-green text-4xl font-bold">{">"}</span>
          <h1 className="text-text-primary text-3xl font-bold tracking-tight">
            shame_leaderboard
          </h1>
        </div>
        <p className="text-text-secondary text-sm">
          {"// the most roasted code on the internet"}
        </p>
        <div className="flex items-center gap-2 text-text-tertiary text-xs">
          <span>2,847 submissions</span>
          <span className="font-bold">·</span>
          <span>avg score: 4.2/10</span>
        </div>
      </section>

      {/* Leaderboard Entries */}
      <section className="flex flex-col gap-8">
        {MOCK_LEADERBOARD.map((entry) => (
          <div
            key={entry.rank}
            className="flex flex-col gap-0 border border-border-primary overflow-hidden"
          >
            {/* Meta Row */}
            <LeaderboardRowRoot className="border-b-0 bg-bg-surface hover:bg-bg-surface">
              <LeaderboardRowRank>{entry.rank}</LeaderboardRowRank>
              <LeaderboardRowScore value={entry.score} />
              <LeaderboardRowCode>
                {entry.code.split("\n")[0]}...
              </LeaderboardRowCode>
              <LeaderboardRowLanguage>{entry.language}</LeaderboardRowLanguage>
            </LeaderboardRowRoot>

            {/* Code Preview */}
            <CodeBlockRoot className="max-w-none border-none">
              <CodeBlockBody
                code={entry.code}
                lang={entry.language.toLowerCase()}
                className="max-h-[160px] border-t border-border-primary"
              />
            </CodeBlockRoot>
          </div>
        ))}
      </section>
    </main>
  );
}
