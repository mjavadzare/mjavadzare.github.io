"use strict";
// Rows = actual grade, columns = predicted grade. Experiment 07, 733 held-out images.
const grades = [
  [353, 7, 1, 0, 0],
  [4, 48, 21, 0, 1],
  [1, 15, 170, 9, 5],
  [0, 0, 17, 17, 5],
  [1, 2, 20, 7, 29],
];
const referral = [
  [0, 0],
  [0, 0],
];
grades.forEach((row, i) =>
  row.forEach((count, j) => {
    referral[Number(i >= 2)][Number(j >= 2)] += count;
  })
);
let binary = false,
  calibrated = new URLSearchParams(location.search).get("mode") !== "raw",
  selected = [2, 2];
function calibration() {
  $("confidenceBar").style.width = (calibrated ? (100 * 0.0435) / 0.0477 : 100) + "%";
  selectTab(["raw", "scaled"], Number(calibrated));
  $("ece").textContent = calibrated ? "0.0435" : "0.0477";
}
function render() {
  const names = binary
    ? lang(["No referral", "Refer"], ["بدون ارجاع", "ارجاع"])
    : lang(
        ["No DR", "Mild", "Moderate", "Severe", "PDR"],
        ["بدون عارضه", "خفیف", "متوسط", "شدید", "تکثیری"]
      );
  const data = binary ? referral : grades;
  const correct = data.reduce((sum, row, i) => sum + row[i], 0);
  readout(
    fmt(correct) + lang(" of 733", " از ۷۳۳"),
    binary ? "Correct referral decisions" : "Correct grade predictions",
    binary ? "پیش‌بینی درست وضعیت ارجاع" : "درجه‌بندی درست"
  );
  const grid = $("matrix");
  selectTab(["grade", "referral"], Number(binary));
  grid.replaceChildren(node("span", lang("Actual ↓", "واقعی ↓")));
  grid.style.setProperty("--n", data.length);
  names.forEach((name, i) => {
    const heading = node("span", !binary && !fa && i === 2 ? "Mod." : name);
    heading.title = name;
    grid.append(heading);
  });
  function details() {
    const [i, j] = selected;
    const n = data[i][j],
      total = data[i].reduce((a, b) => a + b);
    grid
      .querySelectorAll("button")
      .forEach((cell, k) => cell.setAttribute("aria-pressed", String(k === i * data.length + j)));
    const label =
      i === j
        ? lang("Correct prediction", "پیش‌بینی درست")
        : lang("Incorrect prediction", "پیش‌بینی اشتباه");
    const text = lang(
      "Of " +
        total +
        " images labeled “" +
        names[i] +
        "”, the model assigned " +
        n +
        " to “" +
        names[j] +
        "”.",
      "از " +
        fmt(total) +
        " تصویر با برچسب «" +
        names[i] +
        "»، مدل برای " +
        fmt(n) +
        " تصویر برچسب «" +
        names[j] +
        "» را پیش‌بینی کرد."
    );
    $("selection").replaceChildren(
      node("strong", lang(n + " / " + total, fmt(n) + " از " + fmt(total)), "number"),
      node("b", label + " · " + fmt((100 * n) / total) + lang("%", "٪"), i === j ? "" : "warn"),
      node("p", text)
    );
  }
  data.forEach((row, i) => {
    const head = node("span", names[i]);
    head.dataset.row = i;
    grid.append(head);
    row.forEach((n, j) => {
      const cell = node("button", fmt(n));
      cell.style.setProperty("--heat", 47 * Math.sqrt(n / Math.max(...data.flat())) + "%");
      cell.setAttribute(
        "aria-label",
        lang("Actual ", "واقعی ") +
          names[i] +
          lang(", predicted ", "، پیش‌بینی ") +
          names[j] +
          ", " +
          fmt(n)
      );
      if (i === j) cell.className = "correct";
      cell.onclick = () => {
        selected = [i, j];
        details();
      };
      grid.append(cell);
    });
  });
  details();
  calibration();
}
$("grade").onclick = () => {
  binary = false;
  selected = [2, 2];
  render();
};
$("referral").onclick = () => {
  binary = true;
  selected = [1, 1];
  render();
};
$("raw").onclick = () => {
  calibrated = false;
  calibration();
};
$("scaled").onclick = () => {
  calibrated = true;
  calibration();
};
document.addEventListener("languagechange", render);
render();
