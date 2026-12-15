import React from "react";
import { iso, prompts, questions, ideas, projects } from "./model";
import { Checks, Note } from "./Fields";
export default function Goals({ day, tab }) {
  const d = new Date(day + "T12:00:00"),
    m = day.slice(0, 7),
    i = d.getMonth(),
    dow = (d.getDay() + 6) % 7;
  const monday = new Date(d);
  monday.setDate(d.getDate() - dow);
  const w = iso(monday),
    week = Math.floor(Date.parse(w) / 604800000);
  const tasks = (prefix, list) => <Checks prefix={prefix} list={list} />;
  const note = (id, hint) => <Note id={id} hint={hint} />;
  const card = (tag, title, ...body) => (
    <article key={title}>
      <small>{tag}</small>
      <h2>{title}</h2>
      {body.map((part, i) => (
        <React.Fragment key={i}>
          {typeof part === "string" ? <p>{part}</p> : part}
        </React.Fragment>
      ))}
    </article>
  );
  if (tab === 2)
    return [
      card(
        "English · C2 target by 30 April",
        "45 minutes a day",
        "January · Record a baseline talk and essay. February · Summarize complex arguments. March · Debate and rewrite for precision. April · Take timed C2 practice tests and seek independent feedback. May onward · Maintain through defence practice.",
        tasks(day + "eng", [
          "10 min · shadow an English lecture",
          "15 min · read an article and collect five phrases",
          "15 min · write a 150-word critique",
          "5 min · correct errors and reuse one phrase",
        ]),
        note(day + "english", "What did I correct today?"),
      ),
      card(
        "June 2027 · Defence",
        "Speak without a script",
        prompts[dow],
        "January to March · Record 3 minutes daily. April · Explain one slide in 5 minutes. May · Rehearse the full talk weekly with a friend. June · Practice timed questions and demo recovery.",
        tasks(day + "talk", [
          "Watch the recording and check pace",
          "Repeat the weakest section",
        ]),
        note(day + "speech", "One improvement for tomorrow"),
      ),
      card(
        "EquiAI · July graduation",
        "One measurable step",
        "January · Audit labels and splits. February · Reproduce baselines. March · Compare models. April · Analyze failures and freeze results. May · Finish thesis and slides. June · Defend. July · Archive code and celebrate.",
        note(day + "fyp", "Question, experiment, result and next step"),
      ),
      card(
        "PhD · 20 minutes",
        "Prepare for research",
        [
          "Linear algebra · explain an eigenvector",
          "Probability · solve a Bayes problem",
          "Optimization · derive one gradient",
          "Machine learning · compare two losses",
          "Read a paper and identify a gap",
          "Solve a timed past question",
          "Review missed questions",
        ][dow],
        note(day + "phd", "What can I explain from memory?"),
      ),
    ];
  if (tab === 3)
    return [
      card(
        "Week of " + w,
        "Give and grow",
        tasks(w + "life", [
          "Give sadaqah within my means",
          "Check soil and leaves before watering",
          "Cook one dish independently",
          "Review my driving licence progress",
          "Check English and Quran progress",
        ]),
      ),
      card(
        "Career",
        "Mock interview",
        questions[week % questions.length],
        tasks(w + "work", [
          "Record a two-minute answer",
          "Apply to two suitable remote jobs",
          "Follow up on one application",
          "Find one funded opportunity abroad",
        ]),
        note(w + "answer", "Situation, action, outcome and feedback"),
      ),
      card(
        "Portfolio · two-week sprint",
        projects[i],
        "Pick any two weeks this month. Week one · Define the user, choose public data and build a baseline. Week two · Evaluate, test and publish a demo with a README.",
        tasks(m + "git", ["Build the baseline", "Publish on GitHub"]),
        note(m + "url", "Repository URL and one lesson"),
      ),
    ];
  if (tab === 4)
    return [
      card(
        m,
        "An adventure for me",
        ideas[i],
        tasks(m + "adventure", ["Try a new place or experience"]),
        note(m + "plan", "My plan, date and budget"),
      ),
      card(
        "Research",
        "Share something each month",
        tasks(m + "paper", [
          "Check a conference call and funding",
          "Participate in a conference or session",
          "Draft and review one research output",
          "Publish a paper, technical post or reproducible demo",
        ]),
        "Track peer-reviewed publications separately. Submit when the work is ready.",
        note(
          m + "pub",
          "Venue, deadline, submission, decision and publication link",
        ),
      ),
      card(
        "Monthly review",
        "What changed?",
        note(
          m + "review",
          "English scores, Quran progress, favourite memory and next priority",
        ),
      ),
    ];
  if (tab === 5)
    return [
      card(
        "2027 · Personal",
        "Things I want to experience",
        tasks("first", [
          "Try crevettes (shrimp)",
          "Go to the cinema",
          "Spend a day by the sea",
          "Plant something and give it a name",
          "Cook a meal for someone",
          "Try something outside Algeria",
          "Attend a hackathon",
          "Speak at a conference",
        ]),
        note("plant", "Plant name, light, watering and growth notes"),
      ),
      card(
        "2027 · Independence",
        "My next chapter",
        tasks("future", [
          "Prepare a remote-work CV and portfolio",
          "Land an online job",
          "Choose a driving school",
          "Study the highway code",
          "Practice with an instructor",
          "Earn my driving licence",
          "Defend EquiAI",
          "Graduate in July",
          "Publish a peer-reviewed paper",
        ]),
        note("futureNotes", "Dreams I want to add"),
      ),
    ];
}
