"use strict";
// Synthetic CSV only. Transformations take effect in this tab after approval.
const examples = [
  {
    id: "duplicate",
    csv: "order_id,item,qty\nA12,Notebook,2\nA13,Pen,6\nA13,Pen,6\nA14,Folder,1",
    reason: ["Two identical rows share order A13.", "دو سطر یکسان با شناسهٔ سفارش A13 ثبت شده‌اند."],
    fix: ["Keep one copy of A13.", "فقط یک نسخه از A13 نگه دارید."],
    repair: (s) => [...new Set(s.split("\n"))].join("\n"),
  },
  {
    id: "delimiter",
    csv: "order_id;item;qty\nA12;Notebook;2\nA13;Pen;6\nA14;Folder;1",
    reason: [
      "The importer expects comma-separated columns.",
      "واردکننده برای جداسازی ستون‌ها به ویرگول نیاز دارد.",
    ],
    fix: ["Replace semicolons with commas.", "نقطه‌ویرگول‌ها را با ویرگول جایگزین کنید."],
    repair: (s) => s.replaceAll(";", ","),
  },
  {
    id: "space",
    csv: "order_id , item, qty \nA12, Notebook, 2\nA13 ,Pen,6\nA14,Folder,1 ",
    reason: [
      "Extra spaces prevent a match with the expected header.",
      "فاصله‌های اضافی مانع تطبیق عنوان ستون‌ها شده‌اند.",
    ],
    fix: ["Trim spaces around fields.", "فاصله‌های دو طرف فیلدها را حذف کنید."],
    repair: (s) =>
      s
        .split("\n")
        .map((row) =>
          row
            .split(",")
            .map((v) => v.trim())
            .join(",")
        )
        .join("\n"),
  },
];
let current = 0,
  state = "failed";
function render() {
  const example = examples[current];
  const preview = example.repair(example.csv);
  const done = state === "done",
    pending = state === "pending";
  selectTab(
    examples.map((x) => x.id),
    current
  );
  const rejected = state === "rejected";
  const level = done || rejected ? 3 : pending ? 2 : 1;
  readout(
    lang("Step " + level + " of 3", "گام " + fmt(level) + " از ۳"),
    done
      ? "Verified"
      : rejected
        ? "Fix rejected"
        : pending
          ? "Awaiting approval"
          : "File inspection",
    done ? "فایل تأیید شد" : rejected ? "پیشنهاد رد شد" : pending ? "در انتظار تأیید" : "بررسی فایل"
  );
  $("reset").hidden = state === "failed";
  $("legend").hidden = done;
  $("legend").textContent =
    current === 2
      ? lang(
          "Dots mark extra spaces in the original file.",
          "نقطه‌ها فاصله‌های اضافی فایل اصلی را نشان می‌دهند."
        )
      : lang(
          "Highlighted text shows the upload problem.",
          "بخش رنگی محل خطای فایل را نشان می‌دهد."
        );
  const source = $("source");
  source.replaceChildren();
  if (done) source.textContent = preview;
  else {
    const pattern = [/A13,Pen,6(?=\nA14)/g, /;/g, / +/g][current];
    let start = 0;
    for (const match of example.csv.matchAll(pattern)) {
      source.append(
        example.csv.slice(start, match.index),
        node("mark", current === 2 ? "·".repeat(match[0].length) : match[0])
      );
      start = match.index + match[0].length;
    }
    source.append(example.csv.slice(start));
  }
  $("diagnosis").textContent = done
    ? lang("Three unique orders imported.", "سه سفارش یکتا وارد شد.")
    : lang(...example.reason);
  $("status").textContent = done
    ? lang("Verified", "تأیید شد")
    : lang("Upload failed", "بارگذاری ناموفق");
  $("status").classList.toggle("warn", !done);
  $("inspect").hidden = state !== "failed";
  $("accept").hidden = $("reject").hidden = !pending;
  const logs = [lang("Upload failed validation.", "اعتبارسنجی فایل ناموفق بود.")];
  const review = $("review");
  review.replaceChildren(
    node(
      "p",
      lang(
        "Review the proposed fix before retrying the upload.",
        "پیش از تلاش دوباره، اصلاح پیشنهادی را بررسی کنید."
      )
    )
  );
  if (state !== "failed") logs.push(lang("Proposed fix prepared.", "اصلاح پیشنهادی آماده شد."));
  if (state === "failed")
    review.append(
      node(
        "p",
        lang(
          "The importer expects three unique orders with these fields:",
          "فایل باید شامل سه سفارش یکتا با این ستون‌ها باشد."
        ),
        "hint"
      ),
      node("code", "order_id,item,qty")
    );
  if (pending) review.replaceChildren(node("p", lang(...example.fix)), node("pre", preview));
  if (done || state === "rejected") {
    const outcome = done
      ? lang("Approved. Retry verified locally.", "تأیید شد. تلاش مجدد محلی موفق بود.")
      : lang("Rejected. The file is unchanged.", "پیشنهاد رد شد. فایل تغییری نکرد.");
    logs.push(outcome);
    review.replaceChildren(node("p", outcome, "note"));
  }
  $("log").replaceChildren(...logs.map((msg) => node("li", msg)));
}
examples.forEach(
  (e, i) =>
    ($(e.id).onclick = () => {
      current = i;
      state = "failed";
      render();
    })
);
$("inspect").onclick = () => {
  state = "pending";
  render();
  $("accept").focus();
};
$("accept").onclick = () => {
  const sample = examples[current];
  const [header, ...rows] = sample.repair(sample.csv).split("\n");
  const valid =
    header === "order_id,item,qty" &&
    rows.length === 3 &&
    new Set(rows.map((r) => r.split(",")[0])).size === rows.length &&
    rows.every((r) => r.split(",").length === 3);
  state = valid ? "done" : "failed";
  render();
  $(valid ? "reset" : "inspect").focus();
};
$("reject").onclick = () => {
  state = "rejected";
  render();
  $("reset").focus();
};
$("reset").onclick = () => {
  state = "failed";
  render();
  $("inspect").focus();
};
document.addEventListener("languagechange", render);
render();
