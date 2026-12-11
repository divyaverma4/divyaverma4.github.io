/* global document */
document.querySelectorAll(".detail-trigger").forEach(function (trigger) {
  trigger.addEventListener("click", function () {
    var dialog = document.getElementById(trigger.dataset.dialog);
    dialog.showModal();
  });
});

document.querySelectorAll(".detail-dialog").forEach(function (dialog) {
  dialog.addEventListener("keydown", function (event) {
    if (event.key === "Escape") {
      event.preventDefault();
      dialog.close();
    }
  });
});
