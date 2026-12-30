"use strict";
// In-memory preview of a publishing queue. User input only becomes text nodes.
const jobs = [],
  posts = [];
let eventCode = 0;
let showingExample = false;
const limitCopy = $("limit").firstElementChild;
function canReplaceDraft() {
  return (
    showingExample ||
    (!$("title").value && !$("content").value) ||
    window.confirm(lang("Replace the draft in the editor?", "پیش‌نویس فعلی جایگزین شود؟"))
  );
}
function preview() {
  $("previewTitle").textContent = $("title").value.trim() || lang("Untitled", "بدون عنوان");
  $("previewBody").textContent = $("content").value;
  $("queue").disabled =
    !$("title").value.trim() || !$("content").value.trim() || jobs.length + posts.length >= 10;
}
function example() {
  showingExample = true;
  $("title").value = lang("How an article reaches the feed", "مسیر انتشار یک نوشته");
  $("content").value = lang(
    "The API accepts the post first. A background worker takes the next job from the queue and updates the feed.",
    "رابط برنامه ابتدا پست را دریافت می‌کند. سپس پردازشگر پس‌زمینه کار بعدی را از صف برمی‌دارد و فهرست پست‌ها را به‌روز می‌کند."
  );
  preview();
}
function render() {
  preview();
  const total = jobs.length + posts.length;
  readout(
    fmt(jobs.length) + lang(" queued", " در صف"),
    posts.length + " published in this tab",
    fmt(posts.length) + " نوشته در فهرست محلی"
  );
  $("queueList").replaceChildren(
    ...jobs.map((job) => {
      const entry = node("li", job.title);
      entry.dir = "auto";
      return entry;
    })
  );
  $("queueList").hidden = !jobs.length;
  $("limit").classList.toggle("warn", total >= 10);
  if (total >= 10)
    $("limit").textContent = lang(
      "Capacity reached. Run a job if needed, then remove a post from the feed.",
      "ظرفیت تکمیل است. در صورت نیاز یک کار را اجرا کنید، سپس یک نوشته را از فهرست محلی حذف کنید."
    );
  else $("limit").replaceChildren(limitCopy);
  $("pending").textContent = fmt(jobs.length) + lang(" pending", " در صف");
  $("run").disabled = $("undo").disabled = !jobs.length;
  const messages = [
    ["Edit the example and queue a post.", "نمونه را ویرایش کنید و به صف بفرستید."],
    [
      "Queued locally. Run the next job to publish in this tab.",
      "در صف محلی قرار گرفت. کار بعدی را برای نمایش در این صفحه اجرا کنید.",
    ],
    ["Job complete. The feed has been updated.", "کار تمام شد و فهرست به‌روز شد."],
    ["Last queued post returned to the editor.", "آخرین پست در صف به ویرایشگر بازگشت."],
    ["Local post removed.", "پست محلی حذف شد."],
  ];
  $("event").textContent = lang(...messages[eventCode]);
  $("feed").replaceChildren();
  if (!posts.length) $("feed").append(node("p", lang("No posts yet.", "هنوز پستی وجود ندارد.")));
  for (const post of posts) {
    const box = node("article", "", "divider post");
    const title = node("h3", post.title),
      body = node("p", post.body);
    title.dir = body.dir = "auto";
    const remove = node("button", lang("Remove", "حذف"));
    remove.setAttribute("aria-label", lang("Remove ", "حذف ") + post.title);
    remove.onclick = () => {
      posts.splice(posts.indexOf(post), 1);
      eventCode = 4;
      render();
    };
    box.append(title, body, remove);
    $("feed").append(box);
  }
}
$("example").onclick = () => {
  if (canReplaceDraft()) example();
};
$("title").oninput = $("content").oninput = () => {
  showingExample = false;
  preview();
};
$("queue").onclick = () => {
  showingExample = false;
  jobs.push({ title: $("title").value.trim(), body: $("content").value.trim() });
  $("title").value = $("content").value = "";
  eventCode = 1;
  render();
  $("run").focus();
};
$("run").onclick = () => {
  posts.unshift(jobs.shift());
  eventCode = 2;
  render();
  $("feed").scrollIntoView({ block: "nearest" });
};
$("undo").onclick = () => {
  if (!canReplaceDraft()) return;
  showingExample = false;
  const job = jobs.pop();
  $("title").value = job.title;
  $("content").value = job.body;
  eventCode = 3;
  render();
  $("title").focus();
};
document.addEventListener("languagechange", () => {
  if (showingExample) example();
  render();
});
example();
render();
