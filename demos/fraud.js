"use strict";
// Aggregate counts from the saved LightGBM and logistic regression test predictions.
const results = [
  { tp: 81, fp: 10, fn: 17 },
  { tp: 76, fp: 26, fn: 22 },
];
let choice = 0;
function costs() {
  const miss = Number($("miss").value),
    alarm = Number($("alarm").value);
  const money = (n) => lang("$" + fmt(n), fmt(n) + " دلار");
  $("missVal").textContent = money(miss);
  $("alarmVal").textContent = money(alarm);
  $("alarm").setAttribute("aria-valuetext", money(alarm));
  $("miss").setAttribute("aria-valuetext", money(miss));
  const totals = results.map((r) => r.fn * miss + r.fp * alarm);
  const diff = Math.abs(totals[0] - totals[1]);
  const winner = totals[0] < totals[1] ? "LightGBM" : lang("Logistic regression", "رگرسیون لجستیک");
  $("difference").textContent = diff
    ? lang(
        winner + " costs " + money(diff) + " less on this test set.",
        "در این آزمون هزینهٔ " + winner + " به اندازهٔ " + money(diff) + " کمتر است."
      )
    : lang("Both models have the same cost.", "هزینهٔ دو مدل یکسان است.");
  readout(
    money(totals[choice]),
    "Estimated cost · " + (choice ? "Logistic regression" : "LightGBM"),
    "هزینهٔ فرضی " + (choice ? "رگرسیون لجستیک" : "LightGBM")
  );
  const max = Math.max(1, ...totals);
  $("costs").replaceChildren(
    ...bar("LightGBM", money(totals[0]), (100 * totals[0]) / max, choice !== 0),
    ...bar(
      lang("Logistic regression", "رگرسیون لجستیک"),
      money(totals[1]),
      (100 * totals[1]) / max,
      choice !== 1
    )
  );
}
function render() {
  const { tp, fp, fn } = results[choice];
  const pct = (n) => fmt(100 * n) + lang("%", "٪");
  const p = tp / (tp + fp),
    r = tp / (tp + fn),
    f = (2 * p * r) / (p + r);
  selectTab(["gbm", "lr"], choice);
  $("stats").replaceChildren(
    ...bar(lang("Precision", "دقت پیش‌بینی مثبت"), pct(p), 100 * p),
    ...bar(lang("Recall", "بازیابی"), pct(r), 100 * r),
    ...bar("F1", pct(f), 100 * f)
  );
  $("counts").textContent = lang(
    "Flagged " +
      tp +
      " of 98 fraud cases, missed " +
      fn +
      " and incorrectly flagged " +
      fp +
      " legitimate transactions.",
    "از ۹۸ تراکنش تقلبی، " +
      fmt(tp) +
      " مورد شناسایی و " +
      fmt(fn) +
      " مورد از دست رفت. " +
      fmt(fp) +
      " تراکنش سالم هم به اشتباه مشکوک تشخیص داده شد."
  );
  costs();
}
$("miss").oninput = $("alarm").oninput = costs;
$("gbm").onclick = () => {
  choice = 0;
  render();
};
$("lr").onclick = () => {
  choice = 1;
  render();
};
document.addEventListener("languagechange", render);
render();
