"use strict";
// Apply the two measured reductions to separate baselines at the same volume.
function estimate() {
  const requests = Number($("requests").value);
  const avoided = Math.round(requests * 0.36);
  $("volume").textContent = $("baseline").textContent = fmt(requests);
  $("requests").setAttribute("aria-valuetext", fmt(requests));
  $("reduced").textContent = fmt(requests - avoided);
  $("saved").textContent = fmt(avoided);
  readout(fmt(avoided), "Estimated calls avoided", "برآورد فراخوانی‌های حذف‌شده");
  const input = $("errors");
  const raw = input.value.trim().replace(/[۰-۹٠-٩]/g, (d) => String(d.charCodeAt(0) & 15));
  const valid = /^(\d+|\d{1,3}([,٬]\d{3})+)$/.test(raw);
  const errors = Number(raw.replace(/[,٬]/g, ""));
  const ok = valid && errors <= requests;
  input.setAttribute("aria-invalid", String(!ok));
  $("errorHint").classList.toggle("warn", !ok);
  $("errorHint").textContent = ok
    ? lang(
        "Estimate a 58% reduction in undetected errors for the same " +
          fmt(requests) +
          " requests.",
        "برآورد کاهش ۵۸ درصدی خطاهای شناسایی‌نشده برای همان " + fmt(requests) + " درخواست."
      )
    : lang(
        "Enter a whole number from 0 to " + fmt(requests) + ".",
        "یک عدد صحیح از ۰ تا " + fmt(requests) + " وارد کنید."
      );
  $("remaining").textContent = ok
    ? fmt(Math.round(errors * 0.42))
    : lang("Check input", "ورودی را بررسی کنید");
}
$("requests").oninput = $("errors").oninput = estimate;
document.addEventListener("languagechange", estimate);
estimate();
