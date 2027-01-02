#!/usr/bin/env node
// Build local study exports from the curated and AI-practice question data.
const fs = require("fs"), path = require("path"), vm = require("vm");
const root = path.resolve(__dirname, "..");
const dataFiles = ["data/interviews.js", "data/java-questions.js", "data/practice-questions.js"];
const context = {};
context.window = context;
vm.createContext(context);
for (const file of dataFiles) {
  vm.runInContext(fs.readFileSync(path.join(root, file), "utf8"), context);
  context.DATA = context.DATA;
}
const groups = context.DATA.interviews.questionSets || [];
if (!Array.isArray(groups) || !groups.length) throw new Error("No question sets found");
const isPractice = group => /\(by Claude\)|\(practice questions\)/i.test(group.name || "");
const slug = value => String(value || "general").toLowerCase().replace(/[^a-z0-9]+/g, "-").replace(/^-|-$/g, "");
const total = groups.reduce((sum, group) => sum + group.questions.length, 0);
const sourcedCount = groups.filter(group => !isPractice(group)).reduce((sum, group) => sum + group.questions.length, 0);
const practiceCount = total - sourcedCount;

// 1. Human-readable Markdown
const lines = [];
lines.push("# TechChronicle Interview Question Bank", "");
lines.push("Local study copy generated from the question data files by `scripts/build_question_bank.js`.", "");
lines.push(`${total} questions across ${groups.length} topics (${sourcedCount} sourced, ${practiceCount} AI-practice).`, "");
lines.push("> Sourced questions link to the original interview report. Topics marked **practice questions** or **by Claude** are AI-written practice questions, not candidate-reported interviews.", "");
lines.push("## Contents", "");
groups.forEach((group, index) => {
  lines.push(`${index + 1}. ${group.name} (${group.questions.length})${isPractice(group) ? " — AI practice" : ""}`);
});
lines.push("");
groups.forEach((group, groupIndex) => {
  lines.push(`## ${groupIndex + 1}. ${group.name}`, "");
  group.questions.forEach((question, index) => {
    lines.push(`### ${groupIndex + 1}.${index + 1} ${question.question}`, "");
    const parts = String(question.answer || "").split("\n\n");
    lines.push(parts[0], "");
    for (const part of parts.slice(1)) lines.push("```", part, "```", "");
    if (question.source || question.url) {
      lines.push(`**Source:** ${question.url ? `[${question.source || question.url}](${question.url})` : question.source}`, "");
    }
  });
});
fs.writeFileSync(path.join(root, "QUESTION-BANK.md"), lines.join("\n").replace(/\n{3,}/g, "\n\n"), "utf8");

// 2. CSV for Excel / Sheets
const csvCell = value => `"${String(value == null ? "" : value).replace(/"/g, '""')}"`;
const csvRows = [["topic", "question", "answer", "source", "url", "type"].map(csvCell).join(",")];
for (const group of groups) {
  for (const question of group.questions) {
    const type = isPractice(group) ? "ai-practice" : "sourced";
    csvRows.push([group.name, question.question, question.answer || "", question.source || "", question.url || "", type].map(csvCell).join(","));
  }
}
fs.writeFileSync(path.join(root, "question-bank.csv"), "\ufeff" + csvRows.join("\r\n") + "\r\n", "utf8");

// 3. Anki tab-separated import (Front, Back, Tags)
const ankiCell = value => String(value == null ? "" : value).replace(/\r\n?/g, "\n").replace(/\t/g, " ").replace(/\n/g, "<br>");
const ankiRows = [];
for (const group of groups) {
  const tags = `techchronicle ${slug(group.name)}`;
  for (const question of group.questions) {
    let back = ankiCell(question.answer || "");
    if (question.url) {
      back += `<br><br>Source: <a href="${question.url.replace(/"/g, "&quot;")}">${question.source || question.url}</a>`;
    }
    ankiRows.push([ankiCell(question.question), back, tags].join("\t"));
  }
}
fs.writeFileSync(path.join(root, "question-bank-anki.tsv"), ankiRows.join("\n") + "\n", "utf8");

console.log(`Built study exports: ${total} questions across ${groups.length} topics (${sourcedCount} sourced, ${practiceCount} AI-practice).`);
