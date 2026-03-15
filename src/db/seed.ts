import { faker } from "@faker-js/faker";
import { db } from "./index";
import { roastDetails, roasts, snippets } from "./schema";

async function seed() {
  console.log("Emptying database...");
  await db.delete(roastDetails);
  await db.delete(roasts);
  await db.delete(snippets);

  console.log("Seeding 100 roasts...");

  const languages = [
    "typescript",
    "javascript",
    "python",
    "php",
    "rust",
    "go",
    "java",
    "cpp",
    "csharp",
    "html",
    "css",
  ] as const;

  const severities = ["critical", "warning", "good"] as const;

  for (let i = 0; i < 100; i++) {
    // 1. Insert Snippet
    const [snippet] = await db
      .insert(snippets)
      .values({
        code: `function ${faker.hacker.verb()}() {\n  var ${faker.hacker.noun()} = "${faker.hacker.phrase()}";\n  return ${faker.hacker.noun()};\n}`,
        language: faker.helpers.arrayElement(languages),
        roastMode: faker.datatype.boolean(),
      })
      .returning();

    // 2. Insert Roast
    const [roast] = await db
      .insert(roasts)
      .values({
        snippetId: snippet.id,
        score: faker.number
          .float({ min: 0, max: 10, fractionDigits: 1 })
          .toString() as any,
        verdict: faker.helpers.arrayElement([
          "This code is an insult to electricity.",
          "I've seen better logic in a fortune cookie.",
          "Clean code? More like a crime scene.",
          "Your variable naming is a riddle wrapped in an enigma.",
          "Surprisingly not terrible, but still disappointing.",
        ]),
      })
      .returning();

    // 3. Insert 2-4 Details per Roast
    const detailsCount = faker.number.int({ min: 2, max: 4 });
    const details = Array.from({ length: detailsCount }).map(() => ({
      roastId: roast.id,
      title: faker.hacker.ingverb() + " " + faker.hacker.noun(),
      description: faker.hacker.phrase(),
      severity: faker.helpers.arrayElement(severities),
      lineNumber: faker.number.int({ min: 1, max: 10 }),
    }));

    await db.insert(roastDetails).values(details);
  }

  console.log("Seed completed successfully!");
  process.exit(0);
}

seed().catch((err) => {
  console.error("Seed failed:", err);
  process.exit(1);
});
