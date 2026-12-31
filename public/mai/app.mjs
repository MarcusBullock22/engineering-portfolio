import { sample, answer, apply } from "./engine.mjs";
const el = (id) => document.getElementById(id);
const key = "mai-sandbox-v1";
const native = window.__TAURI__?.core;
let state = sample(),
  pending,
  utterance,
  recognition,
  frame,
  revision = 0;
el("ai").hidden = !native;
function show(text) {
  el("presenceText").textContent = text;
}
try {
  const raw = localStorage.getItem(key);
  if (raw) {
    state = JSON.parse(raw);
    el("save").checked = true;
  }
} catch {
  show("Session only");
}
function persist() {
  try {
    if (el("save").checked) localStorage.setItem(key, JSON.stringify(state));
    else localStorage.removeItem(key);
  } catch {
    show("Storage unavailable");
  }
}
el("save").onchange = persist;
function log(name, text) {
  const entry = document.createElement("p"),
    label = document.createElement("b");
  label.textContent = name;
  entry.append(label, document.createTextNode(text));
  el("history").append(entry);
  if (el("history").childElementCount > 60) el("history").firstChild.remove();
}
function panel(id, title) {
  el("history").hidden = id !== "history";
  el("options").hidden = id !== "options";
  el("sheetTitle").textContent = title;
  el("sheet").showModal();
}
el("settings").onclick = () => panel("options", "Demo settings");
el("transcript").onclick = () => panel("history", "Conversation");
el("close").onclick = () => el("sheet").close();
function stop() {
  utterance = null;
  window.speechSynthesis?.cancel();
  cancelAnimationFrame(frame);
  el("shape").removeAttribute("d");
  el("silence").hidden = true;
  show("Ready");
}
function voice(text) {
  stop();
  if (!window.speechSynthesis || !el("voice").checked) return;
  const line = new SpeechSynthesisUtterance(text.replaceAll("·", ", "));
  const engine = window.speechSynthesis;
  line.lang = "en-US";
  const voices = engine.getVoices().filter((v) => v.lang.startsWith("en"));
  line.voice =
    voices.find((v) => /Natural|Samantha|Aria|Serena|Enhanced/i.test(v.name)) ||
    voices[0] ||
    null;
  utterance = line;
  line.onstart = () => {
    if (utterance !== line) return;
    show("Speaking");
    el("silence").hidden = false;
    if (matchMedia("(prefers-reduced-motion: reduce)").matches) return;
    function draw(now) {
      const t = now / 1000,
        v = Math.max(
          0,
          0.41 +
            0.31 * Math.sin(t * 29) +
            0.23 * Math.sin(t * 17) +
            0.16 * Math.sin(t * 8),
        );
      el("shape").setAttribute(
        "d",
        `M571 725 Q626 ${746 - v * 34} 682 725 Q628 ${746 + v * 55} 571 725Z`,
      );
      frame = requestAnimationFrame(draw);
    }
    frame = requestAnimationFrame(draw);
  };
  line.onend = line.onerror = () => {
    if (utterance === line) stop();
  };
  engine.speak(line);
}
el("voice").onchange = stop;
el("silence").onclick = stop;
el("speak").onclick = () => voice(el("answer").textContent);
function examples(items) {
  el("examples").replaceChildren(
    ...items.map((text) => {
      const button = document.createElement("button");
      button.textContent = text;
      return button;
    }),
  );
}
const defaults = [
  "Plan my day",
  "Log two eggs",
  "Remember my favorite color is teal",
];
function present(text, patch) {
  pending = patch;
  el("answer").textContent = text;
  el("answer").scrollTop = 0;
  el("speak").hidden = !window.speechSynthesis;
  el("review").hidden = !patch;
  el("review").textContent = "Confirm";
  log("Mai", text);
  examples(
    patch
      ? ["Cancel"]
      : ["Book 45 minutes", "Calories left?", "What do you remember?"],
  );
  voice(text);
}
el("review").onclick = () => {
  if (!pending) return;
  const p = pending;
  apply(state, p);
  persist();
  present(
    p.event
      ? "Reserved. Ask me to show your schedule."
      : p.delay
        ? "I’ll remind you while this page is open."
        : p.calories
          ? "Logged. Today’s total is " + state.calories + " calories."
          : p.note
            ? "I’ll remember that."
            : "I cleared the note.",
  );
  examples(["Plan my day", "Calories left?", "What do you remember?"]);
};
async function ask(raw) {
  const text = raw.trim().slice(0, 400);
  if (!text) return;
  const turn = ++revision;
  stop();
  el("question").value = "";
  log("You", text);
  if (/^cancel$/i.test(text)) {
    present("Nothing changed.");
    examples(defaults);
    return;
  }
  if (pending && /^(yes|confirm|save)[.!]?$/i.test(text)) {
    el("review").click();
    return;
  }
  pending = null;
  el("review").hidden = true;
  let result = answer(text, state);
  if (result.unmatched && native && el("allow").checked) {
    show("Thinking…");
    try {
      result.reply = await native.invoke("ask", { question: text });
    } catch {
      result.reply =
        "I couldn't use the desktop model. Check your API key and connection.";
    }
    if (revision !== turn) return;
  }
  present(result.reply, result.patch);
  if (/schedule|day|meeting|calendar/i.test(text) && !pending)
    examples([
      "Book 45 minutes",
      "Log two eggs",
      "Remind me in 15 seconds to stretch",
    ]);
}
el("about").onclick = () => ask("How do you work?");
el("examples").onclick = (e) => {
  if (e.target.tagName === "BUTTON") ask(e.target.textContent);
};
el("ask").onsubmit = (e) => {
  e.preventDefault();
  ask(el("question").value);
};
el("question").onkeydown = (e) => {
  if (e.key === "Enter" && !e.shiftKey && !e.isComposing) {
    e.preventDefault();
    el("ask").requestSubmit();
  }
};
el("reset").onclick = () => {
  revision++;
  recognition?.abort();
  stop();
  pending = null;
  state = sample();
  el("save").checked = el("allow").checked = false;
  persist();
  el("history").replaceChildren();
  el("review").hidden = el("speak").hidden = true;
  el("question").value = "";
  el("answer").textContent = "Demo reset. What would you like to try?";
  examples(defaults);
  el("sheet").close();
};
const Speech = window.SpeechRecognition || window.webkitSpeechRecognition;
el("mic").onclick = () => {
  if (recognition) {
    recognition.abort();
    return;
  }
  stop();
  if (!Speech) {
    show("Voice input unavailable. Type below.");
    el("question").focus();
    return;
  }
  if (
    !confirm(
      "Your browser may send audio to its speech provider. Use a fictional request. Start listening once?",
    )
  )
    return;
  const rec = new Speech();
  recognition = rec;
  rec.lang = "en-US";
  rec.onresult = (e) => {
    if (recognition === rec) ask(e.results[0][0].transcript);
  };
  rec.onerror = () => show("Microphone unavailable. Try typing.");
  rec.onend = () => {
    recognition = null;
    el("mic").classList.remove("active");
    if (el("presenceText").textContent === "Listening…") show("Ready");
  };
  try {
    rec.start();
    show("Listening…");
    el("mic").classList.add("active");
  } catch {
    rec.onend();
    show("Try typing below.");
  }
};
setInterval(() => {
  if (
    document.hidden ||
    pending ||
    recognition ||
    utterance ||
    el("sheet").open
  )
    return;
  const due = state.reminders.filter((r) => r.due <= Date.now());
  if (!due.length) return;
  state.reminders = state.reminders.filter((r) => r.due > Date.now());
  persist();
  present("Reminder: " + due.map((r) => r.task).join(". "));
}, 1000);
