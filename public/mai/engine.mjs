// Minutes from midnight on a fictional day. No device calendar access.
export function sample() {
  return {
    events: [
      [540, 570, "Design review"],
      [660, 705, "Data pipeline walkthrough"],
      [840, 870, "Team check-in"],
    ],
    calories: 620,
    goal: 2100,
    note: "",
    reminders: [],
  };
}
export function clock(n) {
  return (
    (Math.floor(n / 60) % 12 || 12) +
    ":" +
    String(n % 60).padStart(2, "0") +
    (n < 720 ? " AM" : " PM")
  );
}
export function gap(events, duration) {
  let start = 540;
  for (const [from, to] of events) {
    if (start + duration <= from) return start;
    start = Math.max(start, to);
  }
  return start + duration <= 1020 ? start : null;
}
const propose = (reply, patch) => ({ reply, patch });
export function answer(raw, s) {
  const q = raw
    .trim()
    .replace(/^(?:hey )?mai[, ]+/i, "")
    .replace(/[.!?]+$/, "");
  const reply = (reply) => ({ reply });
  const remember = q.match(/^remember (?:that )?(.{1,160})$/i);
  if (remember)
    return propose("Remember “" + remember[1] + "” in this demo?", {
      note: remember[1],
    });
  if (/forget|clear (?:my )?memory/i.test(q))
    return propose("Clear the saved note?", { note: "" });
  if (/remember|favorite|my note|recall/i.test(q))
    return reply(
      s.note
        ? "You asked me to remember that " + s.note + "."
        : "Try “Remember that I prefer morning meetings.”",
    );
  const timer = q.match(
    /^remind me in (\d+) (minutes?|seconds?) to (.{1,90})$/i,
  );
  if (timer) {
    let delay = Number(timer[1]) * (/^min/i.test(timer[2]) ? 60000 : 1000);
    if (!delay || delay > 86400000)
      return reply("Choose a time between one second and 24 hours.");
    return propose(
      "Remind you to " +
        timer[3] +
        " in " +
        timer[1] +
        " " +
        timer[2] +
        " while this demo is open?",
      { delay, task: timer[3] },
    );
  }
  if (/reminder/i.test(q))
    return reply(
      s.reminders.map((r) => r.task).join(", ") ||
        "Try “Remind me in 15 seconds to stretch.”",
    );
  const focus = q.match(
    /(?:find|book|schedule|block|reserve|add).*?(\d+)[ -]*(?:min|hour)/i,
  );
  if (focus) {
    const duration = Number(focus[1]) * (/hour/i.test(q) ? 60 : 1);
    if (duration < 1 || duration > 480)
      return reply("Choose between 1 and 480 minutes.");
    const start = gap(s.events, duration);
    if (start === null)
      return reply(
        "There’s no open block that long before 5 PM. Try a shorter session.",
      );
    const event = [start, start + duration, "Focus time"];
    return propose(
      "You’re free from " +
        clock(start) +
        " to " +
        clock(event[1]) +
        ". Reserve that time in the sample calendar?",
      { event },
    );
  }
  if (/next (meeting|event|appointment)/i.test(q))
    return reply(
      "First up is " + s.events[0][2] + " at " + clock(s.events[0][0]) + ".",
    );
  if (
    /schedule|agenda|calendar|meeting|today|my day|briefing/i.test(q) &&
    !/calorie|egg|banana/i.test(q)
  ) {
    const free = gap(s.events, 60);
    return reply(
      s.events.map(([a, b, name]) => clock(a) + " · " + name).join("\n") +
        (free !== null
          ? "\nYou have an hour free at " + clock(free) + "."
          : ""),
    );
  }
  const manual = q.match(/(?:log|add|ate|had) (\d{1,4}) (?:kcal|calories)/i);
  let amount = manual ? Number(manual[1]) : 0;
  if (!manual && /\b(?:log|ate|add|had|breakfast|lunch|snack)\b/i.test(q)) {
    for (const [, qty, food] of q
      .toLowerCase()
      .matchAll(
        /\b(?:(one|two|three|four|\d+) )?(egg|banana|apple|toast)s?\b/g,
      )) {
      amount +=
        ({ one: 1, two: 2, three: 3, four: 4 }[qty] || Number(qty || 1)) *
        { egg: 72, banana: 105, apple: 95, toast: 80 }[food];
    }
  }
  if (amount > 0 && amount <= 10000)
    return propose(
      "Add about " +
        amount +
        " calories to the sample log? That brings the total to " +
        (s.calories + amount) +
        ".",
      { calories: s.calories + amount },
    );
  if (/calorie|nutrition|meal|eaten|food/i.test(q)) {
    const diff = s.goal - s.calories;
    return reply(
      "You’ve logged " +
        s.calories +
        " calories. That’s " +
        Math.abs(diff) +
        (diff >= 0 ? " remaining." : " over the sample goal."),
    );
  }
  if (/who are you|how (do you|does this) work|what can you do|help/i.test(q))
    return reply(
      "I’m Mai. I can find a free hour, log a meal, remember a note or set a reminder. Try “Book 45 minutes for focus.”",
    );
  if (/^(hi|hello|hey)( mai)?$/i.test(q))
    return reply("Hi! Want to plan a day together?");
  return {
    reply:
      "I can help with the sample calendar, meals, notes or reminders. Try “Plan my day.”",
    unmatched: true,
  };
}
export function apply(s, p) {
  if (p.event) s.events = [...s.events, p.event].sort((a, b) => a[0] - b[0]);
  if (p.delay) s.reminders.push({ due: Date.now() + p.delay, task: p.task });
  if (p.calories != null) s.calories = p.calories;
  if (p.note != null) s.note = p.note;
}
