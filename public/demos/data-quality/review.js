const el = (id) => document.getElementById(id);
const slider = el("cutoff");
function render(rows) {
  const threshold = Number(slider.value);
  const flagged = rows.filter((row) => row[5] > threshold);
  const hits = flagged.filter((row) => row[6]).length;
  const total = rows.filter((row) => row[6]).length;
  el("value").textContent = threshold.toFixed(3);
  el("count").textContent = flagged.length;
  el("wrong").textContent = flagged.length - hits;
  el("precision").textContent = flagged.length
    ? Math.round((100 * hits) / flagged.length) + "%"
    : "—";
  el("recall").textContent = Math.round((100 * hits) / total) + "%";
  el("summary").textContent =
    "The model caught " +
    hits +
    " of " +
    total +
    " planted anomalies and sent " +
    (flagged.length - hits) +
    " ordinary records for review.";
  const groups = {
    flagged,
    wrong: flagged.filter((row) => !row[6]),
    missed: rows.filter((row) => row[6] && row[5] <= threshold),
    all: rows,
  };
  const body = el("records");
  body.replaceChildren();
  for (const [id, qty, price, discount, days, score, label] of groups[
    el("filter").value
  ]) {
    const tr = body.insertRow();
    tr.toggleAttribute("data-normal", !label);
    for (const field of [
      id,
      qty,
      "$" + price.toFixed(2),
      discount + "%",
      days,
      score.toFixed(5),
      label ? "Anomaly" : "Ordinary",
    ])
      tr.insertCell().textContent = field;
  }
  if (!body.rows.length) {
    const cell = body.insertRow().insertCell();
    cell.colSpan = 7;
    cell.textContent = "No matching records at this cutoff.";
  }
}
fetch("./scores.json")
  .then((response) => response.json())
  .then((rows) => {
    slider.disabled = false;
    slider.oninput = el("filter").onchange = () => render(rows);
    el("reset").onclick = () => {
      slider.value = 0;
      render(rows);
    };
    render(rows);
  })
  .catch(() => {
    el("summary").textContent =
      "The scores could not be loaded. Refresh to try again.";
  });
